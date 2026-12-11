import { Activity, Award, Brain, Clock, Flame, Target, TrendingUp, Zap } from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { modules } from '../../data/modules'
import { useBrainOS } from '../../contexts/BrainOSContext'
import { domainAverage } from '../../utils/brainScore'
import { Panel, StatCard } from '../ui'

export function BrainDashboard({ onOpenModule }: { onOpenModule: (id: string) => void }) {
  const { sessions, brainScore, vocabulary } = useBrainOS()
  const recent = sessions.slice(-10).map((session, index) => ({
    name: `S${index + 1}`,
    score: session.score,
    accuracy: session.accuracy ?? session.score,
  }))
  const totalMinutes = Math.round(sessions.reduce((sum, session) => sum + session.durationSeconds, 0) / 60)
  const weekly = sessions.slice(-7).reduce((sum, session) => sum + session.score, 0)
  const fatigueRisk = sessions.slice(-4).length >= 4 && sessions.slice(-4).every((session) => session.score < 62)

  // Generate dynamic workout recommendations based on session data
  const workoutRecommendations = (() => {
    if (sessions.length === 0) return ['No sessions yet - start training!']

    const domainScores = modules
      .filter((m) => m.id !== 'dashboard' && m.id !== 'classic')
      .map((module) => ({
        id: module.id,
        label: module.label,
        score: domainAverage(sessions, module.id),
      }))
      .filter((d) => d.score > 0)
      .sort((a, b) => a.score - b.score)

    const recommendations: string[] = []
    const weakDomains = domainScores.slice(0, 3)

    if (weakDomains.length > 0) {
      weakDomains.forEach((domain) => {
        const minutes = Math.max(5, Math.round(10 - domain.score / 10))
        recommendations.push(`${domain.label}: ${minutes} min`)
      })
    }

    while (recommendations.length < 4 && domainScores.length > recommendations.length) {
      const remaining = domainScores[recommendations.length]
      if (remaining) {
        recommendations.push(`${remaining.label}: 8 min`)
      } else {
        break
      }
    }

    return recommendations.length > 0 ? recommendations : ['Complete more sessions for personalized recommendations']
  })()

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Neuroplasticity" value={brainScore} sub="0-1000 training estimate" icon={Brain} color="from-cyan-300 to-emerald-300" />
        <StatCard label="Weekly Score" value={weekly || 0} sub="weighted session output" icon={TrendingUp} color="from-amber-300 to-rose-400" />
        <StatCard label="Learning Time" value={`${totalMinutes}m`} sub="local tracked practice" icon={Clock} color="from-violet-300 to-sky-300" />
        <StatCard label="Streak Signal" value={`${Math.min(21, sessions.length)}`} sub="active consistency days" icon={Flame} color="from-orange-300 to-red-400" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-500">Performance Graph</p>
              <h2 className="text-xl font-semibold">Cognitive Load Trend</h2>
            </div>
            <Activity className="text-cyan-400" />
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recent}>
                <defs>
                  <linearGradient id="score" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.12} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, background: '#09090b', border: '1px solid #27272a', color: '#fff' }} />
                <Area type="monotone" dataKey="score" stroke="#22d3ee" fill="url(#score)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-500">AI Coach</p>
          <h2 className="mt-1 text-xl font-semibold">Today’s Workout</h2>
          <div className="mt-5 space-y-3">
            {workoutRecommendations.map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-lg bg-black/5 p-3 dark:bg-white/5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-cyan-300 text-sm font-black text-zinc-950">{index + 1}</span>
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-amber-300/30 bg-amber-300/10 p-3 text-sm text-amber-700 dark:text-amber-200">
            {fatigueRisk ? 'Fatigue pattern detected: scores are trending down. Add a break before intense drills.' : 'Readiness looks stable. Push adaptive difficulty one step in your strongest module.'}
          </div>
        </Panel>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Domain Balance</h2>
            <Target className="text-cyan-400" />
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modules.filter((module) => module.id !== 'dashboard' && module.id !== 'classic').map((module) => ({ module: module.label.split(' ')[0], score: domainAverage(sessions, module.id) }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.12} />
                <XAxis dataKey="module" />
                <YAxis domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, background: '#09090b', border: '1px solid #27272a', color: '#fff' }} />
                <Bar dataKey="score" fill="#67e8f9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel>
          <h2 className="text-xl font-semibold">Training Modules</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {modules.filter((module) => module.id !== 'dashboard').map((module) => {
              const Icon = module.icon
              return (
                <button key={module.id} onClick={() => onOpenModule(module.id)} className="group rounded-xl border border-black/10 bg-white/55 p-4 text-left transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                  <span className={`mb-3 grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br ${module.color} text-zinc-950`}>
                    <Icon size={18} />
                  </span>
                  <span className="block font-semibold">{module.label}</span>
                  <span className="mt-1 line-clamp-2 block text-sm text-zinc-500 dark:text-zinc-400">{module.description}</span>
                </button>
              )
            })}
          </div>
        </Panel>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Known Words" value={vocabulary.known.length} sub="vocabulary mastery" icon={Award} color="from-emerald-300 to-lime-300" />
        <StatCard label="Challenge Words" value={vocabulary.unknown.length} sub="unknown list" icon={Zap} color="from-rose-300 to-orange-300" />
        <StatCard label="Favorites" value={vocabulary.favorites.length} sub="saved collection" icon={Flame} color="from-yellow-200 to-amber-400" />
      </section>
    </div>
  )
}
