import { NextResponse } from "next/server"
import { updateEventElo, rebuildAllElo } from "@/lib/elo/updater"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { action, eventId } = body

    if (action === "update-event" && eventId) {
      const result = await updateEventElo(eventId)
      return NextResponse.json(result)
    }

    if (action === "rebuild-all") {
      const result = await rebuildAllElo()
      return NextResponse.json(result)
    }

    return NextResponse.json({ error: 'Invalid action. Use "update-event" or "rebuild-all"' }, { status: 400 })
  } catch (error) {
    console.error("[v0] ELO API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
