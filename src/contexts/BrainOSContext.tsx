import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { calculateBrainScore } from '../utils/brainScore'
import type { SessionRecord, ThemeMode, TrainingDomain, VocabularyProgress } from '../types'

type BrainOSContextValue = {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  sessions: SessionRecord[]
  addSession: (record: Omit<SessionRecord, 'id' | 'createdAt'>) => void
  vocabulary: VocabularyProgress
  setVocabulary: React.Dispatch<React.SetStateAction<VocabularyProgress>>
  brainScore: number
}

const BrainOSContext = createContext<BrainOSContextValue | null>(null)

const defaultVocabulary: VocabularyProgress = {
  known: [],
  unknown: [],
  favorites: [],
  leitner: {},
  reviews: {},
}

const starterSessions: SessionRecord[] = [
  {
    id: 'seed-vocab',
    domain: 'vocabulary',
    score: 74,
    accuracy: 82,
    durationSeconds: 540,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    detail: 'Adaptive review',
  },
  {
    id: 'seed-memory',
    domain: 'memory',
    score: 68,
    accuracy: 76,
    durationSeconds: 420,
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    detail: 'Digit span',
  },
  {
    id: 'seed-reaction',
    domain: 'reaction',
    score: 81,
    accuracy: 90,
    durationSeconds: 180,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    detail: 'Reaction timer',
  },
]

export function BrainOSProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useLocalStorage<ThemeMode>('theme', 'dark')
  const [sessions, setSessions] = useLocalStorage<SessionRecord[]>('sessions', starterSessions)
  const [vocabulary, setVocabulary] = useLocalStorage<VocabularyProgress>('vocabulary', defaultVocabulary)

  const addSession = useCallback(
    (record: Omit<SessionRecord, 'id' | 'createdAt'>) => {
      setSessions((current) => [
        ...current,
        {
          ...record,
          id: crypto.randomUUID(),
          domain: record.domain as TrainingDomain,
          createdAt: new Date().toISOString(),
        },
      ])
    },
    [setSessions],
  )

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      sessions,
      addSession,
      vocabulary,
      setVocabulary,
      brainScore: calculateBrainScore(sessions, vocabulary),
    }),
    [addSession, sessions, setTheme, setVocabulary, theme, vocabulary],
  )

  return <BrainOSContext.Provider value={value}>{children}</BrainOSContext.Provider>
}

export function useBrainOS() {
  const context = useContext(BrainOSContext)
  if (!context) throw new Error('useBrainOS must be used inside BrainOSProvider')
  return context
}
