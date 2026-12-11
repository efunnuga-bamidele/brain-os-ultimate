import { motion } from 'framer-motion'
import { Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useBrainOS } from '../../contexts/BrainOSContext'
import { GhostButton, Panel, PrimaryButton, StatCard } from '../ui'

export function WorkingMemoryModule() {
  const { addSession } = useBrainOS()
  const [level, setLevel] = useState(4)
  const [sequence, setSequence] = useState<number[]>([])
  const [input, setInput] = useState('')
  const [show, setShow] = useState(false)

  const start = () => {
    const next = Array.from({ length: level }, () => Math.floor(Math.random() * 10))
    setSequence(next)
    setInput('')
    setShow(true)
    window.setTimeout(() => setShow(false), 1200 + level * 230)
  }

  const submit = () => {
    const correct = input.replace(/\s/g, '') === sequence.join('')
    addSession({ domain: 'memory', score: correct ? Math.min(100, level * 14) : 42, accuracy: correct ? 100 : 0, durationSeconds: 120, detail: `Digit span ${level}` })
    setLevel((value) => Math.max(3, Math.min(10, value + (correct ? 1 : -1))))
  }

  return (
    <TrainerFrame title="Working Memory" subtitle="Digit span with adaptive difficulty. Forward, backward, word, image, spatial, pattern, and sequence modes fit this surface.">
      <div className="rounded-xl bg-black/5 p-8 text-center dark:bg-white/5">
        <p className="text-sm text-zinc-500">Level {level}</p>
        <p className="mt-4 font-mono text-5xl font-black tracking-[0.3em]">{show ? sequence.join(' ') : '• • •'}</p>
      </div>
      <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Recall sequence" className="mt-4 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
      <div className="mt-4 flex gap-3"><PrimaryButton onClick={start}><Play size={16} />Start</PrimaryButton><GhostButton onClick={submit}>Submit recall</GhostButton></div>
    </TrainerFrame>
  )
}

export function DualNBackModule() {
  const { addSession } = useBrainOS()
  const [n, setN] = useState(2)
  const [step, setStep] = useState(0)
  const [matches, setMatches] = useState(0)
  const positions = useMemo(() => Array.from({ length: 20 }, () => Math.floor(Math.random() * 9)), [n])
  const letters = useMemo(() => Array.from({ length: 20 }, () => 'BCDFGHJKLMNPQRSTVWXYZ'[Math.floor(Math.random() * 21)]), [n])
  const positionMatch = step >= n && positions[step] === positions[step - n]
  const letterMatch = step >= n && letters[step] === letters[step - n]

  const respond = (hit: boolean) => {
    const correct = hit === (positionMatch || letterMatch)
    if (correct) setMatches((value) => value + 1)
    if (step >= 19) {
      const accuracy = Math.round(((matches + (correct ? 1 : 0)) / 20) * 100)
      addSession({ domain: 'dual-n-back', score: accuracy, accuracy, durationSeconds: 300, detail: `${n}-back grid/audio` })
      setN((value) => Math.max(1, Math.min(5, value + (accuracy > 75 ? 1 : -1))))
      setStep(0)
      setMatches(0)
    } else setStep((value) => value + 1)
  }

  return (
    <TrainerFrame title="Dual N-Back" subtitle="Visual grid plus audio-letter matching. The level adapts after each 20-trial block.">
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 9 }, (_, cell) => <div key={cell} className={`aspect-square rounded-xl border border-black/10 dark:border-white/10 ${positions[step] === cell ? 'bg-cyan-300 shadow-lg shadow-cyan-400/30' : 'bg-black/5 dark:bg-white/5'}`} />)}
      </div>
      <div className="mt-4 rounded-xl bg-black/5 p-5 text-center font-mono text-5xl font-black dark:bg-white/5">{letters[step]}</div>
      <div className="mt-4 flex flex-wrap gap-3"><PrimaryButton onClick={() => respond(true)}>Match</PrimaryButton><GhostButton onClick={() => respond(false)}>No match</GhostButton><span className="self-center text-sm text-zinc-500">N={n} · trial {step + 1}/20</span></div>
    </TrainerFrame>
  )
}

export function ReactionModule() {
  const { addSession } = useBrainOS()
  const [phase, setPhase] = useState<'idle' | 'wait' | 'go' | 'done'>('idle')
  const [ms, setMs] = useState(0)
  const startRef = useRef(0)

  const start = () => {
    setPhase('wait')
    window.setTimeout(() => {
      startRef.current = performance.now()
      setPhase('go')
    }, 900 + Math.random() * 2200)
  }
  const hit = () => {
    if (phase !== 'go') return
    const reaction = Math.round(performance.now() - startRef.current)
    setMs(reaction)
    setPhase('done')
    addSession({ domain: 'reaction', score: Math.max(0, Math.min(100, 120 - reaction / 4)), accuracy: 100, durationSeconds: 60, detail: `${reaction}ms reaction` })
  }

  return (
    <TrainerFrame title="Processing Speed" subtitle="Reaction timer with millisecond tracking. Extendable to color, shape, audio, categorization, and symbol matching drills.">
      <button onClick={phase === 'idle' || phase === 'done' ? start : hit} className={`grid h-72 w-full place-items-center rounded-xl text-center text-3xl font-black transition ${phase === 'go' ? 'bg-emerald-300 text-zinc-950' : 'bg-black/5 dark:bg-white/5'}`}>
        {phase === 'idle' && 'Start'}
        {phase === 'wait' && 'Wait...'}
        {phase === 'go' && 'Tap now'}
        {phase === 'done' && `${ms} ms`}
      </button>
    </TrainerFrame>
  )
}

export function ReadingModule() {
  const { addSession } = useBrainOS()
  const [text, setText] = useState('Paste an article here. BRAINOS will estimate reading speed, difficult vocabulary, comprehension prompts, and reading level.')
  const words = text.trim().split(/\s+/).filter(Boolean)
  const difficult = words.filter((word) => word.length > 9)
  const wpm = Math.round(words.length / Math.max(1, Math.ceil(words.length / 210)))
  return (
    <TrainerFrame title="Reading Intelligence" subtitle="Paste text to estimate WPM, difficult vocabulary, unknown words, and generated quiz prompts.">
      <textarea value={text} onChange={(event) => setText(event.target.value)} className="min-h-56 w-full rounded-xl border border-black/10 bg-white/70 p-4 outline-none dark:border-white/10 dark:bg-white/5" />
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <MiniStat label="Words" value={words.length} />
        <MiniStat label="Estimated WPM" value={wpm} />
        <MiniStat label="Difficult Words" value={difficult.length} />
      </div>
      <div className="mt-4 rounded-xl bg-black/5 p-4 text-sm dark:bg-white/5">Quiz prompt: What is the central claim, and which two details support it?</div>
      <PrimaryButton onClick={() => addSession({ domain: 'reading', score: Math.min(100, 45 + wpm / 5), accuracy: 78, durationSeconds: Math.max(60, words.length), detail: `${wpm} WPM reading` })}>Save reading session</PrimaryButton>
    </TrainerFrame>
  )
}

export function MathModule() {
  const { addSession } = useBrainOS()
  const [problem, setProblem] = useState(() => generateProblem())
  const [answer, setAnswer] = useState('')
  const correct = Number(answer) === problem.answer
  const submit = () => {
    addSession({ domain: 'math', score: correct ? 92 : 48, accuracy: correct ? 100 : 0, durationSeconds: 45, detail: problem.label })
    setProblem(generateProblem())
    setAnswer('')
  }
  return (
    <TrainerFrame title="Mental Arithmetic" subtitle="Addition, subtraction, multiplication, division, fractions, percentages, powers, roots, and time attacks can share this engine.">
      <div className="rounded-xl bg-black/5 p-10 text-center font-mono text-5xl font-black dark:bg-white/5">{problem.label}</div>
      <input value={answer} onChange={(event) => setAnswer(event.target.value)} type="number" placeholder="Answer" className="mt-4 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
      <div className="mt-4 flex gap-3"><PrimaryButton onClick={submit}>Check</PrimaryButton>{answer && <span className={`self-center text-sm font-semibold ${correct ? 'text-emerald-500' : 'text-rose-500'}`}>{correct ? 'Correct' : 'Not yet'}</span>}</div>
    </TrainerFrame>
  )
}

export function AttentionModule() {
  const { addSession } = useBrainOS()
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(1500)
  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [running])
  const finish = () => {
    setRunning(false)
    addSession({ domain: 'attention', score: 84, accuracy: 88, durationSeconds: 1500 - seconds, detail: 'Focus timer' })
  }
  return (
    <TrainerFrame title="Attention Training" subtitle="Focus timer plus scaffolds for CPT, go/no-go, Stroop, visual attention, and selective attention.">
      <div className="grid place-items-center rounded-xl bg-black/5 p-12 dark:bg-white/5">
        <Timer size={38} className="mb-4 text-cyan-400" />
        <p className="font-mono text-6xl font-black">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <PrimaryButton onClick={() => setRunning((value) => !value)}>{running ? <Pause size={16} /> : <Play size={16} />}{running ? 'Pause' : 'Start focus'}</PrimaryButton>
        <GhostButton onClick={finish}>Save session</GhostButton>
        <GhostButton onClick={() => setSeconds(1500)}><RotateCcw size={16} />Reset</GhostButton>
      </div>
    </TrainerFrame>
  )
}

export function LogicModule() {
  const { addSession } = useBrainOS()
  const puzzle = [3, 6, 12, 24]
  const [answer, setAnswer] = useState('')
  const correct = Number(answer) === 48
  return (
    <TrainerFrame title="Logic Lab" subtitle="Sequences, analogies, matrix reasoning, deduction, ranking puzzles, and difficulty levels.">
      <div className="rounded-xl bg-black/5 p-8 text-center dark:bg-white/5">
        <p className="text-sm text-zinc-500">Complete the sequence</p>
        <p className="mt-4 font-mono text-5xl font-black">{puzzle.join(', ')}, ?</p>
      </div>
      <input value={answer} onChange={(event) => setAnswer(event.target.value)} type="number" className="mt-4 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
      <PrimaryButton onClick={() => addSession({ domain: 'logic', score: correct ? 96 : 44, accuracy: correct ? 100 : 0, durationSeconds: 90, detail: 'Sequence puzzle' })}>Submit</PrimaryButton>
    </TrainerFrame>
  )
}

export function AICoachModule() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <StatCard label="Daily Workout" value="30m" sub="adaptive mixed session" icon={Play} color="from-cyan-300 to-emerald-300" />
      <StatCard label="Fatigue Risk" value="Low" sub="reaction and error trend" icon={Timer} color="from-amber-300 to-rose-300" />
      <StatCard label="Projection" value="+18%" sub="learning efficiency estimate" icon={RotateCcw} color="from-violet-300 to-sky-300" />
      <Panel className="lg:col-span-3">
        <h2 className="text-2xl font-bold">AI Coach Roadmap</h2>
        <p className="mt-3 max-w-3xl text-zinc-600 dark:text-zinc-300">This layer is designed for OpenAI, Gemini, Claude, Firebase, Supabase, Google Fit, Apple Health, and wearable integrations. Today it analyzes local scores and generates a deterministic workout; later it can call cloud services through a dedicated provider adapter.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {['Weak-area detection', 'Personal daily workouts', 'Progress prediction', 'PTE readiness'].map((item) => <div key={item} className="rounded-xl bg-black/5 p-4 text-sm font-semibold dark:bg-white/5">{item}</div>)}
        </div>
      </Panel>
    </div>
  )
}

function TrainerFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <Panel>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-500">BRAINOS Trainer</p>
        <h2 className="mt-1 text-3xl font-black">{title}</h2>
        <p className="mt-2 max-w-3xl text-zinc-600 dark:text-zinc-300">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </motion.div>
    </Panel>
  )
}

function MiniStat({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-xl bg-black/5 p-4 dark:bg-white/5"><p className="text-xs uppercase tracking-[0.14em] text-zinc-500">{label}</p><p className="mt-1 text-2xl font-black">{value}</p></div>
}

function generateProblem() {
  const a = Math.floor(Math.random() * 35) + 6
  const b = Math.floor(Math.random() * 12) + 3
  const op = ['+', '-', '×'][Math.floor(Math.random() * 3)]
  if (op === '+') return { label: `${a} + ${b}`, answer: a + b }
  if (op === '-') return { label: `${a} - ${b}`, answer: a - b }
  return { label: `${a} × ${b}`, answer: a * b }
}
