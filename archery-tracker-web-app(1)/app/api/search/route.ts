import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")
  const type = searchParams.get("type") || "all" // all, athletes, events, clubs
  const limit = Number.parseInt(searchParams.get("limit") || "20")

  if (!query || query.length < 2) {
    return NextResponse.json({
      athletes: [],
      events: [],
      clubs: [],
    })
  }

  try {
    const supabase = await createClient()
    const normalizedQuery = query.toLowerCase().trim()

    const results: {
      athletes: any[]
      events: any[]
      clubs: any[]
    } = {
      athletes: [],
      events: [],
      clubs: [],
    }

    // Search athletes
    if (type === "all" || type === "athletes") {
      const { data: athletes } = await supabase
        .from("athletes")
        .select("id, canonical_name, dominant_club, current_elo, birth_year")
        .ilike("canonical_name", `%${query}%`)
        .order("current_elo", { ascending: false })
        .limit(limit)

      results.athletes = athletes || []
    }

    // Search events
    if (type === "all" || type === "events") {
      const { data: events } = await supabase
        .from("events")
        .select("id, name, location, start_date, betweenends_event_id")
        .ilike("name", `%${query}%`)
        .order("start_date", { ascending: false })
        .limit(limit)

      results.events = events || []
    }

    // Search clubs
    if (type === "all" || type === "clubs") {
      const { data: clubAthletes } = await supabase
        .from("athletes")
        .select("dominant_club")
        .not("dominant_club", "is", null)
        .ilike("dominant_club", `%${query}%`)
        .limit(limit)

      // Get unique clubs
      const uniqueClubs = Array.from(new Set((clubAthletes || []).map((a) => a.dominant_club).filter(Boolean)))

      results.clubs = uniqueClubs.map((club) => ({ name: club }))
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error("[v0] Search API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
