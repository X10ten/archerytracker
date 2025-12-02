/**
 * BetweenEnds API client for fetching archery competition data
 */

const BETWEENENDS_API_BASE = "https://resultsapi.herokuapp.com"
const BETWEENENDS_TOURNAMENTS_URL = "https://www.betweenends.com/tournaments"

export interface BetweenEndsEventMetadata {
  id: string
  name: string
  location?: string
  date?: string
  startDate?: string
  endDate?: string
  divisions?: string[]
  archers?: Array<{
    name: string
    class?: string
    gender?: "M" | "F"
    bow_type?: string
    birth_year?: number
  }>
}

export interface BetweenEndsScoreData {
  archer_name: string
  arrow_string: string
  total: number
  x_count?: number
  ten_count?: number
  ends?: number[]
  target?: string
  rank?: number
  division?: string
  bow_type?: string
  class?: string
}

/**
 * Fetch event metadata from BetweenEnds API
 */
export async function fetchEventMetadata(eventId: string): Promise<BetweenEndsEventMetadata | null> {
  try {
    const response = await fetch(`${BETWEENENDS_API_BASE}/events/${eventId}`, {
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      console.error(`[v0] Failed to fetch event ${eventId}: ${response.status}`)
      return null
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error(`[v0] Error fetching event metadata for ${eventId}:`, error)
    return null
  }
}

/**
 * Fetch qualification scores for an event
 */
export async function fetchEventScores(eventId: string): Promise<BetweenEndsScoreData[]> {
  try {
    const response = await fetch(`${BETWEENENDS_API_BASE}/events/${eventId}/scores`, {
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      console.error(`[v0] Failed to fetch scores for event ${eventId}: ${response.status}`)
      return []
    }

    const data = await response.json()
    return Array.isArray(data) ? data : []
  } catch (error) {
    console.error(`[v0] Error fetching event scores for ${eventId}:`, error)
    return []
  }
}

/**
 * Parse arrow string to extract X, 10, 9 counts and end breakdown
 */
export function parseArrowString(arrowString: string): {
  xCount: number
  tenCount: number
  nineCount: number
  endBreakdown: number[]
  totalScore: number
} {
  const arrows = arrowString.split("")
  let xCount = 0
  let tenCount = 0
  let nineCount = 0
  const endBreakdown: number[] = []
  let currentEnd = 0
  let arrowsInEnd = 0
  const arrowsPerEnd = 6 // Standard for most archery rounds

  for (const arrow of arrows) {
    const upperArrow = arrow.toUpperCase()
    let value = 0

    if (upperArrow === "X") {
      value = 10
      xCount++
      tenCount++ // X counts as a 10
    } else if (upperArrow === "1" && arrows[arrows.indexOf(arrow) + 1] === "0") {
      // Handle "10" as two characters
      continue
    } else if (arrow === "0" && arrows[arrows.indexOf(arrow) - 1] === "1") {
      value = 10
      tenCount++
    } else if (!isNaN(Number.parseInt(arrow))) {
      value = Number.parseInt(arrow)
      if (value === 9) nineCount++
    } else if (upperArrow === "M") {
      value = 0 // Miss
    }

    currentEnd += value
    arrowsInEnd++

    if (arrowsInEnd === arrowsPerEnd) {
      endBreakdown.push(currentEnd)
      currentEnd = 0
      arrowsInEnd = 0
    }
  }

  // Add remaining arrows if any
  if (arrowsInEnd > 0) {
    endBreakdown.push(currentEnd)
  }

  const totalScore = endBreakdown.reduce((sum, end) => sum + end, 0)

  return {
    xCount,
    tenCount,
    nineCount,
    endBreakdown,
    totalScore,
  }
}

/**
 * Normalize athlete name for matching
 */
export function normalizeAthleteName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
}

/**
 * Scrape event IDs from BetweenEnds tournaments page
 * Note: This would typically use a headless browser or HTML parser
 * For now, this is a placeholder that would need actual implementation
 */
export async function scrapeEventIds(): Promise<string[]> {
  // In a real implementation, this would:
  // 1. Fetch the tournaments page
  // 2. Parse HTML to extract event IDs from /tournaments/{id} URLs
  // 3. Return the list of unique event IDs

  console.log("[v0] Event ID scraping would be implemented with a proper HTML parser")
  return []
}
