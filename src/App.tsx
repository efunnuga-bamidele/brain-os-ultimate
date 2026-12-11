import { Suspense, lazy, useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import { BrainOSProvider, useBrainOS } from './contexts/BrainOSContext'
import { AppShell } from './components/layout/AppShell'
import { Panel } from './components/ui'
import type { TrainingDomain } from './types'

const BrainDashboard = lazy(() => import('./components/dashboard/BrainDashboard').then((module) => ({ default: module.BrainDashboard })))
const VocabularyModule = lazy(() => import('./components/vocabulary/VocabularyModule').then((module) => ({ default: module.VocabularyModule })))
const WorkingMemoryModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.WorkingMemoryModule })))
const DualNBackModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.DualNBackModule })))
const ReactionModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.ReactionModule })))
const ReadingModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.ReadingModule })))
const MathModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.MathModule })))
const AttentionModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.AttentionModule })))
const LogicModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.LogicModule })))
const AICoachModule = lazy(() => import('./components/games/TrainingModules').then((module) => ({ default: module.AICoachModule })))
const ClassicVocabTrainer = lazy(() => import('./components/vocabulary/ClassicVocabTrainer.jsx'))

const lazyModules: Partial<Record<TrainingDomain, ComponentType>> = {
  memory: WorkingMemoryModule,
  'dual-n-back': DualNBackModule,
  reaction: ReactionModule,
  reading: ReadingModule,
  math: MathModule,
  attention: AttentionModule,
  logic: LogicModule,
  brain: AICoachModule,
}

function BrainOSApp() {
  const [active, setActive] = useState<TrainingDomain>('dashboard')
  const { theme } = useBrainOS()
  const ActiveModule = lazyModules[active]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <AppShell active={active} setActive={setActive}>
      <Suspense fallback={<div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-sm text-zinc-500">Loading BRAINOS module...</div>}>
        {active === 'dashboard' && <BrainDashboard onOpenModule={(id) => setActive(id as TrainingDomain)} />}
        {active === 'vocabulary' && <VocabularyModule />}
        {ActiveModule && <ActiveModule />}
        {active === 'classic' && (
          <Panel className="p-0">
            <ClassicVocabTrainer />
          </Panel>
        )}
      </Suspense>
    </AppShell>
  )
}

export default function App() {
  return (
    <BrainOSProvider>
      <BrainOSApp />
    </BrainOSProvider>
  )
}
