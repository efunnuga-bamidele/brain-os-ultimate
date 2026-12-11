import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../utils/cn'

export function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      className={cn('rounded-xl border border-black/10 bg-white/75 p-5 shadow-xl shadow-black/5 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.06]', className)}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.section>
  )
}

export function StatCard({ label, value, sub, icon: Icon, color }: { label: string; value: string | number; sub: string; icon: LucideIcon; color: string }) {
  return (
    <Panel className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">{label}</p>
          <p className="mt-2 text-3xl font-black">{value}</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{sub}</p>
        </div>
        <span className={cn('grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br text-zinc-950', color)}>
          <Icon size={19} />
        </span>
      </div>
    </Panel>
  )
}

export function PrimaryButton({ children, onClick, disabled = false }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-300 px-4 py-2 text-sm font-bold text-zinc-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  )
}

export function GhostButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="inline-flex items-center justify-center gap-2 rounded-lg border border-black/10 bg-white/60 px-4 py-2 text-sm font-semibold transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
      {children}
    </button>
  )
}
