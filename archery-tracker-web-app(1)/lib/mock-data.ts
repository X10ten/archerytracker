// Mock data for ArcheryTracker UI prototype

export const DIVISION_CODES = {
  // Recurve
  RM: { name: "Recurve Men", category: "Senior", gender: "M", bow: "recurve", color: "bg-blue-600" },
  RW: { name: "Recurve Women", category: "Senior", gender: "F", bow: "recurve", color: "bg-blue-600" },
  RJM: { name: "Recurve Junior Men", category: "U21", gender: "M", bow: "recurve", color: "bg-blue-600" },
  RJW: { name: "Recurve Junior Women", category: "U21", gender: "F", bow: "recurve", color: "bg-blue-600" },
  RCM: { name: "Recurve Cadet Men", category: "U18", gender: "M", bow: "recurve", color: "bg-blue-600" },
  RCW: { name: "Recurve Cadet Women", category: "U18", gender: "F", bow: "recurve", color: "bg-blue-600" },
  RMM: { name: "Recurve Master Men", category: "50+", gender: "M", bow: "recurve", color: "bg-blue-600" },
  RMW: { name: "Recurve Master Women", category: "50+", gender: "F", bow: "recurve", color: "bg-blue-600" },

  // Compound
  CM: { name: "Compound Men", category: "Senior", gender: "M", bow: "compound", color: "bg-red-600" },
  CW: { name: "Compound Women", category: "Senior", gender: "F", bow: "compound", color: "bg-red-600" },
  CJM: { name: "Compound Junior Men", category: "U21", gender: "M", bow: "compound", color: "bg-red-600" },
  CJW: { name: "Compound Junior Women", category: "U21", gender: "F", bow: "compound", color: "bg-red-600" },
  CCM: { name: "Compound Cadet Men", category: "U18", gender: "M", bow: "compound", color: "bg-red-600" },
  CCW: { name: "Compound Cadet Women", category: "U18", gender: "F", bow: "compound", color: "bg-red-600" },
  CMM: { name: "Compound Master Men", category: "50+", gender: "M", bow: "compound", color: "bg-red-600" },
  CMW: { name: "Compound Master Women", category: "50+", gender: "F", bow: "compound", color: "bg-red-600" },

  // Barebow
  BM: { name: "Barebow Men", category: "Senior", gender: "M", bow: "barebow", color: "bg-amber-700" },
  BW: { name: "Barebow Women", category: "Senior", gender: "F", bow: "barebow", color: "bg-amber-700" },
  BJM: { name: "Barebow Junior Men", category: "U21", gender: "M", bow: "barebow", color: "bg-amber-700" },
  BJW: { name: "Barebow Junior Women", category: "U21", gender: "F", bow: "barebow", color: "bg-amber-700" },
  BCM: { name: "Barebow Cadet Men", category: "U18", gender: "M", bow: "barebow", color: "bg-amber-700" },
  BCW: { name: "Barebow Cadet Women", category: "U18", gender: "F", bow: "barebow", color: "bg-amber-700" },
  BMM: { name: "Barebow Master Men", category: "50+", gender: "M", bow: "barebow", color: "bg-amber-700" },
  BMW: { name: "Barebow Master Women", category: "50+", gender: "F", bow: "barebow", color: "bg-amber-700" },

  // Fixed Pins
  FM: { name: "Fixed Pins Men", category: "Senior", gender: "M", bow: "fixed-pins", color: "bg-green-700" },
  FW: { name: "Fixed Pins Women", category: "Senior", gender: "F", bow: "fixed-pins", color: "bg-green-700" },
  FJM: { name: "Fixed Pins Junior Men", category: "U21", gender: "M", bow: "fixed-pins", color: "bg-green-700" },
  FJW: { name: "Fixed Pins Junior Women", category: "U21", gender: "F", bow: "fixed-pins", color: "bg-green-700" },
  FCM: { name: "Fixed Pins Cadet Men", category: "U18", gender: "M", bow: "fixed-pins", color: "bg-green-700" },
  FCW: { name: "Fixed Pins Cadet Women", category: "U18", gender: "F", bow: "fixed-pins", color: "bg-green-700" },
  FMM: { name: "Fixed Pins Master Men", category: "50+", gender: "M", bow: "fixed-pins", color: "bg-green-700" },
  FMW: { name: "Fixed Pins Master Women", category: "50+", gender: "F", bow: "fixed-pins", color: "bg-green-700" },

  // Para
  ROM: { name: "Para Recurve Men Open", category: "Para Open", gender: "M", bow: "recurve", color: "bg-purple-600" },
  ROW: { name: "Para Recurve Women Open", category: "Para Open", gender: "F", bow: "recurve", color: "bg-purple-600" },
  COM: { name: "Para Compound Men Open", category: "Para Open", gender: "M", bow: "compound", color: "bg-pink-600" },
  COW: { name: "Para Compound Women Open", category: "Para Open", gender: "F", bow: "compound", color: "bg-pink-600" },
  W1M: { name: "Para W1 Men", category: "W1", gender: "M", bow: "compound", color: "bg-yellow-600" },
  W1W: { name: "Para W1 Women", category: "W1", gender: "F", bow: "compound", color: "bg-yellow-600" },
} as const

export type DivisionCode = keyof typeof DIVISION_CODES

export interface Athlete {
  id: number
  name: string
  birth_year: number
  clubs: string[]
  divisions_competed: DivisionCode[]
  primary_division?: DivisionCode
  elo: number
  best_score: number
  average_score: number
  consistency: number
  gender: "M" | "F"
  bow_type: "recurve" | "compound" | "barebow" | "fixed-pins"
  profile_image?: string
  total_events: number
  total_wins: number
  total_podiums: number
  win_percentage: number
  average_arrow: number
  current_usat: boolean
  former_usat_years: number[]
}

export interface Event {
  id: number
  name: string
  location: string
  date: string
  strength: number
  participants: number
}

export interface Result {
  athlete: string
  athlete_id: number
  division: DivisionCode
  score: number
  x_count: number
  qual_rank: number
  elim_rank?: number
  club: string
  ten_count?: number
  nine_count?: number
  event_id: number
  event_name: string
  date: string
  location: string
  elo_change: number
}

export interface PodiumResult extends Result {
  placement: 1 | 2 | 3
  medal: "gold" | "silver" | "bronze"
}

export interface EloHistory {
  date: string
  elo: number
  event: string
}

export const mockAthletes: Athlete[] = [
  {
    id: 1,
    name: "Joshua Baek",
    birth_year: 2006,
    clubs: ["Columbia University Archery", "X10 Performance"],
    divisions_competed: ["RM", "RJM", "RCM"],
    primary_division: "RJM",
    elo: 1480,
    best_score: 675,
    average_score: 662,
    consistency: 3.1,
    gender: "M",
    bow_type: "recurve",
    total_events: 18,
    total_wins: 3,
    total_podiums: 8,
    win_percentage: 16.7,
    average_arrow: 9.2,
    current_usat: false,
    former_usat_years: [2023, 2024],
  },
  {
    id: 2,
    name: "Sarah Johnson",
    birth_year: 2004,
    clubs: ["USA Archery"],
    divisions_competed: ["RW"],
    primary_division: "RW",
    elo: 1520,
    best_score: 682,
    average_score: 670,
    consistency: 2.8,
    gender: "F",
    bow_type: "recurve",
    total_events: 22,
    total_wins: 5,
    total_podiums: 12,
    win_percentage: 22.7,
    average_arrow: 9.4,
    current_usat: true,
    former_usat_years: [2021, 2022, 2023, 2024, 2025],
  },
  {
    id: 3,
    name: "Michael Chen",
    birth_year: 2005,
    clubs: ["Stanford Archery"],
    divisions_competed: ["CM", "CJM"],
    primary_division: "CJM",
    elo: 1501,
    best_score: 678,
    average_score: 665,
    consistency: 3.0,
    gender: "M",
    bow_type: "compound",
    total_events: 20,
    total_wins: 4,
    total_podiums: 10,
    win_percentage: 20.0,
    average_arrow: 9.3,
    current_usat: true,
    former_usat_years: [2024, 2025],
  },
  {
    id: 4,
    name: "Emma Davis",
    birth_year: 2007,
    clubs: ["Texas A&M Archery"],
    divisions_competed: ["RJW", "RCW"],
    primary_division: "RCW",
    elo: 1410,
    best_score: 668,
    average_score: 655,
    consistency: 3.5,
    gender: "F",
    bow_type: "recurve",
    total_events: 15,
    total_wins: 2,
    total_podiums: 6,
    win_percentage: 13.3,
    average_arrow: 9.1,
    current_usat: false,
    former_usat_years: [],
  },
  {
    id: 5,
    name: "Alex Martinez",
    birth_year: 2003,
    clubs: ["UCLA Archery"],
    divisions_competed: ["RM"],
    primary_division: "RM",
    elo: 1495,
    best_score: 680,
    average_score: 668,
    consistency: 2.9,
    gender: "M",
    bow_type: "recurve",
    total_events: 24,
    total_wins: 4,
    total_podiums: 11,
    win_percentage: 16.7,
    average_arrow: 9.3,
    current_usat: false,
    former_usat_years: [2022, 2023],
  },
  {
    id: 6,
    name: "Olivia Brown",
    birth_year: 2006,
    clubs: ["Columbia University Archery"],
    divisions_competed: ["CW", "CJW"],
    primary_division: "CJW",
    elo: 1435,
    best_score: 672,
    average_score: 658,
    consistency: 3.1,
    gender: "F",
    bow_type: "compound",
    total_events: 16,
    total_wins: 2,
    total_podiums: 7,
    win_percentage: 12.5,
    average_arrow: 9.1,
    current_usat: false,
    former_usat_years: [],
  },
  {
    id: 7,
    name: "Daniel Lee",
    birth_year: 2005,
    clubs: ["MIT Archery"],
    divisions_competed: ["BM", "BJM"],
    primary_division: "BJM",
    elo: 1465,
    best_score: 676,
    average_score: 663,
    consistency: 3.0,
    gender: "M",
    bow_type: "barebow",
    total_events: 19,
    total_wins: 3,
    total_podiums: 9,
    win_percentage: 15.8,
    average_arrow: 9.2,
    current_usat: false,
    former_usat_years: [],
  },
  {
    id: 8,
    name: "Sophia Williams",
    birth_year: 2004,
    clubs: ["Harvard Archery"],
    divisions_competed: ["RW"],
    primary_division: "RW",
    elo: 1505,
    best_score: 681,
    average_score: 669,
    consistency: 2.7,
    gender: "F",
    bow_type: "recurve",
    total_events: 21,
    total_wins: 4,
    total_podiums: 11,
    win_percentage: 19.0,
    average_arrow: 9.3,
    current_usat: true,
    former_usat_years: [2023, 2024, 2025],
  },
]

export const mockEvents: Event[] = [
  {
    id: 5058,
    name: "Easton Foundations SoCal Showdown",
    location: "Chula Vista, CA",
    date: "2025-06-20",
    strength: 1820,
    participants: 212,
  },
  {
    id: 5059,
    name: "National Indoor Championships",
    location: "Las Vegas, NV",
    date: "2025-05-15",
    strength: 1950,
    participants: 285,
  },
  {
    id: 5060,
    name: "Arizona Cup Qualifier",
    location: "Phoenix, AZ",
    date: "2025-04-12",
    strength: 1720,
    participants: 156,
  },
  {
    id: 5061,
    name: "East Coast Championship",
    location: "New York, NY",
    date: "2025-03-28",
    strength: 1880,
    participants: 198,
  },
  {
    id: 5062,
    name: "Texas State Open",
    location: "Austin, TX",
    date: "2025-02-18",
    strength: 1650,
    participants: 142,
  },
]

export const mockResults: Result[] = [
  {
    athlete: "Sarah Johnson",
    athlete_id: 2,
    division: "RW",
    score: 682,
    x_count: 24,
    qual_rank: 1,
    elim_rank: 1,
    club: "USA Archery",
    ten_count: 48,
    nine_count: 12,
    event_id: 5058,
    event_name: "Easton Foundations SoCal Showdown",
    date: "2025-06-20",
    location: "Chula Vista, CA",
    elo_change: 28,
  },
  {
    athlete: "Sophia Williams",
    athlete_id: 8,
    division: "RW",
    score: 681,
    x_count: 23,
    qual_rank: 2,
    elim_rank: 2,
    club: "Harvard Archery",
    ten_count: 47,
    nine_count: 13,
    event_id: 5058,
    event_name: "Easton Foundations SoCal Showdown",
    date: "2025-06-20",
    location: "Chula Vista, CA",
    elo_change: 18,
  },
  {
    athlete: "Alex Martinez",
    athlete_id: 5,
    division: "RM",
    score: 680,
    x_count: 22,
    qual_rank: 3,
    elim_rank: 3,
    club: "UCLA Archery",
    ten_count: 46,
    nine_count: 14,
    event_id: 5058,
    event_name: "Easton Foundations SoCal Showdown",
    date: "2025-06-20",
    location: "Chula Vista, CA",
    elo_change: 12,
  },
  {
    athlete: "Michael Chen",
    athlete_id: 3,
    division: "CJM",
    score: 678,
    x_count: 21,
    qual_rank: 1,
    elim_rank: 1,
    club: "Stanford Archery",
    ten_count: 45,
    nine_count: 15,
    event_id: 5058,
    event_name: "Easton Foundations SoCal Showdown",
    date: "2025-06-20",
    location: "Chula Vista, CA",
    elo_change: 22,
  },
  {
    athlete: "Joshua Baek",
    athlete_id: 1,
    division: "RJM",
    score: 665,
    x_count: 18,
    qual_rank: 5,
    elim_rank: 3,
    club: "Columbia University Archery",
    ten_count: 42,
    nine_count: 18,
    event_id: 5058,
    event_name: "Easton Foundations SoCal Showdown",
    date: "2025-06-20",
    location: "Chula Vista, CA",
    elo_change: 15,
  },
  {
    athlete: "Emma Davis",
    athlete_id: 4,
    division: "RCW",
    score: 652,
    x_count: 16,
    qual_rank: 2,
    elim_rank: 4,
    club: "Texas A&M Archery",
    ten_count: 38,
    nine_count: 22,
    event_id: 5058,
    event_name: "Easton Foundations SoCal Showdown",
    date: "2025-06-20",
    location: "Chula Vista, CA",
    elo_change: 8,
  },
]

export const mockEloHistory: EloHistory[] = [
  { date: "2025-01-15", elo: 1380, event: "Winter Indoor" },
  { date: "2025-02-20", elo: 1405, event: "Texas State Open" },
  { date: "2025-03-28", elo: 1425, event: "East Coast Championship" },
  { date: "2025-04-12", elo: 1440, event: "Arizona Cup" },
  { date: "2025-05-15", elo: 1465, event: "National Indoor" },
  { date: "2025-06-20", elo: 1480, event: "SoCal Showdown" },
]

// Helper function to search mock data
export function searchMockData(query: string) {
  const lowerQuery = query.toLowerCase()

  const athletes = mockAthletes.filter(
    (a) =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.clubs.some((club) => club.toLowerCase().includes(lowerQuery)) ||
      a.divisions_competed.some((div) => DIVISION_CODES[div].name.toLowerCase().includes(lowerQuery)),
  )

  const events = mockEvents.filter(
    (e) => e.name.toLowerCase().includes(lowerQuery) || e.location.toLowerCase().includes(lowerQuery),
  )

  const clubs = Array.from(new Set(mockAthletes.flatMap((a) => a.clubs)))
    .filter((club) => club.toLowerCase().includes(lowerQuery))
    .map((club) => ({
      name: club,
      athletes: mockAthletes.filter((a) => a.clubs.includes(club)),
    }))

  return { athletes, events, clubs }
}

// Get athlete by ID
export function getAthleteById(id: number): Athlete | undefined {
  return mockAthletes.find((a) => a.id === id)
}

// Get event by ID
export function getEventById(id: number): Event | undefined {
  return mockEvents.find((e) => e.id === id)
}

// Get club athletes
export function getClubAthletes(clubName: string): Athlete[] {
  return mockAthletes.filter((a) => a.clubs.includes(clubName))
}

// Get athlete results
export function getAthleteResults(athleteId: number): Result[] {
  return mockResults.filter((r) => r.athlete_id === athleteId)
}

// Get athlete podiums
export function getAthletePodiums(athleteId: number): PodiumResult[] {
  return mockResults
    .filter((r) => r.athlete_id === athleteId && r.elim_rank && r.elim_rank <= 3)
    .map((r) => ({
      ...r,
      placement: r.elim_rank as 1 | 2 | 3,
      medal: r.elim_rank === 1 ? "gold" : r.elim_rank === 2 ? "silver" : "bronze",
    }))
}
