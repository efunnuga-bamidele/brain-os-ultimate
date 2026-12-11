import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { modules } from '../../data/modules'
import { exportBrainOsData } from '../../services/storage/localStorageService'
import type { TrainingDomain } from '../../types'
import { cn } from '../../utils/cn'
import { useBrainOS } from '../../contexts/BrainOSContext'

type AppShellProps = {
  active: TrainingDomain
  setActive: (active: TrainingDomain) => void
  children: React.ReactNode
}

export function AppShell({ active, setActive, children }: AppShellProps) {
  const { theme, setTheme, brainScore, sessions } = useBrainOS()
  const [open, setOpen] = useState(false)
  const current = useMemo(() => modules.find((module) => module.id === active), [active])

  const exportData = () => {
    const blob = new Blob([JSON.stringify(exportBrainOsData(), null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `brainos-export-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className={cn('min-h-screen text-zinc-950 dark:text-zinc-50', theme === 'dark' && 'dark')}>
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#0ea5e933,transparent_30%),linear-gradient(135deg,#030712,#111827_45%,#0f172a)] dark:block hidden" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(135deg,#f8fafc,#eef2ff_45%,#ecfeff)] dark:hidden" />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-white/70 p-4 shadow-2xl shadow-black/10 backdrop-blur-2xl dark:bg-zinc-950/70 lg:block">
        <Brand brainScore={brainScore} />
        <Navigation active={active} setActive={setActive} />
      </aside>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-zinc-950/70 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.aside
              className="flex h-full w-80 max-w-[86vw] flex-col overflow-y-auto border-r border-white/10 bg-zinc-950 p-4 text-white"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
            >
              <button className="mb-4 ml-auto grid h-10 w-10 place-items-center rounded-lg bg-white/10" onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
              <Brand brainScore={brainScore} />
              <Navigation
                active={active}
                setActive={(item) => {
                  setActive(item)
                  setOpen(false)
                }}
              />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-black/10 bg-white/70 px-4 py-3 backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-950/60 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-black/10 bg-white/70 dark:border-white/10 dark:bg-white/5 lg:hidden" onClick={() => setOpen(true)}>
              <Menu size={18} />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-500">{current?.eyebrow}</p>
              <h1 className="truncate text-xl font-semibold sm:text-2xl">{current?.label}</h1>
            </div>
            <div className="hidden min-w-64 items-center gap-2 rounded-lg border border-black/10 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/5 md:flex">
              <Search size={16} className="text-zinc-400" />
              <span className="text-sm text-zinc-500 dark:text-zinc-400">Search modules, drills, insights</span>
            </div>
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-black/10 bg-white/70 dark:border-white/10 dark:bg-white/5" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-black/10 bg-white/70 dark:border-white/10 dark:bg-white/5" onClick={exportData}>
              <Download size={18} />
            </button>
          </div>
        </header>
        <div className="p-4 sm:p-6 xl:p-8">{children}</div>
        <footer className="px-6 pb-8 text-xs text-zinc-500 dark:text-zinc-500">
          BRAINOS keeps data locally today. Cloud sync, AI providers, wearables, and health integrations can plug into the storage service later. Sessions recorded: {sessions.length}.
        </footer>
      </main>
    </div>
  )
}

function Brand({ brainScore }: { brainScore: number }) {
  return (
    <div className="mb-6 rounded-xl border border-black/10 bg-zinc-950 p-4 text-white shadow-xl shadow-cyan-950/20 dark:border-white/10 dark:bg-white/5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">BRAINOS</p>
          <p className="mt-1 text-sm text-zinc-300">Ultimate Cognitive Performance System</p>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-lg bg-cyan-300 text-sm font-black text-zinc-950">{brainScore}</div>
      </div>
    </div>
  )
}

function Navigation({ active, setActive }: { active: TrainingDomain; setActive: (active: TrainingDomain) => void }) {
  return (
    <nav className="space-y-1">
      {modules.map((module) => {
        const Icon = module.icon
        return (
          <button
            key={module.id}
            onClick={() => setActive(module.id)}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition',
              active === module.id
                ? 'bg-zinc-950 text-white shadow-lg shadow-black/10 dark:bg-white dark:text-zinc-950'
                : 'text-zinc-600 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/10',
            )}
          >
            <span className={cn('grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br text-zinc-950', module.color)}>
              <Icon size={17} />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-medium">{module.label}</span>
              <span className={cn('block truncate text-xs', active === module.id ? 'text-zinc-300 dark:text-zinc-600' : 'text-zinc-400')}>
                {module.metric}
              </span>
            </span>
          </button>
        )
      })}
    </nav>
  )
}
