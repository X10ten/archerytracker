/**
 * ELO Rating System for Archery
 * Based on standard ELO with adjustments for archery competitions
 */

export const DEFAULT_ELO = 1000
export const K_FACTOR = 32 // Standard K-factor, can be adjusted

export interface EloCalculationParams {
  athleteAElo: number
  athleteBElo: number
  athleteAScore: number
  athleteBScore: number
  kFactor?: number
}

export interface EloResult {
  athleteANewElo: number
  athleteBNewElo: number
  athleteAChange: number
  athleteBChange: number
  expectedScoreA: number
  expectedScoreB: number
}

/**
 * Calculate expected score (win probability) for athlete A
 */
export function calculateExpectedScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400))
}

/**
 * Calculate actual score based on qualification performance
 * Returns a value between 0 and 1 representing relative performance
 */
export function calculateActualScore(scoreA: number, scoreB: number): number {
  const total = scoreA + scoreB
  if (total === 0) return 0.5 // Draw if both scored 0

  // Convert to a score between 0 and 1
  const ratio = scoreA / total

  // Apply sigmoid-like transformation to make it more like win/loss
  // This prevents extreme ELO changes from small score differences
  return ratio
}

/**
 * Calculate new ELO ratings for two athletes based on their scores
 */
export function calculateEloChange(params: EloCalculationParams): EloResult {
  const { athleteAElo, athleteBElo, athleteAScore, athleteBScore, kFactor = K_FACTOR } = params

  // Calculate expected scores (win probabilities)
  const expectedScoreA = calculateExpectedScore(athleteAElo, athleteBElo)
  const expectedScoreB = 1 - expectedScoreA

  // Calculate actual scores based on performance
  const actualScoreA = calculateActualScore(athleteAScore, athleteBScore)
  const actualScoreB = 1 - actualScoreA

  // Calculate ELO changes
  const athleteAChange = kFactor * (actualScoreA - expectedScoreA)
  const athleteBChange = kFactor * (actualScoreB - expectedScoreB)

  return {
    athleteANewElo: athleteAElo + athleteAChange,
    athleteBNewElo: athleteBElo + athleteBChange,
    athleteAChange,
    athleteBChange,
    expectedScoreA,
    expectedScoreB,
  }
}

/**
 * Calculate field strength for an event
 * Returns average ELO of all participants
 */
export function calculateFieldStrength(athleteElos: number[]): number {
  if (athleteElos.length === 0) return DEFAULT_ELO

  const sum = athleteElos.reduce((acc, elo) => acc + elo, 0)
  return sum / athleteElos.length
}

/**
 * Adjust ELO change based on event importance
 */
export function adjustForEventLevel(
  eloChange: number,
  eventLevel: "club" | "regional" | "national" | "international",
): number {
  const multipliers = {
    club: 0.7,
    regional: 0.85,
    national: 1.0,
    international: 1.2,
  }

  return eloChange * multipliers[eventLevel]
}

/**
 * Calculate ELO change for an athlete based on their performance vs field
 * This is used when we don't have head-to-head matchups
 */
export function calculateEloVsField(params: {
  athleteElo: number
  athleteScore: number
  fieldAverageElo: number
  fieldAverageScore: number
  fieldSize: number
  kFactor?: number
}): {
  newElo: number
  change: number
  expectedScore: number
} {
  const { athleteElo, athleteScore, fieldAverageElo, fieldAverageScore, fieldSize, kFactor = K_FACTOR } = params

  // Calculate expected performance
  const expectedScore = calculateExpectedScore(athleteElo, fieldAverageElo)

  // Calculate actual performance relative to field
  const actualScore = calculateActualScore(athleteScore, fieldAverageScore)

  // Scale the K-factor based on field size (more competitors = more reliable result)
  const scaledKFactor = kFactor * Math.min(1, Math.log10(fieldSize + 1))

  // Calculate ELO change
  const change = scaledKFactor * (actualScore - expectedScore)

  return {
    newElo: athleteElo + change,
    change,
    expectedScore,
  }
}
