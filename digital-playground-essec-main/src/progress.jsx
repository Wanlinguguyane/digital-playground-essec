import { createContext, useCallback, useContext, useEffect, useState } from 'react'

// All progress lives in the browser's localStorage under this key.
// No login, no backend. Change the version suffix if you ever change the data shape.
const KEY = 'digital-playground-progress-v1'
const empty = { speakers: {}, log: [] }

function load() {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return empty
    const data = JSON.parse(raw)
    return { speakers: data.speakers || {}, log: data.log || [] }
  } catch {
    return empty
  }
}

function save(data) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    /* storage blocked (private mode etc.) — the app still works for this visit */
  }
}

const Ctx = createContext(null)

export function ProgressProvider({ children }) {
  const [data, setData] = useState(load)

  useEffect(() => save(data), [data])

  // Record a finished game. Keeps the best score and appends to the activity log.
  const record = useCallback((speakerId, game, score, max) => {
    setData((prev) => {
      const sp = prev.speakers[speakerId] || {}
      const g = sp[game] || { best: 0, max, attempts: 0 }
      const next = {
        best: Math.max(g.best, score),
        max,
        attempts: g.attempts + 1,
        last: score,
        at: Date.now(),
      }
      const entry = { speakerId, game, score, max, at: Date.now() }
      return {
        speakers: { ...prev.speakers, [speakerId]: { ...sp, [game]: next } },
        log: [entry, ...prev.log].slice(0, 40),
      }
    })
  }, [])

  const resetSpeaker = useCallback((speakerId) => {
    setData((prev) => {
      const speakers = { ...prev.speakers }
      delete speakers[speakerId]
      return { speakers, log: prev.log.filter((l) => l.speakerId !== speakerId) }
    })
  }, [])

  const resetAll = useCallback(() => setData(empty), [])

  return <Ctx.Provider value={{ data, record, resetSpeaker, resetAll }}>{children}</Ctx.Provider>
}

export const useProgress = () => useContext(Ctx)

/* ---------- helpers shared by pages ---------- */

// Scored games, in display order. Flashcards are optional practice and not scored.
export const GAMES = [
  { key: 'quiz', label: 'Quiz', long: 'Multiple-choice quiz', blurb: 'Five questions with instant feedback and explanations.' },
  { key: 'matching', label: 'Match', long: 'Matching game', blurb: 'Connect each concept to its definition.' },
  { key: 'trueFalse', label: 'True / False', long: 'True / false speed challenge', blurb: 'Eight seconds per statement. Go with your gut.' },
  { key: 'scenarios', label: 'Scenarios', long: 'Scenario decisions', blurb: 'Pick the best move in real project situations.' },
  { key: 'flashcards', label: 'Flashcards', long: 'Flashcards', blurb: 'Optional review deck. Flip, then rate yourself.', optional: true },
]

export function availableGames(speaker) {
  return GAMES.filter((g) => (speaker[g.key] || []).length > 0)
}

export function speakerStats(speaker, data) {
  const sp = data.speakers[speaker.id] || {}
  const scored = availableGames(speaker).filter((g) => !g.optional)
  let best = 0
  let max = 0
  let done = 0
  scored.forEach((g) => {
    const rec = sp[g.key]
    max += rec?.max ?? speaker[g.key].length
    if (rec) {
      best += rec.best
      done += 1
    }
  })
  return { best, max, done, total: scored.length, pct: max ? Math.round((best / max) * 100) : 0 }
}

export function overallStats(speakers, data) {
  const ready = speakers.filter((s) => s.status === 'ready')
  return ready.reduce(
    (acc, s) => {
      const st = speakerStats(s, data)
      acc.best += st.best
      acc.max += st.max
      acc.done += st.done
      acc.total += st.total
      return acc
    },
    { best: 0, max: 0, done: 0, total: 0, sessions: ready.length },
  )
}
