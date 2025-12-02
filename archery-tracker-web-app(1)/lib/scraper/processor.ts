import { createAdminClient } from "@/lib/supabase/admin"
import { fetchEventMetadata, fetchEventScores, parseArrowString, normalizeAthleteName } from "./betweenends"

/**
 * Process and store a single event with all its data
 */
export async function processEvent(betweenEndsEventId: string): Promise<{
  success: boolean
  error?: string
}> {
  const supabase = createAdminClient()

  try {
    console.log(`[v0] Processing event ${betweenEndsEventId}`)

    // Fetch event metadata
    const eventMetadata = await fetchEventMetadata(betweenEndsEventId)
    if (!eventMetadata) {
      return { success: false, error: "Failed to fetch event metadata" }
    }

    // Store or update event
    const { data: event, error: eventError } = await supabase
      .from("events")
      .upsert(
        {
          betweenends_event_id: betweenEndsEventId,
          name: eventMetadata.name,
          location: eventMetadata.location || null,
          start_date: eventMetadata.startDate || eventMetadata.date || null,
          end_date: eventMetadata.endDate || null,
          last_scraped_at: new Date().toISOString(),
        },
        {
          onConflict: "betweenends_event_id",
        },
      )
      .select()
      .single()

    if (eventError || !event) {
      console.error("[v0] Error storing event:", eventError)
      return { success: false, error: "Failed to store event" }
    }

    console.log(`[v0] Event stored: ${event.name}`)

    // Fetch and process scores
    const scores = await fetchEventScores(betweenEndsEventId)
    console.log(`[v0] Processing ${scores.length} scores`)

    for (const scoreData of scores) {
      // Find or create athlete
      const normalizedName = normalizeAthleteName(scoreData.archer_name)

      let { data: athlete } = await supabase.from("athletes").select().eq("normalized_name", normalizedName).single()

      if (!athlete) {
        // Create new athlete
        const { data: newAthlete, error: athleteError } = await supabase
          .from("athletes")
          .insert({
            canonical_name: scoreData.archer_name,
            normalized_name: normalizedName,
            gender: null, // Would be populated from event metadata if available
            current_elo: 1000.0,
          })
          .select()
          .single()

        if (athleteError || !newAthlete) {
          console.error("[v0] Error creating athlete:", athleteError)
          continue
        }
        athlete = newAthlete
      }

      // Parse arrow string
      const parsed = parseArrowString(scoreData.arrow_string)

      // Store qualification score
      const { error: scoreError } = await supabase.from("qualification_scores").upsert(
        {
          athlete_id: athlete.id,
          event_id: event.id,
          raw_arrow_string: scoreData.arrow_string,
          total_score: scoreData.total || parsed.totalScore,
          x_count: scoreData.x_count || parsed.xCount,
          ten_count: scoreData.ten_count || parsed.tenCount,
          nine_count: parsed.nineCount,
          end_breakdown: parsed.endBreakdown,
          round_number: 1,
        },
        {
          onConflict: "athlete_id,event_id,round_number",
        },
      )

      if (scoreError) {
        console.error("[v0] Error storing score:", scoreError)
        continue
      }

      // Store event entry
      const { error: entryError } = await supabase.from("event_entries").upsert(
        {
          event_id: event.id,
          athlete_id: athlete.id,
          division: scoreData.division || null,
          bow_type: scoreData.bow_type || null,
          class: scoreData.class || null,
          target_assignment: scoreData.target || null,
          seed: scoreData.rank || null,
        },
        {
          onConflict: "event_id,athlete_id",
        },
      )

      if (entryError) {
        console.error("[v0] Error storing event entry:", entryError)
      }
    }

    console.log(`[v0] Successfully processed event ${event.name}`)
    return { success: true }
  } catch (error) {
    console.error("[v0] Error processing event:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

/**
 * Process multiple events in batch
 */
export async function processBatchEvents(eventIds: string[]): Promise<{
  processed: number
  failed: number
  errors: Array<{ eventId: string; error: string }>
}> {
  const results = {
    processed: 0,
    failed: 0,
    errors: [] as Array<{ eventId: string; error: string }>,
  }

  for (const eventId of eventIds) {
    const result = await processEvent(eventId)
    if (result.success) {
      results.processed++
    } else {
      results.failed++
      results.errors.push({
        eventId,
        error: result.error || "Unknown error",
      })
    }
  }

  return results
}
