"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { SettingsIcon, DatabaseIcon, RefreshCwIcon, ActivityIcon, AlertCircleIcon } from "lucide-react"
import { useState } from "react"
import { mockAthletes, mockEvents } from "@/lib/mock-data"

export default function AdminPage() {
  const [eventId, setEventId] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [logs, setLogs] = useState([
    { time: "2025-01-15 10:23:45", message: "System initialized", type: "info" as const },
    { time: "2025-01-15 10:25:12", message: "Ready to process events", type: "success" as const },
  ])

  const handleProcessEvent = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setLogs((prev) => [
        {
          time: new Date().toISOString().slice(0, 19).replace("T", " "),
          message: `Processing event ${eventId}...`,
          type: "info" as const,
        },
        ...prev,
      ])
      setTimeout(() => {
        setLogs((prev) => [
          {
            time: new Date().toISOString().slice(0, 19).replace("T", " "),
            message: `Event ${eventId} processed successfully`,
            type: "success" as const,
          },
          ...prev,
        ])
        setIsProcessing(false)
        setEventId("")
      }, 2000)
    }, 500)
  }

  const handleRebuildElo = () => {
    setIsProcessing(true)
    setLogs((prev) => [
      {
        time: new Date().toISOString().slice(0, 19).replace("T", " "),
        message: "Starting ELO rebuild...",
        type: "info" as const,
      },
      ...prev,
    ])
    setTimeout(() => {
      setLogs((prev) => [
        {
          time: new Date().toISOString().slice(0, 19).replace("T", " "),
          message: "ELO rankings rebuilt successfully",
          type: "success" as const,
        },
        ...prev,
      ])
      setIsProcessing(false)
    }, 3000)
  }

  const totalAthletes = mockAthletes.length
  const totalEvents = mockEvents.length
  const avgElo = (mockAthletes.reduce((sum, a) => sum + a.elo, 0) / totalAthletes).toFixed(0)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <SettingsIcon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage scraping, rankings, and system operations</p>
          </div>
        </div>

        {/* System Stats */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <DatabaseIcon className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Athletes</p>
                  <p className="text-2xl font-bold">{totalAthletes}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <ActivityIcon className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Events</p>
                  <p className="text-2xl font-bold">{totalEvents}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <RefreshCwIcon className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Average ELO</p>
                  <p className="text-2xl font-bold">{avgElo}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Event Processing */}
          <Card>
            <CardHeader>
              <CardTitle>Process Event</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">Event ID</label>
                <Input
                  type="text"
                  placeholder="Enter BetweenEnds event ID"
                  value={eventId}
                  onChange={(e) => setEventId(e.target.value)}
                  disabled={isProcessing}
                />
              </div>
              <Button onClick={handleProcessEvent} disabled={!eventId || isProcessing} className="w-full">
                {isProcessing ? "Processing..." : "Process Single Event"}
              </Button>
              <p className="text-xs text-muted-foreground">
                This will fetch event data from BetweenEnds API and update the database
              </p>
            </CardContent>
          </Card>

          {/* ELO Management */}
          <Card>
            <CardHeader>
              <CardTitle>ELO Rankings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleRebuildElo}
                disabled={isProcessing}
                variant="outline"
                className="w-full bg-transparent"
              >
                <RefreshCwIcon className="mr-2 h-4 w-4" />
                Rebuild All Rankings
              </Button>
              <p className="text-xs text-muted-foreground">
                This will recalculate ELO ratings for all athletes from scratch
              </p>
              <div className="space-y-2 rounded-lg border p-3">
                <p className="text-sm font-medium">Quick Stats</p>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Highest ELO</span>
                  <span className="font-medium">{Math.max(...mockAthletes.map((a) => a.elo))}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Lowest ELO</span>
                  <span className="font-medium">{Math.min(...mockAthletes.map((a) => a.elo))}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Logs */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>System Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {logs.map((log, index) => (
                <div key={index} className="flex items-start gap-3 rounded-lg border p-3 text-sm">
                  <AlertCircleIcon
                    className={`mt-0.5 h-4 w-4 ${
                      log.type === "success"
                        ? "text-green-500"
                        : log.type === "error"
                          ? "text-red-500"
                          : "text-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="font-medium">{log.message}</p>
                    <p className="text-xs text-muted-foreground">{log.time}</p>
                  </div>
                  <Badge variant={log.type === "success" ? "default" : "secondary"}>{log.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
