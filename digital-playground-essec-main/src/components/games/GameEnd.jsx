import { verdict } from '../../util.js'

// Shared end screen: score, verdict, optional review list, restart.
export default function GameEnd({ score, max, best, onRestart, children, extra }) {
  const v = verdict(score, max)
  const pct = max ? Math.round((score / max) * 100) : 0
  return (
    <div className="end">
      <div className="end-head">
        <div className="score-ring" style={{ '--p': pct }} aria-label={`Score ${score} out of ${max}`}>
          <span>
            {score}
            <small>/{max}</small>
          </span>
        </div>
        <div className="end-copy">
          <p className="eyebrow">Result</p>
          <h3>{v.title}</h3>
          <p className="muted">{v.note}</p>
          {extra}
          {best != null && <p className="best-line">Best score saved: {best}/{max}</p>}
        </div>
        <button className="btn btn-primary" onClick={onRestart} id="restart-game">
          Play again
        </button>
      </div>
      {children && <div className="review">{children}</div>}
    </div>
  )
}
