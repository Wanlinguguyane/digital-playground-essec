import { useEffect, useMemo, useRef, useState } from 'react';
import Challenge, { correctAnswerText, SourceLinks } from './Challenge.jsx';
import { verdict, overall } from '../lib/progress.js';
import { serumBrief } from '../data/session5.js';
import { clientFile, campaignData } from '../data/session6.js';
import { clientBrief } from '../data/session2.js';
import { campaignBrief, planSlots } from '../data/session3.js';

/* ---------- Session-specific side panels ---------- */

function StageTrack({ session, answers, current }) {
  const status = (stage) => {
    const chs = session.challenges.filter((c) => c.stage === stage);
    const done = chs.filter((c) => answers[c.id]);
    if (done.length === 0) return chs.some((c) => c.id === current?.id) ? 'active' : 'todo';
    if (done.length < chs.length) return 'active';
    const avg = done.reduce((a, c) => a + answers[c.id].score, 0) / done.length;
    return avg >= 0.75 ? 'good' : 'weak';
  };
  return (
    <ol className="track" aria-label="Stages">
      {session.stages.map((s) => (
        <li key={s} className={`track-step is-${status(s)}`}>
          <span className="track-dot" aria-hidden="true" />
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

function LaunchLog({ session, answers }) {
  const lines = session.challenges.filter((c) => answers[c.id]);
  return (
    <div className="panel-card mono">
      <p className="panel-label">build log</p>
      {lines.length === 0 && <p className="log-line muted">$ waiting for first decision…</p>}
      {lines.map((c) => {
        const v = verdict(answers[c.id].score);
        return (
          <p key={c.id} className={`log-line is-${v}`}>
            {v === 'correct' ? '✓' : v === 'partial' ? '~' : '✗'} {c.stage.toLowerCase()}: {c.title.toLowerCase()}
          </p>
        );
      })}
      {lines.length === session.challenges.length && <p className="log-line is-correct">▲ deployed · site is live</p>}
    </div>
  );
}

function ClientCard() {
  return (
    <div className="panel-card">
      <p className="panel-label">Client file · fictional</p>
      <p className="panel-title">{clientBrief.client}</p>
      <p className="small">{clientBrief.product}</p>
      <p className="small muted">Market: {clientBrief.market}</p>
      <p className="tiny muted">{clientBrief.note}</p>
    </div>
  );
}

function CampaignPlan({ session, answers }) {
  return (
    <div className="panel-card">
      <p className="panel-label">Campaign plan · {campaignBrief.company} (fictional)</p>
      <p className="small muted">{campaignBrief.offer}</p>
      <dl className="plan">
        {planSlots.map((slot) => {
          const chs = session.challenges.filter((c) => c.stage === slot && answers[c.id]);
          return (
            <div key={slot} className="plan-row">
              <dt>{slot}</dt>
              <dd>
                {chs.length === 0 ? (
                  <span className="muted">—</span>
                ) : (
                  chs.map((c) => (
                    <span key={c.id} className={`plan-chip is-${verdict(answers[c.id].score)}`}>
                      {c.plan}
                    </span>
                  ))
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function PartCard({ current }) {
  const partB = current?.part === 'B';
  return (
    <div className="panel-card">
      <p className="panel-label">{partB ? 'Part B · Creative automation' : 'Part A · Career & business'}</p>
      <p className="small">
        {partB
          ? 'You run a fictional earbuds campaign across Singapore, Indonesia, Japan and Thailand.'
          : 'Scenarios drawn from the speaker\'s experience and advice — read them as perspectives, not rules.'}
      </p>
      {partB && <p className="tiny muted">Educational simulation — not a real Cape.io integration.</p>}
    </div>
  );
}


/* Session 5 — vertical phone preview that builds up as the campaign takes shape (fictional). */
function PhonePreview({ session, answers }) {
  const done = (stage) => session.challenges.filter((c) => c.stage === stage).some((c) => answers[c.id]);
  const chips = session.challenges.filter((c) => answers[c.id]);
  return (
    <div className="panel-card">
      <p className="panel-label">Campaign preview · fictional</p>
      <div className="phone" aria-label="Simulated vertical video preview">
        <div className="phone-screen">
          <div className="phone-top">
            {done('Purchase') && <span className="phone-live">LIVE</span>}
            {done('Advocacy & growth') && <span className="phone-ai">AI-assisted · labelled</span>}
          </div>
          <div className="phone-bottle" aria-hidden="true"><span /></div>
          <div className="phone-caption">
            <p className="phone-handle">{done('Consideration') ? '@skin.explained · Paid partnership' : '@seriskin'}</p>
            <p>{done('Discovery') ? '“My skin after a week of air-con…” 💧' : 'Your launch video appears here'}</p>
            {done('Purchase') && <p className="phone-shop">🛒 {serumBrief.product}</p>}
            {done('Advocacy & growth') && <p className="phone-bundle">Bundle: serum + masks</p>}
          </div>
          <div className="phone-rail" aria-hidden="true"><span>♥</span><span>💬</span><span>↗</span></div>
        </div>
      </div>
      <div className="plan-chips">
        {chips.map((c) => (
          <span key={c.id} className={`plan-chip is-${verdict(answers[c.id].score)}`}>{c.phone}</span>
        ))}
      </div>
      <p className="tiny muted">{serumBrief.brand} is a fictional brand. Preview is a mock-up, not a TikTok integration.</p>
    </div>
  );
}

/* Session 6 — client file, sameness meter and fictional dashboard. */
function LabDashboard({ session, answers }) {
  const creative = session.challenges.filter((c) => ['Discover', 'Plan'].includes(c.stage));
  const answered = creative.filter((c) => answers[c.id]);
  const diff = answered.length ? answered.reduce((a, c) => a + answers[c.id].score, 0) / creative.length : 0;
  const metricsDone = !!answers['s6-metrics'];
  const d = campaignData;
  const tiles = [
    ['CTR', `${((d.clicks / d.impressions) * 100).toFixed(1)}%`],
    ['CPC', `S$${(d.spend / d.clicks).toFixed(2)}`],
    ['CPA', `S$${(d.spend / d.customers).toFixed(0)}`],
    ['ROAS', `${(d.revenue / d.spend).toFixed(1)}×`],
    ['CAC', `S$${((d.spend + d.otherCosts) / d.customers).toFixed(0)}`],
  ];
  return (
    <>
      <div className="panel-card">
        <p className="panel-label">Client file · fictional</p>
        <p className="panel-title">{clientFile.client}</p>
        <p className="small">{clientFile.product}</p>
        <p className="small muted">Goal: {clientFile.goal}</p>
        <p className="tiny muted">{clientFile.problem}</p>
      </div>
      <div className="panel-card">
        <p className="panel-label">Distinctiveness meter</p>
        <div className="meter" role="img" aria-label={`Creative distinctiveness ${Math.round(diff * 100)}%`}>
          <span style={{ width: `${Math.round(diff * 100)}%` }} />
        </div>
        <p className="tiny muted">{diff >= 0.8 ? 'Out of the sea of sameness.' : diff > 0 ? 'Still blending in — keep sharpening.' : 'Generic, like every competitor.'}</p>
        <p className="panel-label" style={{ marginTop: 14 }}>Week-1 dashboard · fictional</p>
        <div className="kpis">
          {tiles.map(([k, v]) => (
            <div key={k} className="kpi"><span className="kpi-k">{k}</span><span className="kpi-v">{metricsDone ? v : '—'}</span></div>
          ))}
        </div>
        <p className="tiny muted">{metricsDone ? 'Fictional data — not a prediction.' : 'Unlocks after the metrics challenge.'}</p>
      </div>
    </>
  );
}

function SidePanel({ session, answers, current }) {
  return (
    <aside className="side">
      <StageTrack session={session} answers={answers} current={current} />
      {session.id === 's1' && <LaunchLog session={session} answers={answers} />}
      {session.id === 's2' && <ClientCard />}
      {session.id === 's3' && <CampaignPlan session={session} answers={answers} />}
      {session.id === 's4' && <PartCard current={current} />}
      {session.id === 's5' && <PhonePreview session={session} answers={answers} />}
      {session.id === 's6' && <LabDashboard session={session} answers={answers} />}
    </aside>
  );
}

/* ---------- Summary ---------- */

function topicStats(session, answers) {
  const t = {};
  session.challenges.forEach((c) => {
    const s = answers[c.id]?.score ?? 0;
    t[c.topic] = t[c.topic] || { sum: 0, n: 0 };
    t[c.topic].sum += s;
    t[c.topic].n += 1;
  });
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v.sum / v.n]));
}

function headline(pct) {
  if (pct >= 90) return 'Outstanding — you have mastered this session.';
  if (pct >= 75) return 'Strong result — a few details to polish.';
  if (pct >= 50) return 'Solid foundations — review the topics below and replay.';
  return 'A good start — the review below will help you close the gaps.';
}

function Summary({ session, answers, pct, best, onReplay, go, allDone }) {
  const topics = topicStats(session, answers);
  const strong = Object.entries(topics).filter(([, v]) => v >= 0.8).map(([k]) => k);
  const weak = Object.entries(topics).filter(([, v]) => v < 0.6).map(([k]) => k);
  const missed = session.challenges.filter((c) => (answers[c.id]?.score ?? 0) < 0.999);
  const points = session.challenges.reduce((a, c) => a + (answers[c.id]?.score ?? 0), 0);

  return (
    <section className="summary" aria-labelledby="sum-title">
      <div className="summary-hero">
        <div className="score-ring" style={{ '--p': pct }}>
          <span>{pct}%</span>
        </div>
        <div>
          <p className="eyebrow">{session.game} · complete</p>
          <h2 id="sum-title">{headline(pct)}</h2>
          <p className="muted">
            {points.toFixed(1).replace(/\.0$/, '')} / {session.challenges.length} points · best score {best}%
          </p>
          {allDone && <p className="badge-inline">All sessions completed — your achievement is on the Results page.</p>}
        </div>
      </div>

      {(session.id === 's3' || session.evalSlots) && (
        <div className="eval">
          <h3>{session.evalTitle || 'Campaign evaluation'}</h3>
          <div className="eval-grid">
            {(session.evalSlots || planSlots).map((slot) => {
              const chs = session.challenges.filter((c) => c.stage === slot);
              const avg = chs.reduce((a, c) => a + (answers[c.id]?.score ?? 0), 0) / chs.length;
              return (
                <div key={slot} className={`eval-cell is-${avg >= 0.8 ? 'correct' : avg > 0.4 ? 'partial' : 'incorrect'}`}>
                  <span className="eval-slot">{slot}</span>
                  <span className="eval-score">{Math.round(avg * 100)}%</span>
                  <span className="tiny">{avg >= 0.8 ? 'Well designed' : avg > 0.4 ? 'Needs refining' : 'Rethink this part'}</span>
                </div>
              );
            })}
          </div>
          <p className="tiny muted">{session.evalNote || 'Evaluation reflects how closely your decisions follow the principles presented. No reach, ROI or conversion figures are simulated.'}</p>
        </div>
      )}

      <div className="two-col">
        <div className="panel-card">
          <h3>What you did well</h3>
          {strong.length ? (
            <ul className="clean">{strong.map((t) => <li key={t}>{t}</li>)}</ul>
          ) : (
            <p className="muted small">No topic above 80% yet — replay to build your strengths.</p>
          )}
        </div>
        <div className="panel-card">
          <h3>Focus next on</h3>
          {weak.length ? (
            <ul className="clean">{weak.map((t) => <li key={t}>{t}</li>)}</ul>
          ) : (
            <p className="muted small">No weak topics — every area scored 60% or more.</p>
          )}
        </div>
      </div>

      {missed.length > 0 && (
        <div className="review">
          <h3>Review your missed answers</h3>
          {missed.map((c) => (
            <details key={c.id} className="review-item">
              <summary>
                <span className={`dot is-${verdict(answers[c.id]?.score ?? 0)}`} aria-hidden="true" />
                {c.title} <span className="muted small">· {Math.round((answers[c.id]?.score ?? 0) * 100)}%</span>
              </summary>
              <p className="small">{c.prompt}</p>
              <ul className="small">{correctAnswerText(c).map((t) => <li key={t}>{t}</li>)}</ul>
              <p className="small">{c.explain}</p>
              <p className="source">Source: {c.ref}</p>
              <SourceLinks links={c.links} />
            </details>
          ))}
        </div>
      )}

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={onReplay}>Replay challenge</button>
        <button type="button" className="btn" onClick={() => go('/results')}>View all results</button>
        <button type="button" className="btn btn-ghost" onClick={() => go('/')}>Back to home</button>
      </div>
    </section>
  );
}

/* ---------- Game ---------- */

export default function Game({ session, progress, onComplete, go }) {
  const [phase, setPhase] = useState('intro');
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [attempt, setAttempt] = useState(1);
  const [finalPct, setFinalPct] = useState(0);
  const topRef = useRef(null);

  useEffect(() => {
    setPhase('intro');
    setIdx(0);
    setAnswers({});
  }, [session.id]);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [idx, phase]);

  const total = session.challenges.length;
  const ch = session.challenges[idx];
  const answeredCount = Object.keys(answers).length;
  const prev = progress.sessions[session.id];

  const start = () => {
    setAnswers({});
    setIdx(0);
    setPhase('play');
  };

  const submit = (c, score, response) => setAnswers((a) => ({ ...a, [c.id]: { score, response } }));

  const next = () => {
    if (idx < total - 1) {
      setIdx(idx + 1);
      return;
    }
    const sum = session.challenges.reduce((a, c) => a + (answers[c.id]?.score ?? 0), 0);
    const pct = Math.round((sum / total) * 100);
    setFinalPct(pct);
    onComplete(session.id, pct, topicStats(session, answers));
    setPhase('done');
  };

  const replay = () => {
    setAttempt((n) => n + 1);
    start();
  };

  const allDone = useMemo(() => overall(progress).allDone, [progress]);

  return (
    <div className={`game accent-${session.accent}`} ref={topRef}>
      <header className="game-head">
        <p className="eyebrow">
          Session {session.num} · {session.speakerShort}
        </p>
        <h1>{session.game}</h1>
        {session.subtitle && <p className="game-sub">{session.subtitle}</p>}
        <p className="lede">
          {session.deck}
          {session.deckNote && <span className="tiny muted"> · {session.deckNote}</span>}
        </p>
        {phase === 'play' && (
          <div className="progress" aria-label={`Progress: ${answeredCount} of ${total} answered`}>
            <div className="progress-bar" style={{ width: `${(answeredCount / total) * 100}%` }} />
            <span className="progress-text">
              {answeredCount}/{total}
            </span>
          </div>
        )}
      </header>

      {phase === 'intro' && (
        <section className="intro">
          <div className="intro-main">
            <h2>Your mission</h2>
            <p className="lede">{session.role}</p>
            <h3>How to play</h3>
            <ul className="clean">
              <li>{total} scored challenges, one at a time. Each is worth 1 point; multi-part challenges give partial credit.</li>
              <li>You get feedback and a source reference after every answer.</li>
              <li>Matching and sequencing use click controls — no dragging needed.</li>
              <li>Your best score is saved in this browser. No login, no personal data.</li>
            </ul>
            {session.sourceNote && (
              <div className="source-note">
                <p className="small">{session.sourceNote}</p>
                {session.sourceKey && (
                  <dl className="source-key">
                    {session.sourceKey.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
            )}
            <div className="actions">
              <button type="button" className="btn btn-primary" onClick={start}>
                {prev ? 'Play again' : 'Start challenge'}
              </button>
              {prev && <span className="muted small">Best so far: {prev.best}%</span>}
            </div>
          </div>
          <div className="panel-card recap">
            <p className="panel-label">Learning recap</p>
            <ul className="clean">
              {session.recap.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {phase === 'play' && (
        <div className="play">
          <Challenge
            key={`${ch.id}-${attempt}`}
            ch={ch}
            index={idx}
            total={total}
            attempt={attempt}
            onSubmit={submit}
            onNext={next}
            isLast={idx === total - 1}
          />
          <SidePanel session={session} answers={answers} current={ch} />
        </div>
      )}

      {phase === 'done' && (
        <Summary
          session={session}
          answers={answers}
          pct={finalPct}
          best={progress.sessions[session.id]?.best ?? finalPct}
          onReplay={replay}
          go={go}
          allDone={allDone}
        />
      )}
    </div>
  );
}
