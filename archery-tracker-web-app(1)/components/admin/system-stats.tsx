"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { DatabaseIcon, UsersIcon, TrophyIcon, ActivityIcon } from "lucide-react"

interface Stats {
  totalEvents: number
  totalAthletes: number
  totalScores: number
  recentEvents: any[]
}

export function SystemStats() {
  const [stats, setStats] = useState<Stats>({
    totalEvents: 0,
    totalAthletes: 0,
    totalScores: 0,
    recentEvents: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/scraper/status")
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("[v0] Error fetching stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      label: "Total Events",
      value: stats.totalEvents,
      icon: TrophyIcon,
      color: "text-chart-1",
    },
    {
      label: "Total Athletes",
      value: stats.totalAthletes,
      icon: UsersIcon,
      color: "text-chart-2",
    },
    {
      label: "Total Scores",
      value: stats.totalScores,
      icon: ActivityIcon,
      color: "text-chart-3",
    },
    {
      label: "Database",
      value: "Connected",
      icon: DatabaseIcon,
      color: "text-chart-4",
    },
  ]

  return (
    <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className={`rounded-lg bg-muted p-2 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{loading ? "..." : stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
