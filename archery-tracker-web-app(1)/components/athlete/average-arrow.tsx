"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

interface AverageArrowProps {
  athlete: { average_arrow: number; name: string }
}

export function AverageArrow({ athlete }: AverageArrowProps) {
  const [filter, setFilter] = useState("all-time")

  // Mock data for different time periods
  const averagesByPeriod: Record<string, number> = {
    "all-time": athlete.average_arrow,
    "2025": 9.3,
    "2024": 9.1,
    "past-year": 9.2,
  }

  const currentAverage = averagesByPeriod[filter] || athlete.average_arrow

  // Calculate color based on score range
  const getArrowColor = (average: number): string => {
    if (average >= 10) return "text-yellow-400" // X/10
    if (average >= 9.7) return "text-yellow-500" // High 9
    if (average >= 9) return "text-yellow-600" // 9
    if (average >= 8) return "text-orange-500" // 8
    if (average >= 7) return "text-red-400" // 7
    return "text-red-600" // Below 7
  }

  const getGradientStyle = (average: number): React.CSSProperties => {
    const decimal = average % 1

    if (average >= 10) {
      return { color: "#facc15" } // Yellow for X/10
    }

    if (average >= 9 && average < 10) {
      // Between 9 (yellow) and 10/X (gold)
      if (decimal > 0.7) {
        return {
          background: "linear-gradient(135deg, #facc15 0%, #fbbf24 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          border: "2px solid #fbbf24",
          borderRadius: "8px",
          padding: "0 4px",
        }
      }
      return { color: "#facc15" } // Yellow
    }

    if (average >= 8 && average < 9) {
      // Between 8 (orange) and 9 (yellow)
      const percent = decimal * 100
      return {
        background: `linear-gradient(135deg, #f97316 ${100 - percent}%, #facc15 ${percent}%)`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }
    }

    if (average >= 7 && average < 8) {
      // Between 7 (red) and 8 (orange)
      const percent = decimal * 100
      return {
        background: `linear-gradient(135deg, #f87171 ${100 - percent}%, #f97316 ${percent}%)`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }
    }

    return { color: "#dc2626" } // Red for below 7
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Average Arrow Score</CardTitle>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-time">All Time</SelectItem>
            <SelectItem value="past-year">Past Year</SelectItem>
            <SelectItem value="2025">2025</SelectItem>
            <SelectItem value="2024">2024</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center py-8">
          <div className="text-8xl font-bold" style={getGradientStyle(currentAverage)}>
            {currentAverage.toFixed(1)}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {currentAverage >= 9.7
              ? "Elite Performance"
              : currentAverage >= 9.0
                ? "Excellent"
                : currentAverage >= 8.5
                  ? "Very Good"
                  : currentAverage >= 8.0
                    ? "Good"
                    : "Developing"}
          </p>
        </div>

        {/* Score range legend */}
        <div className="mt-6 space-y-2 border-t pt-4">
          <p className="text-xs font-medium text-muted-foreground mb-3">Score Range Guide:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <span>10/X Ring</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-yellow-600" />
              <span>9 Ring</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-orange-500" />
              <span>8 Ring</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <span>7 Ring</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground italic mt-2">Gradient colors indicate between-ring averages</p>
        </div>
      </CardContent>
    </Card>
  )
}
