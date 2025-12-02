"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DatabaseIcon,
  DownloadIcon,
  RefreshCwIcon,
  TrendingUpIcon,
  AlertCircleIcon,
  CheckCircleIcon,
} from "lucide-react"

export function AdminDashboard() {
  const [eventId, setEventId] = useState("")
  const [eventIds, setEventIds] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleProcessEvent = async () => {
    if (!eventId.trim()) {
      setError("Please enter an event ID")
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch("/api/scraper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "process-event",
          eventId: eventId.trim(),
        }),
      })

      const data = await response.json()
      if (data.success) {
        setResult({ type: "success", message: "Event processed successfully" })
        setEventId("")
      } else {
        setError(data.error || "Failed to process event")
      }
    } catch (err) {
      setError("Network error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleBatchProcess = async () => {
    const ids = eventIds
      .split("\n")
      .map((id) => id.trim())
      .filter(Boolean)

    if (ids.length === 0) {
      setError("Please enter at least one event ID")
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch("/api/scraper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "process-batch",
          eventIds: ids,
        }),
      })

      const data = await response.json()
      setResult({
        type: "success",
        message: `Processed ${data.processed} events successfully. ${data.failed} failed.`,
        details: data,
      })
      setEventIds("")
    } catch (err) {
      setError("Network error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateElo = async (eventId?: string) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch("/api/elo/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: eventId ? "update-event" : "rebuild-all",
          eventId,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setResult({
          type: "success",
          message: eventId
            ? `Updated ELO for ${data.athletesUpdated} athletes`
            : `Rebuilt ELO for ${data.eventsProcessed} events`,
        })
      } else {
        setError(data.error || "Failed to update ELO")
      }
    } catch (err) {
      setError("Network error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircleIcon className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <Alert>
          <CheckCircleIcon className="h-4 w-4" />
          <AlertDescription>
            {result.message}
            {result.details && <pre className="mt-2 text-xs">{JSON.stringify(result.details, null, 2)}</pre>}
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="scrape" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="scrape">Scraping</TabsTrigger>
          <TabsTrigger value="elo">ELO Management</TabsTrigger>
        </TabsList>

        <TabsContent value="scrape" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DownloadIcon className="h-5 w-5" />
                Process Single Event
              </CardTitle>
              <CardDescription>Import data from a single BetweenEnds event using its ID</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="eventId">BetweenEnds Event ID</Label>
                <Input
                  id="eventId"
                  placeholder="e.g., 12345"
                  value={eventId}
                  onChange={(e) => setEventId(e.target.value)}
                />
              </div>
              <Button onClick={handleProcessEvent} disabled={loading}>
                {loading ? (
                  <>
                    <RefreshCwIcon className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Process Event
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DatabaseIcon className="h-5 w-5" />
                Batch Process Events
              </CardTitle>
              <CardDescription>Import multiple events (one ID per line)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="eventIds">Event IDs (one per line)</Label>
                <Textarea
                  id="eventIds"
                  placeholder="12345&#10;12346&#10;12347"
                  value={eventIds}
                  onChange={(e) => setEventIds(e.target.value)}
                  rows={6}
                />
              </div>
              <Button onClick={handleBatchProcess} disabled={loading}>
                {loading ? (
                  <>
                    <RefreshCwIcon className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <DatabaseIcon className="mr-2 h-4 w-4" />
                    Batch Process
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="elo" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCwIcon className="h-5 w-5" />
                Rebuild All ELO Ratings
              </CardTitle>
              <CardDescription>
                Recalculate ELO ratings for all athletes from scratch. This processes all events in chronological order.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => handleUpdateElo()} disabled={loading} variant="destructive">
                {loading ? (
                  <>
                    <RefreshCwIcon className="mr-2 h-4 w-4 animate-spin" />
                    Rebuilding...
                  </>
                ) : (
                  <>
                    <TrendingUpIcon className="mr-2 h-4 w-4" />
                    Rebuild All ELO
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUpIcon className="h-5 w-5" />
                Update ELO for Event
              </CardTitle>
              <CardDescription>Update ELO ratings based on a single event</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="eloEventId">Event ID</Label>
                <Input
                  id="eloEventId"
                  placeholder="Enter event UUID"
                  value={eventId}
                  onChange={(e) => setEventId(e.target.value)}
                />
              </div>
              <Button onClick={() => handleUpdateElo(eventId)} disabled={loading || !eventId}>
                {loading ? (
                  <>
                    <RefreshCwIcon className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <TrendingUpIcon className="mr-2 h-4 w-4" />
                    Update ELO
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
