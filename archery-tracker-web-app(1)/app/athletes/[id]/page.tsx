import { notFound } from "next/navigation"
import { getAthleteById, mockEloHistory, getAthleteResults } from "@/lib/mock-data"
import { AthleteHeader } from "@/components/athlete/athlete-header"
import { AthleteStats } from "@/components/athlete/athlete-stats"
import { EloChart } from "@/components/athlete/elo-chart"
import { AverageArrow } from "@/components/athlete/average-arrow"
import { RecentPerformances } from "@/components/athlete/recent-performances"
import { PodiumsSection } from "@/components/athlete/podiums-section"

export default async function AthletePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const athlete = getAthleteById(Number.parseInt(id))

  if (!athlete) {
    notFound()
  }

  const results = getAthleteResults(athlete.id)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <AthleteHeader athlete={athlete} />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <AthleteStats athlete={athlete} />
          <EloChart eloHistory={mockEloHistory} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <AverageArrow athlete={athlete} />
          <RecentPerformances results={results} />
        </div>

        <div className="mt-8">
          <PodiumsSection results={results} />
        </div>
      </div>
    </div>
  )
}
