import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const gender = searchParams.get("gender")
  const birthYear = searchParams.get("birthYear")
  const bowType = searchParams.get("bowType")
  const limit = Number.parseInt(searchParams.get("limit") || "100")
  const offset = Number.parseInt(searchParams.get("offset") || "0")

  try {
    const supabase = await createClient()

    let query = supabase
      .from("athletes")
      .select(`
        id,
        canonical_name,
        birth_year,
        gender,
        dominant_club,
        current_elo,
        elo_history
      `)
      .order("current_elo", { ascending: false })
      .range(offset, offset + limit - 1)

    // Apply filters
    if (gender) {
      query = query.eq("gender", gender)
    }

    if (birthYear) {
      query = query.eq("birth_year", Number.parseInt(birthYear))
    }

    const { data, error, count } = await query

    if (error) {
      console.error("[v0] Rankings API error:", error)
      return NextResponse.json({ error: "Failed to fetch rankings" }, { status: 500 })
    }

    // Get total count for pagination
    const { count: totalCount } = await supabase.from("athletes").select("*", { count: "exact", head: true })

    return NextResponse.json({
      athletes: data || [],
      total: totalCount || 0,
      limit,
      offset,
    })
  } catch (error) {
    console.error("[v0] Rankings API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
