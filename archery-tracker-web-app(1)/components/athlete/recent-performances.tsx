import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { CalendarIcon, MapPinIcon } from "lucide-react"
import type { Result } from "@/lib/mock-data"
import { DivisionBadge } from "./division-badge"

interface RecentPerformancesProps {
  results: Result[]
}

function getMedalIcon(rank: number) {
  if (rank === 1) return "🥇"
  if (rank === 2) return "🥈"
  if (rank === 3) return "🥉"
  return null
}

export function RecentPerformances({ results }: RecentPerformancesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Performances</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {results.map((perf, idx) => {
            const medal = perf.elim_rank && perf.elim_rank <= 3 ? getMedalIcon(perf.elim_rank) : null

            return (
              <Link
                key={idx}
                href={`/events/${perf.event_id}`}
                className="block rounded-lg border p-3 transition-colors hover:bg-accent"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4 className="font-medium leading-tight">{perf.event_name}</h4>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      {perf.location && (
                        <span className="flex items-center gap-1">
                          <MapPinIcon className="h-3 w-3" />
                          {perf.location}
                        </span>
                      )}
                      {perf.date && (
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="h-3 w-3" />
                          {new Date(perf.date).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex gap-2 items-center">
                      <DivisionBadge code={perf.division} />
                      <span className="text-xs text-muted-foreground">
                        Qual: <span className="font-medium">#{perf.qual_rank}</span>
                      </span>
                      {perf.elim_rank && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          Elim: <span className="font-medium">#{perf.elim_rank}</span>
                          {medal && <span className="text-base">{medal}</span>}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{perf.score}</div>
                    <div className="text-xs text-muted-foreground">
                      {perf.x_count}X / {(perf.ten_count || 0) - perf.x_count}·10
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
