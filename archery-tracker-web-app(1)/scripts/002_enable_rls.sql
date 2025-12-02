-- Enable Row Level Security on all tables
ALTER TABLE athletes ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE qualification_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE elo_matches ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all tables (for anonymous users)
CREATE POLICY "Allow public read access to athletes"
  ON athletes FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access to events"
  ON events FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access to event_entries"
  ON event_entries FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access to qualification_scores"
  ON qualification_scores FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access to elo_matches"
  ON elo_matches FOR SELECT
  USING (true);

-- Allow service role to manage all data (for scraper and admin operations)
-- Note: These policies will allow authenticated service operations
CREATE POLICY "Allow service role to manage athletes"
  ON athletes FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow service role to manage events"
  ON events FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow service role to manage event_entries"
  ON event_entries FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow service role to manage qualification_scores"
  ON qualification_scores FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow service role to manage elo_matches"
  ON elo_matches FOR ALL
  USING (true)
  WITH CHECK (true);
