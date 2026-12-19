import { useMemo, useState } from 'react'
import { shuffle } from '../../util.js'
import GameEnd from './GameEnd.jsx'

// Tap a concept, then tap its definition (either order works).
// Score = pairs − mistakes (never below 0).
export default function Matching({ items, onFinish, best, onRestart }) {
  const terms = useMemo(() => shuffle(items.map((p, k) => ({ ...p, k }))), [items])
  const defs = useMemo(() => shuffle(items.map((p, k) => ({ ...p, k }))), [items])
  const [selTerm, setSelTerm] = useState(null)
  const [selDef, setSelDef] = useState(null)
  const [matched, setMatched] = useState([])
  const [mistakes, setMistakes] = useState(0)
  const [shake, setShake] = useState(null)
  const [done, setDone] = useState(false)

  function attempt(t, d) {
    if (t === d) {
      const m = [...matched, t]
      setMatched(m)
      setSelTerm(null)
      setSelDef(null)
      if (m.length === items.length) {
        const score = Math.max(0, items.length - mistakes)
        setTimeout(() => {
          setDone(true)
          onFinish(score, items.length)
        }, 500)
      }
    } else {
      setMistakes((x) => x + 1)
      setShake({ t, d })
      setTimeout(() => {
        setShake(null)
        setSelTerm(null)
        setSelDef(null)
      }, 550)
    }
  }

  function pickTerm(k) {
    if (matched.includes(k) || shake) return
    if (selDef !== null) {
      setSelTerm(k)
      attempt(k, selDef)
    } else setSelTerm(selTerm === k ? null : k)
  }
  function pickDef(k) {
    if (matched.includes(k) || shake) return
    if (selTerm !== null) {
      setSelDef(k)
      attempt(selTerm, k)
    } else setSelDef(selDef === k ? null : k)
  }

  if (done) {
    const score = Math.max(0, items.length - mistakes)
    return (
      <GameEnd
        score={score}
        max={items.length}
        best={best}
        onRestart={onRestart}
        extra={<p className="muted small">{mistakes} wrong {mistakes === 1 ? 'match' : 'matches'} along the way.</p>}
      >
        {items.map((p, k) => (
          <div key={k} className="review-row ok">
            <span className="mark term-mark" aria-hidden="true">✓</span>
            <div>
              <p className="review-q mono">{p.term}</p>
              <p className="muted small">{p.def}</p>
            </div>
          </div>
        ))}
      </GameEnd>
    )
  }

  const state = (k, sel, side) => {
    if (matched.includes(k)) return ' matched'
    if (shake && shake[side] === k) return ' shake'
    if (sel === k) return ' selected'
    return ''
  }

  return (
    <div className="matching">
      <div className="game-meta">
        <span>{matched.length} of {items.length} matched</span>
        <span>Mistakes {mistakes}</span>
      </div>
      <p className="hint">Tap a concept, then the definition it belongs to.</p>
      <div className="match-grid">
        <div className="match-col terms" role="group" aria-label="Concepts">
          {terms.map((t) => (
            <button key={t.k} id={`term-${t.k}`} className={'chip-btn' + state(t.k, selTerm, 't')} onClick={() => pickTerm(t.k)} disabled={matched.includes(t.k)}>
              {t.term}
            </button>
          ))}
        </div>
        <div className="match-col defs" role="group" aria-label="Definitions">
          {defs.map((d) => (
            <button key={d.k} id={`def-${d.k}`} className={'def-btn' + state(d.k, selDef, 'd')} onClick={() => pickDef(d.k)} disabled={matched.includes(d.k)}>
              {matched.includes(d.k) && <span className="def-tag mono">{d.term}</span>}
              {d.def}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
