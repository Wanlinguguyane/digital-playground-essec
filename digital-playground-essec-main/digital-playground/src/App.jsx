import { useCallback, useEffect, useState } from 'react';
import { SESSIONS, sessionById } from './data/sessions.js';
import { clearProgress, loadProgress, overall, recordResult, saveProgress } from './lib/progress.js';
import Game from './components/Game.jsx';

/* Hash routing (#s1, #results…) keeps the site working on Vercel with no rewrite rules. */
function useRoute() {
  // Plain hash names (#s1, #results) — no "#/" paths, so links also work inside embedded previews.
  const get = () => '/' + window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const [route, setRoute] = useState(get);
  useEffect(() => {
    const on = () => setRoute(get());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = useCallback((r) => {
    window.location.hash = r === '/' ? '' : r.slice(1);
    window.scrollTo({ top: 0 });
  }, []);
  return [route, go];
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <rect x="2" y="2" width="13" height="13" rx="3" fill="var(--purple)" />
      <rect x="17" y="2" width="13" height="13" rx="3" fill="var(--green)" />
      <rect x="2" y="17" width="13" height="13" rx="3" fill="var(--blue)" />
      <rect x="17" y="17" width="13" height="13" rx="3" fill="var(--orange)" />
    </svg>
  );
}

function Nav({ route, go }) {
  const items = [
    { r: '/', label: 'Home' },
    ...SESSIONS.map((s) => ({ r: `/${s.id}`, label: `${s.num} — ${s.nav}`, accent: s.accent })),
    { r: '/results', label: 'Results' },
  ];
  return (
    <header className="topbar">
      <a className="brand" href="#" onClick={(e) => { e.preventDefault(); go('/'); }}>
        <Logo />
        <span>Digital Playground</span>
      </a>
      <nav aria-label="Main">
        <ul>
          {items.map((i) => (
            <li key={i.r}>
              <a
                href={`#${i.r.slice(1)}`}
                className={`nav-link ${route === i.r ? 'is-current' : ''} ${i.accent ? `accent-${i.accent}` : ''}`}
                aria-current={route === i.r ? 'page' : undefined}
                onClick={(e) => { e.preventDefault(); go(i.r); }}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function StatusPill({ p }) {
  if (!p) return <span className="pill">Not started</span>;
  return <span className={`pill is-done`}>Best {p.best}%</span>;
}

function Home({ progress, go }) {
  const o = overall(progress);
  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">ESSEC Business School · Digital Platforms · Singapore</p>
        <h1>
          Digital <span className="grad">Playground</span>
        </h1>
        <p className="hero-sub">Four sessions. Four challenges. One digital journey.</p>
        <p className="lede">
          A learning arcade that turns this semester's four guest speaker sessions into playable missions — from shipping a website
          with AI, to running an AI marketing team, designing a LinkedIn campaign and scaling creative across Asia.
        </p>
        <div className="hero-stats">
          <div>
            <span className="stat">{o.completed}/4</span>
            <span className="stat-label">sessions completed</span>
          </div>
          <div>
            <span className="stat">{o.mastery}%</span>
            <span className="stat-label">overall mastery</span>
          </div>
          <div className="hero-bar" aria-hidden="true">
            {SESSIONS.map((s) => (
              <span key={s.id} className={`seg-${s.accent} ${progress.sessions[s.id] ? 'on' : ''}`} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="missions">
        <h2 id="missions" className="section-title">The four missions</h2>
        <div className="cards">
          {SESSIONS.map((s) => {
            const p = progress.sessions[s.id];
            return (
              <article key={s.id} className={`card accent-${s.accent}`}>
                <div className="card-top">
                  <span className="card-num">{s.num}</span>
                  <StatusPill p={p} />
                </div>
                <p className="card-topic">{s.nav}</p>
                <h3>{s.game}</h3>
                <p className="card-deck">“{s.deck}”</p>
                <p className="card-speaker">{s.speaker}{s.speakerRole && <span> · {s.speakerRole}</span>}</p>
                <p className="small">{s.learn}</p>
                <p className="card-mech">{s.mechanic}</p>
                <div className="card-progress" aria-hidden="true"><span style={{ width: `${p ? p.best : 0}%` }} /></div>
                <button type="button" className="btn btn-primary" onClick={() => go(`/${s.id}`)}>
                  {p ? 'Play again' : 'Start challenge'} <span aria-hidden="true">→</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="how" aria-labelledby="how">
        <div>
          <h2 id="how" className="section-title">How this site was built</h2>
          <p>
            Fittingly, the site applies the vibe-coding workflow from Session 1. The requirements were written as a structured
            prompt — role, goal, audience, pages, features, design style and expected outputs — and the React/Vite code was
            generated with Claude. The project lives in a GitHub repository, and Vercel rebuilds the live site automatically
            every time a change is pushed.
          </p>
          <p className="small muted">
            The game content was written from the four guest speaker presentations; each answer cites its source page.
          </p>
        </div>
        <ol className="flow" aria-label="Workflow">
          <li><strong>Prompt</strong><span>Structured brief</span></li>
          <li><strong>Build</strong><span>Claude · React + Vite</span></li>
          <li><strong>Store</strong><span>GitHub repository</span></li>
          <li><strong>Deploy</strong><span>Vercel, on every push</span></li>
        </ol>
      </section>
    </div>
  );
}

function Results({ progress, go, onReset }) {
  const o = overall(progress);
  const [confirming, setConfirming] = useState(false);
  const allTopics = [];
  SESSIONS.forEach((s) => {
    const p = progress.sessions[s.id];
    if (p) Object.entries(p.topics).forEach(([t, v]) => allTopics.push({ t, v, s }));
  });
  const strengths = allTopics.filter((x) => x.v >= 0.8).sort((a, b) => b.v - a.v);
  const gaps = allTopics.filter((x) => x.v < 0.6).sort((a, b) => a.v - b.v);
  const allDone = o.completed === 4;

  return (
    <div className="results">
      <header className="page-head">
        <p className="eyebrow">Your progress</p>
        <h1>Results</h1>
        <p className="lede">Best scores are saved in this browser only. Scores are percentages, so every session counts equally.</p>
      </header>

      <div className="results-top">
        <div className="score-ring big" style={{ '--p': o.mastery }}>
          <span>{o.mastery}%</span>
        </div>
        <div>
          <p className="stat">{o.completed} / 4 sessions completed</p>
          <p className="muted small">Overall mastery is the average best score across all four sessions (sessions not yet played count as 0%).</p>
        </div>
      </div>

      {allDone && (
        <section className="achievement" aria-label="Achievement">
          <div className="medal" aria-hidden="true"><Logo /></div>
          <div>
            <p className="eyebrow">Achievement unlocked</p>
            <h2>Digital Playground Graduate</h2>
            <p>You completed all four guest speaker missions with an overall mastery of {o.mastery}%.</p>
          </div>
        </section>
      )}

      <div className="cards">
        {SESSIONS.map((s) => {
          const p = progress.sessions[s.id];
          return (
            <article key={s.id} className={`card compact accent-${s.accent}`}>
              <div className="card-top">
                <span className="card-num">{s.num}</span>
                <span className={`pill ${p ? 'is-done' : ''}`}>{p ? 'Completed' : 'Not started'}</span>
              </div>
              <h3>{s.game}</h3>
              <p className="small muted">{s.nav} · {s.speakerShort}</p>
              {p ? (
                <>
                  <p className="big-num">{p.best}%</p>
                  <p className="tiny muted">Best score · last attempt {p.last}% · {p.attempts} attempt{p.attempts > 1 ? 's' : ''}</p>
                </>
              ) : (
                <p className="big-num muted">—</p>
              )}
              <button type="button" className="btn" onClick={() => go(`/${s.id}`)}>{p ? 'Replay' : 'Start'}</button>
            </article>
          );
        })}
      </div>

      <div className="two-col">
        <div className="panel-card">
          <h3>Strengths</h3>
          {strengths.length ? (
            <ul className="clean">{strengths.slice(0, 6).map((x) => <li key={x.s.id + x.t}>{x.t} <span className="muted small">· {x.s.nav}</span></li>)}</ul>
          ) : (
            <p className="muted small">Play a session to discover your strengths.</p>
          )}
        </div>
        <div className="panel-card">
          <h3>Areas to improve</h3>
          {gaps.length ? (
            <ul className="clean">{gaps.slice(0, 6).map((x) => <li key={x.s.id + x.t}>{x.t} <span className="muted small">· {x.s.nav}</span></li>)}</ul>
          ) : (
            <p className="muted small">{allTopics.length ? 'No weak topics in your latest attempts.' : 'Nothing to show yet.'}</p>
          )}
        </div>
      </div>

      <div className="reset">
        {!confirming ? (
          <button type="button" className="btn btn-ghost" onClick={() => setConfirming(true)}>Reset all progress</button>
        ) : (
          <div className="confirm" role="alertdialog" aria-label="Confirm reset">
            <p>Delete all saved scores in this browser? This cannot be undone.</p>
            <button type="button" className="btn btn-danger" onClick={() => { onReset(); setConfirming(false); }}>Yes, reset</button>
            <button type="button" className="btn" onClick={() => setConfirming(false)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Credits() {
  return (
    <div className="credits">
      <header className="page-head">
        <p className="eyebrow">About this project</p>
        <h1>Sources & credits</h1>
      </header>
      <p>
        Digital Playground is an educational student project for the Digital Platforms course at ESSEC Business School, Singapore.
        Its games are based on four guest speaker presentations given during the semester, listed below in chronological order.
      </p>
      <ol className="sources">
        {SESSIONS.map((s) => (
          <li key={s.id}>
            <strong>Session {s.num} — {s.deck}</strong>
            <span>{s.speaker}{s.speakerRole ? `, ${s.speakerRole}` : ''}</span>
          </li>
        ))}
      </ol>
      <p className="small muted">
        Statistics quoted in the games are attributed to the presentations and the sources cited on their slides; they are not
        presented as current or universal facts. Client and company scenarios (Halden & Co., Northbeam, Lumo Buds) are fictional.
        The creative preview in Session 04 is an educational simulation, not an integration with Cape.io.
      </p>
      <p className="small muted">
        This site is not affiliated with or endorsed by LinkedIn, Yellow Pages, INSPIRO Consulting, Cape.io, Anthropic, GitHub,
        Vercel or any other organisation mentioned. The original presentations are not published here.
      </p>
    </div>
  );
}

export default function App() {
  const [route, go] = useRoute();
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => saveProgress(progress), [progress]);

  const onComplete = (id, pct, topics) => setProgress((p) => recordResult(p, id, pct, topics));
  const onReset = () => setProgress(clearProgress());

  const sid = route.slice(1);
  let page;
  if (sessionById[sid]) page = <Game key={sid} session={sessionById[sid]} progress={progress} onComplete={onComplete} go={go} />;
  else if (route === '/results') page = <Results progress={progress} go={go} onReset={onReset} />;
  else if (route === '/credits') page = <Credits />;
  else page = <Home progress={progress} go={go} />;

  useEffect(() => {
    const s = sessionById[sid];
    document.title = s ? `${s.game} · Digital Playground` : route === '/results' ? 'Results · Digital Playground' : 'Digital Playground — ESSEC Digital Platforms';
  }, [route, sid]);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Nav route={route} go={go} />
      <main id="main" tabIndex={-1}>{page}</main>
      <footer className="footer">
        <span>Digital Playground · ESSEC Digital Platforms · Educational student project</span>
        <a href="#credits" onClick={(e) => { e.preventDefault(); go('/credits'); }}>Sources & credits</a>
      </footer>
    </>
  );
}
