"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"

export function ArrowDistribution() {
  // Mock arrow distribution data
  const chartData = [
    { value: "X", count: 48 },
    { value: "10", count: 112 },
    { value: "9", count: 86 },
    { value: "8", count: 42 },
    { value: "7", count: 18 },
    { value: "Other", count: 14 },
  ]

  const totalArrows = chartData.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Arrow Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="value" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const percentage = (((payload[0].value as number) / totalArrows) * 100).toFixed(1)
                  return (
                    <div className="rounded-lg border bg-card p-2 shadow-lg">
                      <p className="text-sm font-medium">
                        {payload[0].payload.value}: {payload[0].value}
                      </p>
                      <p className="text-xs text-muted-foreground">{percentage}% of total</p>
                    </div>
                  )
                }
                return null
              }}
            />
            <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <p className="mt-4 text-center text-sm text-muted-foreground">Total arrows: {totalArrows}</p>
      </CardContent>
    </Card>
  )
}
