import { useState } from 'react'
import GameEnd from './GameEnd.jsx'

// One decision per scenario. Your first choice is locked in and scored.
export default function Scenarios({ items, onFinish, best, onRestart }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [results, setResults] = useState([])
  const [done, setDone] = useState(false)

  const sc = items[i]
  const score = results.filter((r) => r.ok).length

  function choose(k) {
    if (picked !== null) return
    setPicked(k)
    setResults((r) => [...r, { pick: k, ok: sc.options[k].correct }])
  }
  function next() {
    if (i + 1 < items.length) {
      setI(i + 1)
      setPicked(null)
    } else {
      setDone(true)
      onFinish(score, items.length)
    }
  }

  if (done) {
    return (
      <GameEnd score={score} max={items.length} best={best} onRestart={onRestart}>
        {items.map((s, k) => {
          const r = results[k]
          const right = s.options.find((o) => o.correct)
          return (
            <div key={k} className={`review-row ${r.ok ? 'ok' : 'no'}`}>
              <span className="mark" aria-hidden="true">{r.ok ? '✓' : '✕'}</span>
              <div>
                <p className="review-q">{s.title}</p>
                <p className="review-a"><strong>Best move:</strong> {right.text}</p>
                <p className="muted small">{right.feedback}</p>
              </div>
            </div>
          )
        })}
      </GameEnd>
    )
  }

  const chosen = picked !== null ? sc.options[picked] : null
  return (
    <div className="scenario">
      <div className="game-meta">
        <span>Scenario {i + 1} of {items.length}</span>
        <span>Score {score}</span>
      </div>
      <div className="situation">
        <p className="eyebrow">{sc.title}</p>
        <p className="situation-text">{sc.situation}</p>
        <p className="muted small">What do you do?</p>
      </div>
      <div className="options">
        {sc.options.map((o, k) => {
          let cls = 'option'
          if (picked !== null) {
            if (o.correct) cls += ' correct'
            else if (k === picked) cls += ' wrong'
            else cls += ' faded'
          }
          return (
            <button key={k} className={cls} onClick={() => choose(k)} disabled={picked !== null} id={`sc-opt-${k}`}>
              <span className="letter">{String.fromCharCode(65 + k)}</span>
              <span>
                {o.text}
                {picked !== null && (k === picked || o.correct) && <span className="opt-feedback">{o.feedback}</span>}
              </span>
            </button>
          )
        })}
      </div>
      {chosen && (
        <div className={`feedback ${chosen.correct ? 'ok' : 'no'}`} role="status">
          <p className="feedback-title">{chosen.correct ? 'Good call.' : 'Not the best move.'}</p>
          <button className="btn btn-primary" onClick={next} id="sc-next" autoFocus>
            {i + 1 < items.length ? 'Next scenario' : 'See results'}
          </button>
        </div>
      )}
    </div>
  )
}
