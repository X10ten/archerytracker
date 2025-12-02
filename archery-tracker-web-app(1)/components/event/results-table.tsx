"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { Result } from "@/lib/mock-data"
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react"
import { DivisionBadge } from "@/components/athlete/division-badge"

interface ResultsTableProps {
  results: Result[]
}

type SortField = "qual_rank" | "score" | "x_count"
type SortDirection = "asc" | "desc"

export function ResultsTable({ results }: ResultsTableProps) {
  const [sortField, setSortField] = useState<SortField>("qual_rank")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection(field === "qual_rank" ? "asc" : "desc")
    }
  }

  const sortedResults = [...results].sort((a, b) => {
    let comparison = 0
    if (sortField === "qual_rank") {
      comparison = a.qual_rank - b.qual_rank
    } else if (sortField === "score") {
      comparison = b.score - a.score
    } else if (sortField === "x_count") {
      comparison = b.x_count - a.x_count
    }
    return sortDirection === "asc" ? comparison : -comparison
  })

  const SortButton = ({ field, label }: { field: SortField; label: string }) => (
    <Button
      variant="ghost"
      size="sm"
      className="h-auto p-0 font-medium hover:bg-transparent"
      onClick={() => handleSort(field)}
    >
      {label}
      {sortField === field &&
        (sortDirection === "asc" ? (
          <ArrowUpIcon className="ml-1 h-3 w-3" />
        ) : (
          <ArrowDownIcon className="ml-1 h-3 w-3" />
        ))}
    </Button>
  )

  function getMedalIcon(rank: number) {
    if (rank === 1) return "🥇"
    if (rank === 2) return "🥈"
    if (rank === 3) return "🥉"
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Qualification Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm text-muted-foreground">
                <th className="pb-3 text-left font-medium">
                  <SortButton field="qual_rank" label="Qual Rank" />
                </th>
                <th className="pb-3 text-left font-medium">Elim Rank</th>
                <th className="pb-3 text-left font-medium">Athlete</th>
                <th className="pb-3 text-left font-medium">Division</th>
                <th className="pb-3 text-left font-medium">Club</th>
                <th className="pb-3 text-right font-medium">
                  <SortButton field="score" label="Score" />
                </th>
                <th className="pb-3 text-right font-medium">
                  <SortButton field="x_count" label="X" />
                </th>
                <th className="pb-3 text-right font-medium">10</th>
                <th className="pb-3 text-right font-medium">9</th>
              </tr>
            </thead>
            <tbody>
              {sortedResults.map((result) => {
                const elimMedal = result.elim_rank && result.elim_rank <= 3 ? getMedalIcon(result.elim_rank) : null

                return (
                  <tr key={result.athlete_id} className="border-b transition-colors hover:bg-muted/50">
                    <td className="py-3">
                      <span className="font-medium">{result.qual_rank}</span>
                    </td>
                    <td className="py-3">
                      {result.elim_rank ? (
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{result.elim_rank}</span>
                          {elimMedal && <span className="text-lg">{elimMedal}</span>}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="py-3">
                      <Link
                        href={`/athletes/${result.athlete_id}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {result.athlete}
                      </Link>
                    </td>
                    <td className="py-3">
                      <DivisionBadge code={result.division} />
                    </td>
                    <td className="py-3 text-sm text-muted-foreground">{result.club}</td>
                    <td className="py-3 text-right text-lg font-bold">{result.score}</td>
                    <td className="py-3 text-right font-medium">{result.x_count}</td>
                    <td className="py-3 text-right">{(result.ten_count || 0) - result.x_count}</td>
                    <td className="py-3 text-right">{result.nine_count || 0}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {sortedResults.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">No results available for this event</div>
        )}
      </CardContent>
    </Card>
  )
}
