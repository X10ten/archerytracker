import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Athlete } from "@/lib/mock-data"
import { TrophyIcon, MedalIcon, AwardIcon } from "lucide-react"
import { DivisionBadge } from "@/components/athlete/division-badge"
import { USATBadge } from "@/components/athlete/usat-badge"

interface RankingsTableProps {
  athletes: Athlete[]
}

export function RankingsTable({ athletes }: RankingsTableProps) {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <TrophyIcon className="h-5 w-5 text-chart-3" />
    if (rank === 2) return <MedalIcon className="h-5 w-5 text-muted-foreground" />
    if (rank === 3) return <AwardIcon className="h-5 w-5 text-chart-5" />
    return null
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr className="text-sm text-muted-foreground">
                <th className="p-4 text-left font-medium">Rank</th>
                <th className="p-4 text-left font-medium">Athlete</th>
                <th className="p-4 text-left font-medium">Divisions</th>
                <th className="p-4 text-left font-medium">Club</th>
                <th className="p-4 text-center font-medium">Bow Type</th>
                <th className="p-4 text-right font-medium">ELO</th>
              </tr>
            </thead>
            <tbody>
              {athletes.map((athlete, index) => {
                const rank = index + 1
                const icon = getRankIcon(rank)

                return (
                  <tr key={athlete.id} className="border-b transition-colors hover:bg-muted/50">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {icon || <span className="w-5 text-center font-medium">{rank}</span>}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Link href={`/athletes/${athlete.id}`} className="font-medium text-primary hover:underline">
                          {athlete.name}
                        </Link>
                        {(athlete.current_usat || athlete.former_usat_years.length > 0) && (
                          <USATBadge current={athlete.current_usat} years={athlete.former_usat_years} />
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {athlete.divisions_competed.slice(0, 3).map((div) => (
                          <DivisionBadge key={div} code={div} clickable />
                        ))}
                        {athlete.divisions_competed.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{athlete.divisions_competed.length - 3}
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{athlete.clubs[0] || "-"}</td>
                    <td className="p-4 text-center">
                      <Badge variant="secondary" className="capitalize text-xs">
                        {athlete.bow_type}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-lg font-bold text-primary">{athlete.elo}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {athletes.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No athletes found matching the selected filters</div>
        )}
      </CardContent>
    </Card>
  )
}
