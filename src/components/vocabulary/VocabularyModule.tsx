import { AnimatePresence, motion } from 'framer-motion'
import { Check, Mic, Search, Star, Volume2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { vocabularySeed } from '../../data/vocabulary'
import { useBrainOS } from '../../contexts/BrainOSContext'
import { cn } from '../../utils/cn'
import { GhostButton, Panel, PrimaryButton } from '../ui'

export function VocabularyModule() {
  const { vocabulary, setVocabulary, addSession } = useBrainOS()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [mode, setMode] = useState<'learn' | 'typing' | 'collections'>('learn')

  const words = useMemo(
    () => vocabularySeed.filter((word) => `${word.word} ${word.definition} ${word.category}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  )
  const current = words[index % Math.max(words.length, 1)] ?? vocabularySeed[0]
  const leitner = vocabulary.leitner[current.word] ?? 1

  const speak = () => {
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(current.word))
  }

  const mark = (known: boolean) => {
    setVocabulary((state) => {
      const knownSet = new Set(state.known)
      const unknownSet = new Set(state.unknown)
      if (known) {
        knownSet.add(current.word)
        unknownSet.delete(current.word)
      } else {
        unknownSet.add(current.word)
        knownSet.delete(current.word)
      }
      return {
        ...state,
        known: [...knownSet],
        unknown: [...unknownSet],
        leitner: { ...state.leitner, [current.word]: Math.max(1, Math.min(5, (state.leitner[current.word] ?? 1) + (known ? 1 : -1))) },
        reviews: { ...state.reviews, [current.word]: new Date().toISOString() },
      }
    })
    addSession({ domain: 'vocabulary', score: known ? 86 : 52, accuracy: known ? 100 : 35, durationSeconds: 90, detail: `${current.word} review` })
    setIndex((value) => value + 1)
    setAnswer('')
  }

  const favorite = () => {
    setVocabulary((state) => {
      const favorites = new Set(state.favorites)
      if (favorites.has(current.word)) favorites.delete(current.word)
      else favorites.add(current.word)
      return { ...state, favorites: [...favorites] }
    })
  }

  const typingCorrect = answer.trim().toLowerCase() === current.word.toLowerCase()

  return (
    <div className="space-y-6">
      <Panel className="overflow-hidden p-0">
        <div className="grid lg:grid-cols-[0.72fr_0.28fr]">
          <div className="p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {(['learn', 'typing', 'collections'] as const).map((item) => (
                <button key={item} onClick={() => setMode(item)} className={cn('rounded-lg px-3 py-2 text-sm font-semibold capitalize transition', mode === item ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950' : 'bg-black/5 dark:bg-white/5')}>
                  {item}
                </button>
              ))}
            </div>

            <div className="mb-5 flex items-center gap-2 rounded-xl border border-black/10 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/5">
              <Search size={17} className="text-zinc-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Smart search by word, meaning, category" className="w-full bg-transparent text-sm outline-none" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={`${current.word}-${mode}`} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.2 }}>
                {mode === 'learn' && (
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-500">{current.category} · {current.frequency}</p>
                        <h2 className="mt-2 text-4xl font-black tracking-tight sm:text-6xl">{current.word}</h2>
                        <p className="mt-2 text-zinc-500 dark:text-zinc-400">{current.pos} · difficulty {current.difficulty}/100 · Leitner box {leitner}</p>
                      </div>
                      <div className="flex gap-2">
                        <GhostButton onClick={speak}><Volume2 size={16} />Listen</GhostButton>
                        <GhostButton onClick={favorite}><Star size={16} className={vocabulary.favorites.includes(current.word) ? 'fill-amber-300 text-amber-300' : ''} /></GhostButton>
                      </div>
                    </div>
                    <p className="mt-7 text-xl leading-relaxed">{current.definition}</p>
                    <p className="mt-4 rounded-xl bg-black/5 p-4 text-zinc-600 dark:bg-white/5 dark:text-zinc-300">{current.example}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <Info label="Root" value={current.root} />
                      <Info label="Prefix" value={current.prefix} />
                      <Info label="Suffix" value={current.suffix} />
                      <Info label="Etymology" value={current.etymology} />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <PrimaryButton onClick={() => mark(true)}><Check size={16} />Known</PrimaryButton>
                      <GhostButton onClick={() => mark(false)}><X size={16} />Needs review</GhostButton>
                      <GhostButton onClick={() => setIndex((value) => value + 1)}>Next card</GhostButton>
                    </div>
                  </div>
                )}

                {mode === 'typing' && (
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-500">Typing Mode</p>
                    <h2 className="mt-2 text-2xl font-bold">Type the word matching this definition</h2>
                    <p className="mt-5 rounded-xl bg-black/5 p-5 text-lg dark:bg-white/5">{current.definition}</p>
                    <input value={answer} onChange={(event) => setAnswer(event.target.value)} className="mt-5 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-lg outline-none focus:border-cyan-300 dark:border-white/10 dark:bg-white/5" placeholder="Enter the vocabulary word" />
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <PrimaryButton onClick={() => mark(typingCorrect)}>Check answer</PrimaryButton>
                      {answer && <span className={cn('text-sm font-semibold', typingCorrect ? 'text-emerald-500' : 'text-rose-500')}>{typingCorrect ? 'Correct' : 'Keep going'}</span>}
                    </div>
                  </div>
                )}

                {mode === 'collections' && (
                  <div className="grid gap-4 md:grid-cols-3">
                    <Collection title="Known Words" words={vocabulary.known} tone="emerald" />
                    <Collection title="Unknown Words" words={vocabulary.unknown} tone="rose" />
                    <Collection title="Favorites" words={vocabulary.favorites} tone="amber" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <aside className="border-t border-black/10 bg-zinc-950 p-5 text-white dark:border-white/10 lg:border-l lg:border-t-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Memory Strength</p>
            <div className="mt-4 h-3 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-cyan-300" style={{ width: `${leitner * 20}%` }} />
            </div>
            <div className="mt-6 space-y-3 text-sm text-zinc-300">
              <p><strong className="text-white">Synonyms:</strong> {current.synonyms.join(', ')}</p>
              <p><strong className="text-white">Antonyms:</strong> {current.antonyms.join(', ')}</p>
              <p><strong className="text-white">Speech:</strong> browser synthesis enabled. Recognition can be connected as a future browser permission flow.</p>
            </div>
            <div className="mt-6 rounded-xl bg-white/10 p-4">
              <Mic className="mb-2 text-cyan-300" />
              <p className="text-sm">Speaking mode scaffold is ready for Web Speech recognition where supported.</p>
            </div>
          </aside>
        </div>
      </Panel>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white/50 p-3 dark:border-white/10 dark:bg-white/5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  )
}

function Collection({ title, words, tone }: { title: string; words: string[]; tone: 'emerald' | 'rose' | 'amber' }) {
  const colors = { emerald: 'text-emerald-400', rose: 'text-rose-400', amber: 'text-amber-300' }
  return (
    <div className="rounded-xl bg-black/5 p-4 dark:bg-white/5">
      <h3 className={cn('font-semibold', colors[tone])}>{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {words.length ? words.map((word) => <span key={word} className="rounded-lg bg-white px-2 py-1 text-xs dark:bg-zinc-950">{word}</span>) : <span className="text-sm text-zinc-500">No words yet</span>}
      </div>
    </div>
  )
}
