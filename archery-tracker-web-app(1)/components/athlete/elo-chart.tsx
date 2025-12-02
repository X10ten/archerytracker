"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import type { EloHistory } from "@/lib/mock-data"

interface EloChartProps {
  eloHistory: EloHistory[]
}

export function EloChart({ eloHistory }: EloChartProps) {
  // Prepare chart data
  const chartData = eloHistory.map((entry, index) => ({
    index: index + 1,
    elo: entry.elo,
    date: new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    event: entry.event,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>ELO Rating History</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" className="text-xs" />
              <YAxis domain={["dataMin - 20", "dataMax + 20"]} className="text-xs" />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border bg-card p-2 shadow-lg">
                        <p className="text-sm font-medium">ELO: {payload[0].value}</p>
                        <p className="text-xs text-muted-foreground">{payload[0].payload.event}</p>
                        <p className="text-xs text-muted-foreground">{payload[0].payload.date}</p>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Line
                type="monotone"
                dataKey="elo"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))", r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[300px] items-center justify-center text-muted-foreground">
            No ELO history available
          </div>
        )}
      </CardContent>
    </Card>
  )
}
