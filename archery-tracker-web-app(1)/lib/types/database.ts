export interface Athlete {
  id: string
  canonical_name: string
  normalized_name: string
  birth_year: number | null
  gender: "M" | "F" | "Other" | null
  dominant_club: string | null
  current_elo: number
  elo_history: EloHistoryEntry[]
  profile_image_url: string | null
  created_at: string
  updated_at: string
}

export interface EloHistoryEntry {
  date: string
  elo: number
  event_id?: string
}

export interface Event {
  id: string
  betweenends_event_id: string
  name: string
  location: string | null
  start_date: string | null
  end_date: string | null
  last_scraped_at: string | null
  created_at: string
  updated_at: string
}

export interface EventEntry {
  id: string
  event_id: string
  athlete_id: string
  division: string | null
  bow_type: string | null
  class: string | null
  target_assignment: string | null
  seed: number | null
  created_at: string
  updated_at: string
}

export interface QualificationScore {
  id: string
  athlete_id: string
  event_id: string
  raw_arrow_string: string
  total_score: number
  x_count: number
  ten_count: number
  nine_count: number
  end_breakdown: number[]
  round_number: number
  created_at: string
  updated_at: string
}

export interface EloMatch {
  id: string
  athlete_a_id: string
  athlete_b_id: string
  winner_id: string | null
  loser_id: string | null
  event_id: string
  expected_score: number | null
  elo_change: number | null
  created_at: string
}

// BetweenEnds API types
export interface BetweenEndsEvent {
  id: string
  name: string
  location?: string
  date?: string
  divisions?: string[]
  archers?: BetweenEndsArcher[]
}

export interface BetweenEndsArcher {
  name: string
  class?: string
  gender?: "M" | "F"
  bow_type?: string
  birth_year?: number
}

export interface BetweenEndsScore {
  archer_name: string
  arrow_string: string
  total: number
  x_count?: number
  ten_count?: number
  ends?: number[]
  target?: string
  rank?: number
}
