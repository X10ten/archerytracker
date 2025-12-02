"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { UserIcon, TrophyIcon, BuildingIcon } from "lucide-react"
import type { Athlete, Event } from "@/lib/mock-data"

interface SearchResultsProps {
  query: string
  type: string
  athletes: Athlete[]
  events: Event[]
  clubs: { name: string; athletes: Athlete[] }[]
}

export function SearchResults({ query, type, athletes, events, clubs }: SearchResultsProps) {
  if (!query || query.length < 2) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          Enter a search term to find athletes, events, or clubs
        </CardContent>
      </Card>
    )
  }

  const totalResults = athletes.length + events.length + clubs.length

  if (totalResults === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No results found for &quot;{query}&quot;
        </CardContent>
      </Card>
    )
  }

  return (
    <Tabs defaultValue={type === "all" ? "athletes" : type} className="w-full">
      <TabsList className="grid w-full max-w-md grid-cols-3">
        <TabsTrigger value="athletes">Athletes ({athletes.length})</TabsTrigger>
        <TabsTrigger value="events">Events ({events.length})</TabsTrigger>
        <TabsTrigger value="clubs">Clubs ({clubs.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="athletes" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Athletes</CardTitle>
          </CardHeader>
          <CardContent>
            {athletes.length > 0 ? (
              <div className="space-y-3">
                {athletes.map((athlete) => (
                  <Link
                    key={athlete.id}
                    href={`/athletes/${athlete.id}`}
                    className="block rounded-lg border p-4 transition-colors hover:bg-accent"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <UserIcon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium">{athlete.name}</h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            {athlete.club && <span>{athlete.club}</span>}
                            {athlete.birth_year && (
                              <Badge variant="outline" className="text-xs">
                                Class of {athlete.birth_year + 18}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">ELO</div>
                        <div className="text-xl font-bold text-primary">{athlete.elo}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground">No athletes found</div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="events" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Events</CardTitle>
          </CardHeader>
          <CardContent>
            {events.length > 0 ? (
              <div className="space-y-3">
                {events.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className="block rounded-lg border p-4 transition-colors hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <TrophyIcon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{event.name}</h3>
                        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                          {event.location && <span>{event.location}</span>}
                          {event.date && <span>{new Date(event.date).toLocaleDateString()}</span>}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground">No events found</div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="clubs" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Clubs</CardTitle>
          </CardHeader>
          <CardContent>
            {clubs.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {clubs.map((club) => (
                  <Link
                    key={club.name}
                    href={`/clubs/${encodeURIComponent(club.name)}`}
                    className="flex items-center justify-between gap-3 rounded-lg border p-4 transition-colors hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <BuildingIcon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{club.name}</h3>
                        <p className="text-sm text-muted-foreground">{club.athletes.length} athletes</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground">No clubs found</div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
