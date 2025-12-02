"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Athlete } from "@/lib/mock-data"
import { Target, Award, Activity, Trophy } from "lucide-react"
import { useState, useMemo } from "react"

interface AthleteStatsProps {
  athlete: Athlete
}

export function AthleteStats({ athlete }: AthleteStatsProps) {
  const [selectedYear, setSelectedYear] = useState<string>("all-time")

  // Mock data for year-based stats (in real app, would filter from actual data)
  const yearOptions = useMemo(() => {
    const years = ["all-time", "2024", "2023", "2022", "2021"]
    return years
  }, [])

  // Mock function to get stats for selected year
  const getStatsForYear = (year: string) => {
    // In real app, this would filter based on actual data
    if (year === "all-time") {
      return {
        bestScore: athlete.best_score,
        avgScore: athlete.average_score,
        consistency: athlete.consistency,
        winPercentage: athlete.win_percentage,
        totalEvents: athlete.total_events,
        totalWins: athlete.total_wins,
        totalPodiums: athlete.total_podiums,
      }
    }
    // Mock adjusted values for other years
    return {
      bestScore: athlete.best_score - Math.floor(Math.random() * 10),
      avgScore: athlete.average_score - Math.random() * 5,
      consistency: athlete.consistency + Math.random() * 0.5,
      winPercentage: athlete.win_percentage - Math.random() * 10,
      totalEvents: Math.floor(athlete.total_events / 2),
      totalWins: Math.floor(athlete.total_wins / 2),
      totalPodiums: Math.floor(athlete.total_podiums / 2),
    }
  }

  const currentStats = getStatsForYear(selectedYear)

  const stats = [
    {
      label: "Best Score",
      value: currentStats.bestScore,
      icon: Award,
      color: "text-chart-3",
    },
    {
      label: "Average Score",
      value: currentStats.avgScore.toFixed(1),
      icon: Target,
      color: "text-chart-1",
    },
    {
      label: "Consistency",
      value: `${(100 - currentStats.consistency * 10).toFixed(1)}%`,
      icon: Activity,
      color: "text-chart-2",
    },
    {
      label: "Win Percentage",
      value: `${currentStats.winPercentage.toFixed(1)}%`,
      icon: Trophy,
      color: "text-chart-4",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Performance Statistics</CardTitle>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {yearOptions.map((year) => (
                <SelectItem key={year} value={year}>
                  {year === "all-time" ? "All Time" : year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="flex items-center gap-3 rounded-lg border p-4">
                <div className={`rounded-lg bg-muted p-2 ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4 grid gap-2 text-sm">
          <div className="flex justify-between rounded-lg bg-muted/50 px-3 py-2">
            <span className="text-muted-foreground">Total Events</span>
            <span className="font-medium">{currentStats.totalEvents}</span>
          </div>
          <div className="flex justify-between rounded-lg bg-muted/50 px-3 py-2">
            <span className="text-muted-foreground">Total Wins</span>
            <span className="font-medium">{currentStats.totalWins}</span>
          </div>
          <div className="flex justify-between rounded-lg bg-muted/50 px-3 py-2">
            <span className="text-muted-foreground">Total Podiums</span>
            <span className="font-medium">{currentStats.totalPodiums}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
