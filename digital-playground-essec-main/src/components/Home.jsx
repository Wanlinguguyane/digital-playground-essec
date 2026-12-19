import { GAMES, overallStats, speakerStats, useProgress } from '../progress.jsx'

export default function Home({ speakers, navigate }) {
  const { data } = useProgress()
  const all = overallStats(speakers, data)
  const pct = all.max ? Math.round((all.best / all.max) * 100) : 0
  const firstReady = speakers.find((s) => s.status === 'ready')
  // Continue where the student left off: first ready session with an unplayed game.
  const resume = speakers.find((s) => s.status === 'ready' && speakerStats(s, data).done < speakerStats(s, data).total) || firstReady

  return (
    <div className="page home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">ESSEC · Digital Platforms · Fall semester</p>
          <h1>
            Digital Playground
            <span className="hero-sub">The Guest Speaker Challenge</span>
          </h1>
          <p className="lede">
            Every guest speaker this semester gets their own arena. Play the quiz, match the concepts, beat the clock and
            make the right call in real scenarios. Your scores save in this browser, so you can come back any time. No
            log-in needed.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate(resume.id)} id="start-playing">
              {all.done > 0 ? 'Continue playing' : 'Start playing'} →
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => navigate('results')}>View my progress</button>
          </div>
        </div>

        <div className="hero-toys" aria-hidden="true">
          <div className="toy toy-quiz">
            <span className="toy-label mono">quiz</span>
            <span className="toy-q">Commit saves to…</span>
            <span className="toy-opt">your computer</span>
            <span className="toy-opt on">✓ locally, not GitHub</span>
          </div>
          <div className="toy toy-match">
            <span className="toy-label mono">match</span>
            <span className="toy-pair"><b>Fork</b><i /> own copy</span>
            <span className="toy-pair"><b>Clone</b><i /> download</span>
          </div>
          <div className="toy toy-tf">
            <span className="toy-label mono">true / false</span>
            <span className="toy-timer"><span /></span>
            <span className="toy-tf-row"><em>T</em><em>F</em></span>
          </div>
          <div className="toy toy-score">
            <span className="toy-label mono">your score</span>
            <span className="toy-big">{pct}%</span>
          </div>
        </div>
      </section>

      <section className="progress-strip" aria-label="Progress summary">
        <div>
          <p className="eyebrow">Overall score</p>
          <p className="stat">{all.best}<small>/{all.max} pts</small></p>
        </div>
        <div>
          <p className="eyebrow">Games played</p>
          <p className="stat">{all.done}<small>/{all.total}</small></p>
        </div>
        <div>
          <p className="eyebrow">Sessions unlocked</p>
          <p className="stat">{all.sessions}<small>/{speakers.length}</small></p>
        </div>
        <div className="strip-bar">
          <div className="bar"><span style={{ width: `${pct}%` }} /></div>
          <p className="muted small">{pct}% of all available points</p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Guest speaker sessions</h2>
          <p className="muted small">Pick any session. Locked tabs open once the material is added.</p>
        </div>
        <div className="speaker-grid">
          {speakers.map((s) => {
            const ready = s.status === 'ready'
            const st = speakerStats(s, data)
            return (
              <button
                key={s.id}
                className={`speaker-card acc-${s.accent} ${ready ? '' : 'is-locked'}`}
                onClick={() => navigate(s.id)}
                id={`card-${s.id}`}
              >
                <span className="sc-top">
                  <span className="sc-session mono">{s.session}</span>
                  <span className={`pill ${ready ? (st.done ? 'pill-ok' : 'pill-acc') : ''}`}>
                    {ready ? (st.done ? `${st.pct}%` : 'Ready') : 'Placeholder'}
                  </span>
                </span>
                <span className="sc-name">{s.name}</span>
                <span className="sc-title">{s.title}</span>
                {ready ? (
                  <>
                    <span className="sc-topics">{s.topics.join(' · ')}</span>
                    <span className="bar thin"><span style={{ width: `${st.pct}%` }} /></span>
                    <span className="sc-foot">{st.done}/{st.total} games played</span>
                  </>
                ) : (
                  <span className="sc-foot">Speaker and material to be added</span>
                )}
              </button>
            )
          })}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Five ways to play</h2>
        <div className="ways">
          {GAMES.map((g) => (
            <div className="way" key={g.key}>
              <span className="way-name">{g.long}</span>
              <span className="muted small">{g.blurb}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
