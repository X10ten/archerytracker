import { notFound } from "next/navigation"
import { getClubAthletes } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { BuildingIcon, UsersIcon, TrophyIcon, TrendingUpIcon } from "lucide-react"

export default async function ClubPage({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params
  const clubName = decodeURIComponent(name)

  // Use mock data instead of Supabase
  const athletes = getClubAthletes(clubName)

  if (!athletes || athletes.length === 0) {
    notFound()
  }

  // Sort by ELO
  const sortedAthletes = [...athletes].sort((a, b) => b.elo - a.elo)

  // Calculate club statistics
  const totalAthletes = athletes.length
  const averageElo = athletes.reduce((sum, a) => sum + a.elo, 0) / totalAthletes
  const topAthlete = sortedAthletes[0]
  const u18Athletes = athletes.filter((a) => new Date().getFullYear() - a.birth_year < 18).length

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
            <BuildingIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{clubName}</h1>
            <p className="mt-1 text-muted-foreground">Club profile and athlete roster</p>
          </div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <UsersIcon className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Athletes</p>
                  <p className="text-2xl font-bold">{totalAthletes}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <TrophyIcon className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Average ELO</p>
                  <p className="text-2xl font-bold">{averageElo.toFixed(0)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <TrendingUpIcon className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">U18 Athletes</p>
                  <p className="text-2xl font-bold">{u18Athletes}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div>
                <p className="text-sm text-muted-foreground">Top Athlete</p>
                <Link href={`/athletes/${topAthlete.id}`} className="text-lg font-bold text-primary hover:underline">
                  {topAthlete.name}
                </Link>
                <p className="text-sm text-muted-foreground">{topAthlete.elo} ELO</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Club Roster</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedAthletes.map((athlete) => (
                <Link
                  key={athlete.id}
                  href={`/athletes/${athlete.id}`}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-accent"
                >
                  <div>
                    <h3 className="font-medium">{athlete.name}</h3>
                    <div className="mt-1 flex items-center gap-2">
                      {athlete.birth_year && (
                        <Badge variant="outline" className="text-xs">
                          Class of {athlete.birth_year + 18}
                        </Badge>
                      )}
                      {athlete.gender && (
                        <Badge variant="secondary" className="text-xs">
                          {athlete.gender === "M" ? "Male" : athlete.gender === "F" ? "Female" : athlete.gender}
                        </Badge>
                      )}
                      {athlete.bow_type && (
                        <Badge variant="outline" className="text-xs capitalize">
                          {athlete.bow_type}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">ELO</div>
                    <div className="text-2xl font-bold text-primary">{athlete.elo}</div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
