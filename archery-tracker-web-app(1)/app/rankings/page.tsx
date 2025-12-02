import { RankingsTable } from "@/components/rankings/rankings-table"
import { RankingsFilters } from "@/components/rankings/rankings-filters"
import { TrophyIcon } from "lucide-react"
import { mockAthletes, type Athlete, type DivisionCode } from "@/lib/mock-data"

export default async function RankingsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const params = await searchParams
  const gender = params.gender
  const division = params.division as DivisionCode | undefined
  const bowType = params.bowType
  const usatStatus = params.usatStatus
  const limit = 100

  let filteredAthletes: Athlete[] = [...mockAthletes]

  if (gender) {
    filteredAthletes = filteredAthletes.filter((a) => a.gender === gender)
  }

  if (division) {
    filteredAthletes = filteredAthletes.filter((a) => a.divisions_competed.includes(division))
  }

  if (bowType) {
    filteredAthletes = filteredAthletes.filter((a) => a.bow_type === bowType)
  }

  if (usatStatus === "current") {
    filteredAthletes = filteredAthletes.filter((a) => a.current_usat)
  } else if (usatStatus === "former") {
    filteredAthletes = filteredAthletes.filter((a) => a.former_usat_years.length > 0)
  }

  // Sort by ELO and limit
  const athletes = filteredAthletes.sort((a, b) => b.elo - a.elo).slice(0, limit)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <TrophyIcon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">ELO Rankings</h1>
            <p className="text-muted-foreground">Top archers ranked by performance</p>
          </div>
        </div>

        <div className="mb-6">
          <RankingsFilters
            currentGender={gender}
            currentDivision={division}
            currentBowType={bowType}
            currentUsatStatus={usatStatus}
          />
        </div>

        <RankingsTable athletes={athletes} />
      </div>
    </div>
  )
}
