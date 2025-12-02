-- Create athletes table
CREATE TABLE IF NOT EXISTS athletes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  birth_year INTEGER,
  gender TEXT CHECK (gender IN ('M', 'F', 'Other')),
  dominant_club TEXT,
  current_elo DECIMAL(10, 2) DEFAULT 1000.00,
  elo_history JSONB DEFAULT '[]'::jsonb,
  profile_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  betweenends_event_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  location TEXT,
  start_date DATE,
  end_date DATE,
  last_scraped_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create event_entries table
CREATE TABLE IF NOT EXISTS event_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  athlete_id UUID NOT NULL REFERENCES athletes(id) ON DELETE CASCADE,
  division TEXT,
  bow_type TEXT,
  class TEXT,
  target_assignment TEXT,
  seed INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(event_id, athlete_id)
);

-- Create qualification_scores table
CREATE TABLE IF NOT EXISTS qualification_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  athlete_id UUID NOT NULL REFERENCES athletes(id) ON DELETE CASCADE,
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  raw_arrow_string TEXT NOT NULL,
  total_score INTEGER NOT NULL,
  x_count INTEGER DEFAULT 0,
  ten_count INTEGER DEFAULT 0,
  nine_count INTEGER DEFAULT 0,
  end_breakdown JSONB DEFAULT '[]'::jsonb,
  round_number INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(athlete_id, event_id, round_number)
);

-- Create elo_matches table
CREATE TABLE IF NOT EXISTS elo_matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  athlete_a_id UUID NOT NULL REFERENCES athletes(id) ON DELETE CASCADE,
  athlete_b_id UUID NOT NULL REFERENCES athletes(id) ON DELETE CASCADE,
  winner_id UUID REFERENCES athletes(id) ON DELETE CASCADE,
  loser_id UUID REFERENCES athletes(id) ON DELETE CASCADE,
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  expected_score DECIMAL(5, 4),
  elo_change DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_athletes_normalized_name ON athletes(normalized_name);
CREATE INDEX IF NOT EXISTS idx_athletes_birth_year ON athletes(birth_year);
CREATE INDEX IF NOT EXISTS idx_athletes_current_elo ON athletes(current_elo DESC);
CREATE INDEX IF NOT EXISTS idx_events_betweenends_id ON events(betweenends_event_id);
CREATE INDEX IF NOT EXISTS idx_events_start_date ON events(start_date DESC);
CREATE INDEX IF NOT EXISTS idx_event_entries_athlete ON event_entries(athlete_id);
CREATE INDEX IF NOT EXISTS idx_event_entries_event ON event_entries(event_id);
CREATE INDEX IF NOT EXISTS idx_qual_scores_athlete ON qualification_scores(athlete_id);
CREATE INDEX IF NOT EXISTS idx_qual_scores_event ON qualification_scores(event_id);
CREATE INDEX IF NOT EXISTS idx_elo_matches_athlete_a ON elo_matches(athlete_a_id);
CREATE INDEX IF NOT EXISTS idx_elo_matches_athlete_b ON elo_matches(athlete_b_id);
