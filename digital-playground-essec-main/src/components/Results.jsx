import { useState } from 'react'
import { availableGames, GAMES, overallStats, speakerStats, useProgress } from '../progress.jsx'
import { shortHash, timeAgo } from '../util.js'

export default function Results({ speakers, navigate }) {
  const { data, resetAll } = useProgress()
  const [confirm, setConfirm] = useState(false)
  const all = overallStats(speakers, data)
  const pct = all.max ? Math.round((all.best / all.max) * 100) : 0
  const byId = Object.fromEntries(speakers.map((s) => [s.id, s]))
  const gameLabel = Object.fromEntries(GAMES.map((g) => [g.key, g.long]))

  return (
    <div className="page results">
      <header className="results-hero">
        <div>
          <p className="eyebrow">Results &amp; progress</p>
          <h1>Your semester scoreboard</h1>
          <p className="lede">Best scores are kept for every game. Progress is saved in this browser only.</p>
        </div>
        <div className="score-ring big" style={{ '--p': pct }}>
          <span>{pct}<small>%</small></span>
        </div>
      </header>

      <section className="progress-strip">
        <div><p className="eyebrow">Points</p><p className="stat">{all.best}<small>/{all.max}</small></p></div>
        <div><p className="eyebrow">Games played</p><p className="stat">{all.done}<small>/{all.total}</small></p></div>
        <div><p className="eyebrow">Attempts</p><p className="stat">{data.log.length}</p></div>
        <div className="strip-bar"><div className="bar"><span style={{ width: `${pct}%` }} /></div><p className="muted small">{pct}% overall</p></div>
      </section>

      <section className="section">
        <h2 className="section-title">By session</h2>
        <div className="table-wrap">
          <table className="score-table">
            <thead>
              <tr>
                <th>Session</th>
                {GAMES.map((g) => <th key={g.key}>{g.label}</th>)}
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {speakers.map((s) => {
                const ready = s.status === 'ready'
                const st = speakerStats(s, data)
                const sp = data.speakers[s.id] || {}
                const avail = availableGames(s).map((g) => g.key)
                return (
                  <tr key={s.id} className={ready ? '' : 'row-locked'}>
                    <td>
                      <button className="link-btn strong" onClick={() => navigate(s.id)}>{s.session}: {s.name}</button>
                    </td>
                    {GAMES.map((g) => {
                      const rec = sp[g.key]
                      return (
                        <td key={g.key} className="num">
                          {!avail.includes(g.key) ? <span className="muted">–</span> : rec ? (g.optional ? '✓' : `${rec.best}/${rec.max}`) : <span className="muted">not played</span>}
                        </td>
                      )
                    })}
                    <td className="num strong">{ready ? `${st.pct}%` : <span className="muted">locked</span>}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Activity log</h2>
        {data.log.length === 0 ? (
          <div className="empty">
            <p>No games played yet. Your finished games will show up here like commits in a repo.</p>
            <button className="btn btn-primary" onClick={() => navigate(speakers.find((s) => s.status === 'ready')?.id || 'home')}>Play your first game</button>
          </div>
        ) : (
          <ol className="log">
            {data.log.map((l, k) => (
              <li key={k}>
                <span className="log-dot" aria-hidden="true" />
                <span className="mono log-hash">{shortHash(l.at)}</span>
                <span className="log-msg">
                  {gameLabel[l.game]} · {byId[l.speakerId]?.name || l.speakerId}
                </span>
                <span className={`pill ${l.score === l.max ? 'pill-ok' : ''}`}>{l.score}/{l.max}</span>
                <span className="muted small log-time">{timeAgo(l.at)}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="section danger-zone">
        {confirm ? (
          <div className="confirm">
            <span>This clears every score and the activity log in this browser.</span>
            <button className="btn btn-danger btn-sm" id="confirm-reset-all" onClick={() => { resetAll(); setConfirm(false) }}>Yes, reset everything</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirm(false)}>Cancel</button>
          </div>
        ) : (
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirm(true)} id="reset-all">Reset all progress</button>
        )}
      </section>
    </div>
  )
}
