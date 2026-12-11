import type { SessionRecord, VocabularyProgress } from '../types'

export function calculateBrainScore(sessions: SessionRecord[], vocab: VocabularyProgress) {
  const recent = sessions.slice(-40)
  const average = recent.length
    ? recent.reduce((sum, session) => sum + session.score, 0) / recent.length
    : 42
  const breadth = new Set(recent.map((session) => session.domain)).size
  const vocabularyLift = vocab.known.length * 1.4 + vocab.favorites.length * 0.6
  const consistency = Math.min(120, sessions.length * 6)

  return Math.min(1000, Math.round(average * 6.2 + breadth * 32 + vocabularyLift + consistency))
}

export function domainAverage(sessions: SessionRecord[], domain: string) {
  const scoped = sessions.filter((session) => session.domain === domain)
  if (!scoped.length) return 0
  return Math.round(scoped.reduce((sum, session) => sum + session.score, 0) / scoped.length)
}
