"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { DIVISION_CODES, type DivisionCode } from "@/lib/mock-data"

interface RankingsFiltersProps {
  currentGender?: string
  currentDivision?: DivisionCode
  currentBowType?: string
  currentUsatStatus?: string
}

export function RankingsFilters({
  currentGender,
  currentDivision,
  currentBowType,
  currentUsatStatus,
}: RankingsFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value && value !== "all") {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/rankings?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push("/rankings")
  }

  const hasFilters = currentGender || currentDivision || currentBowType || currentUsatStatus

  const divisionOptions = Object.entries(DIVISION_CODES).map(([code, info]) => ({
    code,
    name: info.name,
    category: info.category,
  }))

  // Group divisions by category
  const categories = ["Senior", "U21", "U18", "50+", "Para Open", "W1"]

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Gender</label>
            <Select value={currentGender || "all"} onValueChange={(value) => handleFilterChange("gender", value)}>
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="M">Male</SelectItem>
                <SelectItem value="F">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Division</label>
            <Select value={currentDivision || "all"} onValueChange={(value) => handleFilterChange("division", value)}>
              <SelectTrigger>
                <SelectValue placeholder="All Divisions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Divisions</SelectItem>
                {categories.map((category) => (
                  <div key={category}>
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">{category}</div>
                    {divisionOptions
                      .filter((d) => d.category === category)
                      .map((division) => (
                        <SelectItem key={division.code} value={division.code}>
                          {division.code} - {division.name}
                        </SelectItem>
                      ))}
                  </div>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Bow Type</label>
            <Select value={currentBowType || "all"} onValueChange={(value) => handleFilterChange("bowType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="recurve">Recurve</SelectItem>
                <SelectItem value="compound">Compound</SelectItem>
                <SelectItem value="barebow">Barebow</SelectItem>
                <SelectItem value="fixed-pins">Fixed Pins</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">USAT Status</label>
            <Select
              value={currentUsatStatus || "all"}
              onValueChange={(value) => handleFilterChange("usatStatus", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="current">Current USAT Only</SelectItem>
                <SelectItem value="former">Former USAT Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {hasFilters && (
            <div className="self-end">
              <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
