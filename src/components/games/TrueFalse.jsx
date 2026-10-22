import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { shuffle } from '../../util.js'
import GameEnd from './GameEnd.jsx'

const SECONDS = 8

// Statements come in random order. Each has an 8-second timer; running out counts as wrong.
// Keyboard: T / ← for True, F / → for False.
export default function TrueFalse({ items, onFinish, best, onRestart }) {
  const deck = useMemo(() => shuffle(items), [items])
  const [phase, setPhase] = useState('intro') // intro | play | done
  const [i, setI] = useState(0)
  const [left, setLeft] = useState(SECONDS)
  const [answers, setAnswers] = useState([]) // { pick: bool|null, ok, time }
  const [flash, setFlash] = useState(null)
  const started = useRef(0)
  const lock = useRef(false)

  const answer = useCallback(
    (pick) => {
      if (flash || lock.current) return
      lock.current = true
      const item = deck[i]
      const ok = pick === item.a
      const time = (Date.now() - started.current) / 1000
      setAnswers((a) => [...a, { pick, ok, time }])
      setFlash({ ok, pick, timeout: pick === null })
    },
    [deck, i, flash],
  )

  // countdown
  useEffect(() => {
    if (phase !== 'play' || flash) return
    started.current = started.current || Date.now()
    const id = setInterval(() => {
      const elapsed = (Date.now() - started.current) / 1000
      const rem = Math.max(0, SECONDS - elapsed)
      setLeft(rem)
      if (rem <= 0) answer(null)
    }, 100)
    return () => clearInterval(id)
  }, [phase, flash, answer])

  // advance after showing feedback
  useEffect(() => {
    if (!flash) return
    const id = setTimeout(() => {
      setFlash(null)
      lock.current = false
      if (i + 1 < deck.length) {
        setI(i + 1)
        setLeft(SECONDS)
        started.current = Date.now()
      } else {
        setPhase('done')
      }
    }, 1500)
    return () => clearTimeout(id)
  }, [flash, i, deck.length])

  const score = answers.filter((a) => a.ok).length

  useEffect(() => {
    if (phase === 'done') onFinish(score, deck.length)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  // keyboard
  useEffect(() => {
    if (phase !== 'play') return
    const onKey = (e) => {
      const k = e.key.toLowerCase()
      if (k === 't' || k === 'arrowleft') answer(true)
      if (k === 'f' || k === 'arrowright') answer(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, answer])

  if (phase === 'intro') {
    return (
      <div className="tf-intro">
        <div className="tf-badge mono">{deck.length} statements · {SECONDS}s each</div>
        <h3>True or false? Answer fast.</h3>
        <p className="muted">
          You have {SECONDS} seconds per statement. Running out of time counts as a miss. On a keyboard, press{' '}
          <kbd>T</kbd> or <kbd>F</kbd>.
        </p>
        <button
          className="btn btn-primary btn-lg"
          id="tf-start"
          onClick={() => {
            started.current = Date.now()
            setPhase('play')
          }}
        >
          Start the timer
        </button>
      </div>
    )
  }

  if (phase === 'done') {
    const answered = answers.filter((a) => a.pick !== null)
    const avg = answered.length ? answered.reduce((s, a) => s + a.time, 0) / answered.length : 0
    return (
      <GameEnd
        score={score}
        max={deck.length}
        best={best}
        onRestart={onRestart}
        extra={<p className="muted small">Average answer time: {avg.toFixed(1)}s</p>}
      >
        {deck.map((it, k) => {
          const a = answers[k]
          return (
            <div key={k} className={`review-row ${a?.ok ? 'ok' : 'no'}`}>
              <span className="mark" aria-hidden="true">{a?.ok ? '✓' : '✕'}</span>
              <div>
                <p className="review-q">{it.s}</p>
                <p className="review-a">
                  <strong>{it.a ? 'True' : 'False'}</strong>
                  {a?.pick === null ? ' · time ran out' : ''}. {it.explain}
                </p>
              </div>
            </div>
          )
        })}
      </GameEnd>
    )
  }

  const item = deck[i]
  const pct = (left / SECONDS) * 100
  return (
    <div className="tf">
      <div className="game-meta">
        <span>{i + 1} / {deck.length}</span>
        <span>Score {score}</span>
      </div>
      <div className={`timer ${left < 3 ? 'low' : ''}`} aria-hidden="true">
        <span style={{ width: `${flash ? 0 : pct}%` }} />
      </div>
      <p className="timer-num mono" aria-live="off">{flash ? '—' : left.toFixed(1) + 's'}</p>
      <div className={`tf-card ${flash ? (flash.ok ? 'ok' : 'no') : ''}`}>
        <p className="tf-statement">{item.s}</p>
        {flash && (
          <p className="tf-explain" role="status">
            <strong>{flash.timeout ? 'Time’s up! ' : flash.ok ? 'Correct! ' : 'Wrong. '}</strong>
            It’s {item.a ? 'true' : 'false'}. {item.explain}
          </p>
        )}
      </div>
      <div className="tf-buttons">
        <button className="btn tf-true" onClick={() => answer(true)} disabled={!!flash} id="tf-true">
          True <kbd>T</kbd>
        </button>
        <button className="btn tf-false" onClick={() => answer(false)} disabled={!!flash} id="tf-false">
          False <kbd>F</kbd>
        </button>
      </div>
    </div>
  )
}
