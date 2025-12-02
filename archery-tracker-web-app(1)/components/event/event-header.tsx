import { Card, CardContent } from "@/components/ui/card"
import type { Event } from "@/lib/mock-data"
import { CalendarIcon, MapPinIcon, TrophyIcon } from "lucide-react"

interface EventHeaderProps {
  event: Event
}

export function EventHeader({ event }: EventHeaderProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
              <TrophyIcon className="h-8 w-8 text-primary" />
            </div>

            <div className="flex-1">
              <h1 className="text-balance text-3xl font-bold tracking-tight">{event.name}</h1>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {event.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPinIcon className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                )}
                {event.date && (
                  <div className="flex items-center gap-1.5">
                    <CalendarIcon className="h-4 w-4" />
                    <span>
                      {new Date(event.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
