import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"

export async function GET() {
  try {
    const supabase = createAdminClient()

    // Get scraping statistics
    const [{ count: totalEvents }, { count: totalAthletes }, { count: totalScores }, { data: recentEvents }] =
      await Promise.all([
        supabase.from("events").select("*", { count: "exact", head: true }),
        supabase.from("athletes").select("*", { count: "exact", head: true }),
        supabase.from("qualification_scores").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*").order("last_scraped_at", { ascending: false }).limit(5),
      ])

    return NextResponse.json({
      totalEvents: totalEvents || 0,
      totalAthletes: totalAthletes || 0,
      totalScores: totalScores || 0,
      recentEvents: recentEvents || [],
    })
  } catch (error) {
    console.error("[v0] Status API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
