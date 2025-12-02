import { NextResponse } from "next/server"
import { processEvent, processBatchEvents } from "@/lib/scraper/processor"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { eventId, eventIds, action } = body

    if (action === "process-event" && eventId) {
      const result = await processEvent(eventId)
      return NextResponse.json(result)
    }

    if (action === "process-batch" && eventIds && Array.isArray(eventIds)) {
      const result = await processBatchEvents(eventIds)
      return NextResponse.json(result)
    }

    return NextResponse.json(
      { error: "Invalid request. Provide eventId or eventIds with appropriate action" },
      { status: 400 },
    )
  } catch (error) {
    console.error("[v0] Scraper API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
