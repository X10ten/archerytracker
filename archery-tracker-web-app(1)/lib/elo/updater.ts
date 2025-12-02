import { createAdminClient } from "@/lib/supabase/admin"
import { calculateFieldStrength, calculateEloVsField, DEFAULT_ELO } from "./calculator"

export interface AthleteScore {
  athleteId: string
  athleteName: string
  score: number
  currentElo: number
}

/**
 * Update ELO ratings for all athletes in an event
 */
export async function updateEventElo(eventId: string): Promise<{
  success: boolean
  athletesUpdated: number
  error?: string
}> {
  const supabase = createAdminClient()

  try {
    console.log(`[v0] Updating ELO for event ${eventId}`)

    // Get all athletes and their scores for this event
    const { data: scores, error: scoresError } = await supabase
      .from("qualification_scores")
      .select(`
        athlete_id,
        total_score,
        athletes (
          id,
          canonical_name,
          current_elo
        )
      `)
      .eq("event_id", eventId)

    if (scoresError || !scores) {
      console.error("[v0] Error fetching scores:", scoresError)
      return { success: false, athletesUpdated: 0, error: "Failed to fetch scores" }
    }

    if (scores.length === 0) {
      return { success: true, athletesUpdated: 0 }
    }

    // Prepare athlete scores
    const athleteScores: AthleteScore[] = scores
      .filter((s: any) => s.athletes)
      .map((s: any) => ({
        athleteId: s.athlete_id,
        athleteName: s.athletes.canonical_name,
        score: s.total_score,
        currentElo: s.athletes.current_elo || DEFAULT_ELO,
      }))

    // Calculate field strength
    const fieldElos = athleteScores.map((a) => a.currentElo)
    const fieldStrength = calculateFieldStrength(fieldElos)
    const averageScore = athleteScores.reduce((sum, a) => sum + a.score, 0) / athleteScores.length

    console.log(`[v0] Field strength: ${fieldStrength.toFixed(2)}, Average score: ${averageScore}`)

    // Update each athlete's ELO based on field performance
    const updates: Array<{ id: string; newElo: number; change: number }> = []

    for (const athlete of athleteScores) {
      const result = calculateEloVsField({
        athleteElo: athlete.currentElo,
        athleteScore: athlete.score,
        fieldAverageElo: fieldStrength,
        fieldAverageScore: averageScore,
        fieldSize: athleteScores.length,
      })

      updates.push({
        id: athlete.athleteId,
        newElo: result.newElo,
        change: result.change,
      })

      console.log(
        `[v0] ${athlete.athleteName}: ${athlete.currentElo.toFixed(2)} → ${result.newElo.toFixed(2)} (${result.change >= 0 ? "+" : ""}${result.change.toFixed(2)})`,
      )
    }

    // Update athletes in database
    for (const update of updates) {
      const { data: athlete } = await supabase
        .from("athletes")
        .select("elo_history, current_elo")
        .eq("id", update.id)
        .single()

      if (athlete) {
        const eloHistory = Array.isArray(athlete.elo_history) ? athlete.elo_history : []

        const newHistory = [
          ...eloHistory,
          {
            date: new Date().toISOString(),
            elo: update.newElo,
            event_id: eventId,
          },
        ]

        await supabase
          .from("athletes")
          .update({
            current_elo: update.newElo,
            elo_history: newHistory,
          })
          .eq("id", update.id)
      }
    }

    console.log(`[v0] Successfully updated ELO for ${updates.length} athletes`)

    return {
      success: true,
      athletesUpdated: updates.length,
    }
  } catch (error) {
    console.error("[v0] Error updating ELO:", error)
    return {
      success: false,
      athletesUpdated: 0,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

/**
 * Recalculate all ELO ratings from scratch
 */
export async function rebuildAllElo(): Promise<{
  success: boolean
  eventsProcessed: number
  error?: string
}> {
  const supabase = createAdminClient()

  try {
    console.log("[v0] Starting full ELO rebuild")

    // Reset all athletes to default ELO
    await supabase
      .from("athletes")
      .update({
        current_elo: DEFAULT_ELO,
        elo_history: [],
      })
      .neq("id", "00000000-0000-0000-0000-000000000000") // Update all

    // Get all events ordered by date
    const { data: events, error: eventsError } = await supabase
      .from("events")
      .select("id, name, start_date")
      .order("start_date", { ascending: true })

    if (eventsError || !events) {
      return {
        success: false,
        eventsProcessed: 0,
        error: "Failed to fetch events",
      }
    }

    console.log(`[v0] Processing ${events.length} events`)

    // Process each event in chronological order
    let processed = 0
    for (const event of events) {
      const result = await updateEventElo(event.id)
      if (result.success) {
        processed++
      }
    }

    console.log(`[v0] ELO rebuild complete: ${processed} events processed`)

    return {
      success: true,
      eventsProcessed: processed,
    }
  } catch (error) {
    console.error("[v0] Error rebuilding ELO:", error)
    return {
      success: false,
      eventsProcessed: 0,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}
