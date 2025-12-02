import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrophyIcon, UsersIcon, TrendingUpIcon, TargetIcon, BarChartIcon } from "lucide-react"
import { mockAthletes, mockEvents } from "@/lib/mock-data"
import { SearchBar } from "@/components/search-bar"

export default function HomePage() {
  // Top 5 athletes by ELO
  const topAthletes = [...mockAthletes].sort((a, b) => b.elo - a.elo).slice(0, 5)

  // Recent events (already sorted by date in mock data)
  const recentEvents = mockEvents.slice(0, 5)

  const features = [
    {
      icon: UsersIcon,
      title: "Athlete Profiles",
      description: "Comprehensive statistics, performance history, and rankings for every archer",
      href: "/rankings",
    },
    {
      icon: TrophyIcon,
      title: "Event Results",
      description: "Complete qualification scores, field strength analysis, and leaderboards",
      href: "/search?type=events",
    },
    {
      icon: TrendingUpIcon,
      title: "ELO Rankings",
      description: "Dynamic ratings that track performance and skill progression over time",
      href: "/rankings",
    },
    {
      icon: BarChartIcon,
      title: "Performance Analytics",
      description: "Arrow distribution, consistency scores, and detailed statistical breakdowns",
      href: "/rankings",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="border-b bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
                <TargetIcon className="h-10 w-10 text-primary" />
              </div>
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl">ArcheryTracker</h1>
            <p className="mt-4 text-balance text-lg text-muted-foreground md:text-xl">
              Track archery competition results, athlete rankings, and performance analytics
            </p>
            <div className="mt-8 flex justify-center">
              <SearchBar />
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Link key={feature.title} href={feature.href}>
                <Card className="h-full transition-colors hover:bg-accent">
                  <CardHeader>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Top Athletes & Recent Events */}
      <div className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-16">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Top Athletes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrophyIcon className="h-5 w-5 text-primary" />
                  Top Athletes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topAthletes.map((athlete, index) => (
                    <Link
                      key={athlete.id}
                      href={`/athletes/${athlete.id}`}
                      className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-accent"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{athlete.name}</p>
                          <p className="text-sm text-muted-foreground">{athlete.club}</p>
                        </div>
                      </div>
                      <div className="text-lg font-bold text-primary">{athlete.elo}</div>
                    </Link>
                  ))}
                </div>
                <div className="mt-4">
                  <Link href="/rankings">
                    <Button variant="outline" className="w-full bg-transparent">
                      View All Rankings
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Recent Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUpIcon className="h-5 w-5 text-primary" />
                  Recent Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentEvents.map((event) => (
                    <Link
                      key={event.id}
                      href={`/events/${event.id}`}
                      className="block rounded-lg border p-3 transition-colors hover:bg-accent"
                    >
                      <p className="font-medium">{event.name}</p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{event.location}</span>
                        <span>•</span>
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-4">
                  <Link href="/admin">
                    <Button variant="outline" className="w-full bg-transparent">
                      Admin Dashboard
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
