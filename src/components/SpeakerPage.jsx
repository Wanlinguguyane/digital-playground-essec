import { useCallback, useState } from 'react'
import { availableGames, GAMES, speakerStats, useProgress } from '../progress.jsx'
import Quiz from './games/Quiz.jsx'
import Matching from './games/Matching.jsx'
import TrueFalse from './games/TrueFalse.jsx'
import Scenarios from './games/Scenarios.jsx'
import Flashcards from './games/Flashcards.jsx'

const COMPONENTS = { quiz: Quiz, matching: Matching, trueFalse: TrueFalse, scenarios: Scenarios, flashcards: Flashcards }

// Reusable template for every guest speaker tab.
export default function SpeakerPage(props) {
  return props.speaker.status === 'ready' ? <ReadySpeaker {...props} /> : <Placeholder speaker={props.speaker} />
}

function ReadySpeaker({ speaker, nextSpeaker, navigate }) {
  const { data, record, resetSpeaker } = useProgress()
  const games = availableGames(speaker)
  const [active, setActive] = useState(games[0]?.key)
  const [round, setRound] = useState(0) // bump to restart the active game
  const [confirmReset, setConfirmReset] = useState(false)
  const sp = data.speakers[speaker.id] || {}
  const stats = speakerStats(speaker, data)

  const onFinish = useCallback((score, max) => record(speaker.id, active, score, max), [record, speaker.id, active])

  const Game = COMPONENTS[active]
  const activeMeta = GAMES.find((g) => g.key === active)

  function open(key) {
    setActive(key)
    setRound((r) => r + 1)
    requestAnimationFrame(() => document.getElementById('game-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <div className={`page speaker acc-${speaker.accent}`}>
      <header className="speaker-hero">
        <div className="speaker-hero-main">
          <p className="eyebrow">{speaker.session} · {speaker.presenters}</p>
          <h1>{speaker.name}</h1>
          <p className="speaker-title">{speaker.title}</p>
          <p className="lede">{speaker.summary}</p>
          <div className="chips">
            {speaker.topics.map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>
        </div>
        <aside className="speaker-score">
          <p className="eyebrow">Your progress</p>
          <p className="big-num">{stats.pct}<small>%</small></p>
          <div className="bar"><span style={{ width: `${stats.pct}%` }} /></div>
          <p className="muted small">{stats.done} of {stats.total} games played · {stats.best}/{stats.max} points</p>
          {confirmReset ? (
            <div className="confirm">
              <span className="small">Clear this session’s scores?</span>
              <button className="btn btn-xs btn-danger" id="confirm-reset-speaker" onClick={() => { resetSpeaker(speaker.id); setConfirmReset(false); setRound((r) => r + 1) }}>Clear</button>
              <button className="btn btn-xs btn-ghost" onClick={() => setConfirmReset(false)}>Cancel</button>
            </div>
          ) : (
            <button className="link-btn" onClick={() => setConfirmReset(true)} id="reset-speaker">Reset this session</button>
          )}
        </aside>
      </header>

      {speaker.keyIdeas.length > 0 && (
        <section className="section">
          <h2 className="section-title">The workflow in five steps</h2>
          <ol className="flow">
            {speaker.keyIdeas.map((k) => (
              <li key={k.label}>
                <span className="flow-label mono">{k.label}</span>
                <span>{k.text}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="section">
        <h2 className="section-title">Choose a game</h2>
        <div className="game-picker" role="tablist" aria-label="Games">
          {games.map((g) => {
            const rec = sp[g.key]
            return (
              <button
                key={g.key}
                role="tab"
                aria-selected={active === g.key}
                className={`game-tile ${active === g.key ? 'on' : ''}`}
                onClick={() => open(g.key)}
                id={`tile-${g.key}`}
              >
                <span className="game-tile-top">
                  <span className="game-name">{g.label}</span>
                  {rec ? (
                    <span className="pill pill-ok">{g.optional ? 'Done' : `${rec.best}/${rec.max}`}</span>
                  ) : (
                    <span className="pill">{g.optional ? 'Optional' : 'New'}</span>
                  )}
                </span>
                <span className="game-blurb">{g.blurb}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="stage" id="game-stage" aria-label={activeMeta?.long}>
        <div className="stage-head">
          <h2>{activeMeta?.long}</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => setRound((r) => r + 1)} id="restart-top">↺ Restart</button>
        </div>
        {Game && (
          <Game
            key={`${active}-${round}`}
            items={speaker[active]}
            onFinish={onFinish}
            best={sp[active]?.best}
            onRestart={() => setRound((r) => r + 1)}
          />
        )}
      </section>

      <nav className="page-foot">
        <button className="btn btn-ghost" onClick={() => navigate('results')}>See all results</button>
        {nextSpeaker && (
          <button className="btn btn-primary" onClick={() => navigate(nextSpeaker.id)}>Next: {nextSpeaker.session} →</button>
        )}
      </nav>
    </div>
  )
}

function Placeholder({ speaker }) {
  return (
    <div className={`page speaker acc-${speaker.accent}`}>
      <header className="speaker-hero placeholder-hero">
        <div className="speaker-hero-main">
          <p className="eyebrow">{speaker.session} · Placeholder</p>
          <h1>{speaker.name}</h1>
          <p className="lede">
            This tab is ready for the next guest speaker. Once the session material is added, its quiz, matching game,
            true/false challenge, scenarios and flashcards appear here automatically.
          </p>
        </div>
        <aside className="speaker-score">
          <p className="eyebrow">Status</p>
          <p className="big-num muted-num">Locked</p>
          <p className="muted small">Not counted in your overall progress yet.</p>
        </aside>
      </header>

      <section className="section">
        <h2 className="section-title">Games waiting for content</h2>
        <div className="game-picker">
          {GAMES.map((g) => (
            <div key={g.key} className="game-tile locked" aria-disabled="true">
              <span className="game-tile-top">
                <span className="game-name">{g.label}</span>
                <span className="pill">Soon</span>
              </span>
              <span className="game-blurb">{g.blurb}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section how-to">
        <h2 className="section-title">For the instructor: unlock this tab</h2>
        <ol className="flow">
          <li><span className="flow-label mono">1 · copy</span><span>Duplicate <code>src/data/speakers/_template.js</code> and rename it after the speaker.</span></li>
          <li><span className="flow-label mono">2 · fill</span><span>Add the speaker’s name, talk title, summary and questions from their slides.</span></li>
          <li><span className="flow-label mono">3 · plug in</span><span>In <code>src/data/speakers/index.js</code>, replace <code>placeholder({speaker.session.replace('Session ', '')}, …)</code> with your new file.</span></li>
          <li><span className="flow-label mono">4 · push</span><span>Commit and push. Vercel redeploys the site automatically.</span></li>
        </ol>
      </section>
    </div>
  )
}
