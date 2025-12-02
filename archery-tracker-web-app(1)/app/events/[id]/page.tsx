import { notFound } from "next/navigation"
import { getEventById, mockResults } from "@/lib/mock-data"
import { EventHeader } from "@/components/event/event-header"
import { ResultsTable } from "@/components/event/results-table"
import { FieldStrengthCard } from "@/components/event/field-strength-card"

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // Use mock data instead of Supabase
  const event = getEventById(Number.parseInt(id))

  if (!event) {
    notFound()
  }

  // Calculate field strength from mock results
  const fieldStrength = event.strength

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <EventHeader event={event} />

        <div className="mt-8 grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <ResultsTable results={mockResults} />
          </div>
          <div>
            <FieldStrengthCard fieldStrength={fieldStrength} participantCount={event.participants} />
          </div>
        </div>
      </div>
    </div>
  )
}
