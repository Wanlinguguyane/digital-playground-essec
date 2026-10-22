import { useState } from 'react'
import GameEnd from './GameEnd.jsx'

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export default function Quiz({ items, onFinish, best, onRestart }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [answers, setAnswers] = useState([])
  const [done, setDone] = useState(false)

  const item = items[i]
  const score = answers.filter((a, k) => a === items[k].answer).length

  function choose(k) {
    if (picked !== null) return
    setPicked(k)
    setAnswers((a) => [...a, k])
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
        {items.map((it, k) => {
          const ok = answers[k] === it.answer
          return (
            <div key={k} className={`review-row ${ok ? 'ok' : 'no'}`}>
              <span className="mark" aria-hidden="true">{ok ? '✓' : '✕'}</span>
              <div>
                <p className="review-q">{it.q}</p>
                {!ok && <p className="review-a">Your answer: {it.options[answers[k]]}</p>}
                <p className="review-a"><strong>Correct:</strong> {it.options[it.answer]}</p>
                <p className="muted small">{it.explain}</p>
              </div>
            </div>
          )
        })}
      </GameEnd>
    )
  }

  const isRight = picked === item.answer
  return (
    <div className="quiz">
      <div className="game-meta">
        <span>Question {i + 1} of {items.length}</span>
        <span>Score {score}</span>
      </div>
      <div className="steps" aria-hidden="true">
        {items.map((_, k) => (
          <span
            key={k}
            className={k < answers.length ? (answers[k] === items[k].answer ? 'ok' : 'no') : k === i ? 'cur' : ''}
          />
        ))}
      </div>
      <h3 className="q">{item.q}</h3>
      <div className="options" role="group" aria-label="Answer options">
        {item.options.map((opt, k) => {
          let cls = 'option'
          if (picked !== null) {
            if (k === item.answer) cls += ' correct'
            else if (k === picked) cls += ' wrong'
            else cls += ' faded'
          }
          return (
            <button key={k} className={cls} onClick={() => choose(k)} disabled={picked !== null} id={`quiz-opt-${k}`}>
              <span className="letter">{LETTERS[k]}</span>
              <span>{opt}</span>
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className={`feedback ${isRight ? 'ok' : 'no'}`} role="status">
          <p className="feedback-title">{isRight ? 'Correct!' : 'Not quite.'}</p>
          <p>{item.explain}</p>
          <button className="btn btn-primary" onClick={next} id="quiz-next" autoFocus>
            {i + 1 < items.length ? 'Next question' : 'See results'}
          </button>
        </div>
      )}
    </div>
  )
}
