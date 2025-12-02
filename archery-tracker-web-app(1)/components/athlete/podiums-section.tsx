import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Result } from "@/lib/mock-data"
import { DIVISION_CODES } from "@/lib/mock-data"
import Link from "next/link"
import { CalendarIcon, MapPinIcon, TrendingUp, TrendingDown } from "lucide-react"

interface PodiumsSectionProps {
  results: Result[]
}

function getMedalIcon(rank: number) {
  if (rank === 1) return "🥇"
  if (rank === 2) return "🥈"
  if (rank === 3) return "🥉"
  return null
}

function getMedalText(rank: number) {
  if (rank === 1) return "Gold - 1st Place"
  if (rank === 2) return "Silver - 2nd Place"
  if (rank === 3) return "Bronze - 3rd Place"
  return `${rank}th Place`
}

function getMedalColor(rank: number) {
  if (rank === 1) return "border-l-yellow-500 bg-yellow-50"
  if (rank === 2) return "border-l-slate-400 bg-slate-50"
  if (rank === 3) return "border-l-amber-700 bg-amber-50"
  return "border-l-gray-300 bg-gray-50"
}

export function PodiumsSection({ results }: PodiumsSectionProps) {
  const sortedResults = [...results].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🏆</span>
          Podiums & Major Results
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedResults.map((result, idx) => {
            const division = DIVISION_CODES[result.division]
            const medal = result.elim_rank ? getMedalIcon(result.elim_rank) : null

            return (
              <div
                key={idx}
                className={`border-l-4 pl-4 pr-4 py-3 rounded-r-lg transition-colors hover:shadow-md ${
                  result.elim_rank ? getMedalColor(result.elim_rank) : "border-l-gray-300 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    {result.elim_rank && (
                      <div className="flex items-center gap-2 mb-1">
                        {medal && <span className="text-2xl">{medal}</span>}
                        <span className="font-bold text-lg">{getMedalText(result.elim_rank)}</span>
                      </div>
                    )}

                    <Link
                      href={`/events/${result.event_id}`}
                      className="font-semibold text-primary hover:underline text-lg"
                    >
                      {result.event_name}
                    </Link>

                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <Badge className={`${division.color} text-white`}>
                        {result.division} ({division.name})
                      </Badge>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPinIcon className="h-3 w-3" />
                        {result.location}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <CalendarIcon className="h-3 w-3" />
                        {new Date(result.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                      <span className="font-medium">
                        Score: <span className="text-primary">{result.score}</span> ({result.x_count} X-ring)
                      </span>
                      <span className="text-muted-foreground">Qual: #{result.qual_rank}</span>
                      {result.elim_rank && <span className="text-muted-foreground">Elim: #{result.elim_rank}</span>}
                      <span
                        className={`flex items-center gap-1 font-semibold ${
                          result.elo_change > 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {result.elo_change > 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        ELO {result.elo_change > 0 ? "+" : ""}
                        {result.elo_change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
