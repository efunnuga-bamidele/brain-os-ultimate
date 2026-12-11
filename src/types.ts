import type { LucideIcon } from 'lucide-react'

export type ThemeMode = 'dark' | 'light'

export type TrainingDomain =
  | 'dashboard'
  | 'vocabulary'
  | 'memory'
  | 'dual-n-back'
  | 'reaction'
  | 'reading'
  | 'math'
  | 'attention'
  | 'logic'
  | 'brain'
  | 'classic'

export type ModuleDefinition = {
  id: TrainingDomain
  label: string
  eyebrow: string
  description: string
  icon: LucideIcon
  color: string
  metric: string
}

export type SessionRecord = {
  id: string
  domain: TrainingDomain
  score: number
  accuracy?: number
  durationSeconds: number
  createdAt: string
  detail: string
}

export type VocabularyProgress = {
  known: string[]
  unknown: string[]
  favorites: string[]
  leitner: Record<string, number>
  reviews: Record<string, string>
}
