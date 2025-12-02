import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Athlete } from "@/lib/mock-data"
import { TrophyIcon, Target } from "lucide-react"
import { USATBadge } from "./usat-badge"
import { DivisionBadge } from "./division-badge"

interface AthleteHeaderProps {
  athlete: Athlete
}

export function AthleteHeader({ athlete }: AthleteHeaderProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-primary/10">
              <Target className="h-10 w-10 text-primary" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-balance text-3xl font-bold tracking-tight">{athlete.name}</h1>
                {(athlete.current_usat || athlete.former_usat_years.length > 0) && (
                  <USATBadge current={athlete.current_usat} years={athlete.former_usat_years} />
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                {athlete.clubs.map((club) => (
                  <Badge key={club} variant="secondary">
                    {club}
                  </Badge>
                ))}
                {athlete.gender && <Badge variant="outline">{athlete.gender === "M" ? "Male" : "Female"}</Badge>}
                {athlete.bow_type && (
                  <Badge variant="outline" className="capitalize">
                    {athlete.bow_type}
                  </Badge>
                )}
              </div>

              <div className="mt-3">
                <p className="text-sm text-muted-foreground mb-1">Divisions Competed In:</p>
                <div className="flex flex-wrap gap-2">
                  {athlete.divisions_competed.map((division) => (
                    <DivisionBadge key={division} code={division} clickable />
                  ))}
                </div>
                {athlete.primary_division && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Primary Division: <span className="font-medium">{athlete.primary_division}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrophyIcon className="h-4 w-4" />
              <span>Current ELO</span>
            </div>
            <div className="mt-1 text-4xl font-bold text-primary">{athlete.elo}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
