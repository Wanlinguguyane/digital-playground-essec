import { useMemo, useState } from 'react';
import { scoreChallenge, verdict } from '../lib/progress.js';
import CreativePreview, { FeedTable } from './CreativePreview.jsx';
import { configFields } from '../data/session4.js';

function shuffle(arr, seed) {
  const a = [...arr];
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function seedFrom(str, attempt) {
  let h = attempt * 7919 + 17;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) % 100000;
  return h;
}

/* Human-readable correct answer, used in feedback and the review list. */
export function correctAnswerText(ch) {
  switch (ch.type) {
    case 'mcq':
      return [ch.options.find((o) => o.id === ch.answer)?.text];
    case 'multi':
      return ch.options.filter((o) => ch.answer.includes(o.id)).map((o) => o.text);
    case 'order':
      return ch.items.map((i, n) => `${n + 1}. ${i.text}`);
    case 'match':
      return ch.left.map((l) => `${l.text} → ${ch.right.find((r) => r.id === ch.answer[l.id])?.text}`);
    case 'config':
      return configFields.map((f) => `${f.label}: ${f.options.find((o) => o.id === ch.answer[f.id])?.text}`);
    case 'mix':
      return [ch.answerText];
    case 'numeric':
      return ch.fields.map((f) => `${f.label} = ${f.prefix || ''}${f.answer.toFixed(f.answer % 1 ? 2 : 0)}${f.suffix || ''}  (${f.hint})`);
    case 'budget':
      return ch.rules.map((r) => r.text);
    default:
      return [];
  }
}

/* ---------------- Input components ---------------- */

function MCQ({ ch, value, onChange, locked, seed }) {
  const opts = useMemo(() => shuffle(ch.options, seed), [ch, seed]);
  return (
    <div className="options" role="radiogroup" aria-label="Answer options">
      {opts.map((o, i) => {
        const selected = value === o.id;
        let state = '';
        if (locked) state = o.id === ch.answer ? 'is-right' : selected ? 'is-wrong' : 'is-dim';
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={selected}
            className={`option ${selected ? 'is-selected' : ''} ${state}`}
            onClick={() => !locked && onChange(o.id)}
            disabled={locked}
          >
            <span className="option-key">{String.fromCharCode(65 + i)}</span>
            <span>{o.text}</span>
          </button>
        );
      })}
    </div>
  );
}

function Multi({ ch, value = [], onChange, locked, seed }) {
  const opts = useMemo(() => shuffle(ch.options, seed), [ch, seed]);
  const toggle = (id) => onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  return (
    <div className="options" role="group" aria-label="Select all that apply">
      {opts.map((o) => {
        const selected = value.includes(o.id);
        const isAns = ch.answer.includes(o.id);
        let state = '';
        if (locked) state = isAns ? (selected ? 'is-right' : 'is-missed') : selected ? 'is-wrong' : 'is-dim';
        return (
          <button
            key={o.id}
            type="button"
            role="checkbox"
            aria-checked={selected}
            className={`option ${selected ? 'is-selected' : ''} ${state}`}
            onClick={() => !locked && toggle(o.id)}
            disabled={locked}
          >
            <span className="option-check" aria-hidden="true">{selected ? '✓' : ''}</span>
            <span>
              {o.text}
              {locked && isAns && !selected && <em className="tag-missed"> — missed</em>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Order({ ch, value = [], onChange, locked, seed }) {
  const pool = useMemo(() => shuffle(ch.items, seed), [ch, seed]);
  const remaining = pool.filter((i) => !value.includes(i.id));
  const byId = Object.fromEntries(ch.items.map((i) => [i.id, i]));
  const move = (idx, dir) => {
    const next = [...value];
    const j = idx + dir;
    if (j < 0 || j >= next.length) return;
    [next[idx], next[j]] = [next[j], next[idx]];
    onChange(next);
  };
  return (
    <div className="order">
      <div className="order-col">
        <p className="col-label">Your sequence</p>
        <ol className="sequence">
          {ch.items.map((_, i) => {
            const id = value[i];
            const right = locked && id === ch.items[i].id;
            return (
              <li key={i} className={`slot ${id ? 'is-filled' : ''} ${locked ? (right ? 'is-right' : 'is-wrong') : ''}`}>
                <span className="slot-num">{i + 1}</span>
                {id ? (
                  <>
                    <span className="slot-text">{byId[id].text}</span>
                    {!locked && (
                      <span className="slot-tools">
                        <button type="button" className="icon-btn" aria-label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                        <button type="button" className="icon-btn" aria-label="Move down" onClick={() => move(i, 1)} disabled={i === value.length - 1}>↓</button>
                        <button type="button" className="icon-btn" aria-label={`Remove ${byId[id].text}`} onClick={() => onChange(value.filter((v) => v !== id))}>×</button>
                      </span>
                    )}
                  </>
                ) : (
                  <span className="slot-empty">Empty</span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      {!locked && (
        <div className="order-col">
          <p className="col-label">Click a step to add it next</p>
          <div className="pool">
            {remaining.map((i) => (
              <button key={i.id} type="button" className="chip-btn" onClick={() => onChange([...value, i.id])}>
                + {i.text}
              </button>
            ))}
            {remaining.length === 0 && <p className="muted small">All steps placed. Use ↑ ↓ to adjust, then check.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function Match({ ch, value = {}, onChange, locked, seed }) {
  const right = useMemo(() => shuffle(ch.right, seed), [ch, seed]);
  const [active, setActive] = useState(ch.left[0].id);
  const assign = (rid) => {
    if (locked || !active) return;
    const next = { ...value };
    for (const k of Object.keys(next)) if (next[k] === rid) delete next[k];
    next[active] = rid;
    onChange(next);
    const nextEmpty = ch.left.find((l) => !next[l.id]);
    setActive(nextEmpty ? nextEmpty.id : null);
  };
  const labelFor = (rid) => {
    const idx = ch.left.findIndex((l) => value[l.id] === rid);
    return idx >= 0 ? idx + 1 : null;
  };
  return (
    <div className="match">
      <div className="match-col">
        <p className="col-label">{locked ? 'Your matches' : '1 · Select an item'}</p>
        {ch.left.map((l, i) => {
          const rid = value[l.id];
          const ok = locked && rid === ch.answer[l.id];
          return (
            <button
              key={l.id}
              type="button"
              className={`match-left ${active === l.id && !locked ? 'is-active' : ''} ${locked ? (ok ? 'is-right' : 'is-wrong') : ''}`}
              onClick={() => !locked && setActive(l.id)}
              aria-pressed={active === l.id}
              disabled={locked}
            >
              <span className="match-num">{i + 1}</span>
              <span className="match-body">
                <strong>{l.text}</strong>
                <span className="match-target">
                  {rid ? `→ ${ch.right.find((r) => r.id === rid).text}` : '→ not matched yet'}
                </span>
                {locked && !ok && (
                  <span className="match-fix">Correct: {ch.right.find((r) => r.id === ch.answer[l.id]).text}</span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      {!locked && (
        <div className="match-col">
          <p className="col-label">2 · Then click its match</p>
          {right.map((r) => {
            const n = labelFor(r.id);
            return (
              <button key={r.id} type="button" className={`match-right ${n ? 'is-used' : ''}`} onClick={() => assign(r.id)}>
                {n && <span className="match-num small">{n}</span>}
                <span>{r.text}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Config({ ch, value = {}, onChange, locked }) {
  const v = { market: 'SG', lang: 'en', product: 'graphite', offer: 'none', theme: 'core', ...value };
  return (
    <div className="config">
      <div className="config-controls">
        {configFields.map((f) => (
          <fieldset key={f.id} className="seg-field">
            <legend>{f.label}</legend>
            <div className="seg">
              {f.options.map((o) => {
                const on = v[f.id] === o.id;
                let state = '';
                if (locked && on) state = ch.answer[f.id] === o.id ? 'is-right' : 'is-wrong';
                return (
                  <button
                    key={o.id}
                    type="button"
                    className={`seg-btn ${on ? 'is-on' : ''} ${state}`}
                    aria-pressed={on}
                    disabled={locked}
                    onClick={() => onChange({ ...v, [f.id]: o.id })}
                  >
                    {o.text}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        <FeedTable />
      </div>
      <div className="config-preview">
        <CreativePreview {...v} />
        <p className="sim-note">Educational simulation · fictional product · not a real Cape.io integration</p>
      </div>
    </div>
  );
}


/* ---------- Cards shown above a question (creators, ads, phone drafts) ---------- */
function Cards({ cards }) {
  return (
    <div className={`vcards vcards-${cards.kind}`}>
      {cards.items.map((c) => (
        <div key={c.tag} className={`vcard ${c.look ? `look-${c.look}` : ''}`}>
          {cards.kind === 'phones' && <div className="vcard-screen" aria-hidden="true"><span /></div>}
          <p className="vcard-tag">{c.tag}</p>
          <p className="vcard-title">{c.title}</p>
          <p className="vcard-body">{c.body}</p>
          {c.meta && (
            <ul className="vcard-meta">
              {c.meta.map((m) => <li key={m}>{m}</li>)}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- Slider (two-voice mix) ---------- */
function Mix({ ch, value, onChange, locked }) {
  const v = value ?? ch.mix.start;
  return (
    <div className="mix">
      <div className="mix-bar" aria-hidden="true">
        <span className="mix-brand" style={{ width: `${100 - v}%` }}>{100 - v >= 12 && `${100 - v}%`}</span>
        <span className="mix-creator" style={{ width: `${v}%` }}>{v >= 12 && `${v}%`}</span>
      </div>
      <div className="mix-labels">
        <span>{ch.mix.left} · {100 - v}%</span>
        <span>{ch.mix.right} · {v}%</span>
      </div>
      <label className="sr-only" htmlFor={`mix-${ch.id}`}>Share of {ch.mix.right.toLowerCase()}</label>
      <input
        id={`mix-${ch.id}`}
        type="range"
        min="0"
        max="100"
        step={ch.mix.step}
        value={v}
        disabled={locked}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={`${v}% ${ch.mix.right.toLowerCase()}, ${100 - v}% ${ch.mix.left.toLowerCase()}`}
        className="mix-range"
      />
    </div>
  );
}

/* ---------- Numeric answers (metrics) ---------- */
function Numeric({ ch, value = {}, onChange, locked }) {
  return (
    <div className="numeric">
      {ch.fields.map((f) => {
        const raw = value[f.id] ?? '';
        const n = parseFloat(String(raw).replace(',', '.'));
        const ok = locked && Number.isFinite(n) && Math.abs(n - f.answer) <= (f.tolerance ?? 0.001);
        return (
          <label key={f.id} className={`num-field ${locked ? (ok ? 'is-right' : 'is-wrong') : ''}`}>
            <span className="num-label">{f.label}</span>
            <span className="num-hint">{f.hint}</span>
            <span className="num-input">
              {f.prefix && <span className="num-affix">{f.prefix}</span>}
              <input
                type="text"
                inputMode="decimal"
                value={raw}
                disabled={locked}
                onChange={(e) => onChange({ ...value, [f.id]: e.target.value })}
                aria-label={`${f.label} (${f.hint})`}
              />
              {f.suffix && <span className="num-affix">{f.suffix}</span>}
            </span>
            {locked && !ok && <span className="match-fix">Correct: {f.prefix || ''}{f.answer.toFixed(f.answer % 1 ? 2 : 0)}{f.suffix || ''}</span>}
          </label>
        );
      })}
    </div>
  );
}

/* ---------- Budget allocation ---------- */
function Budget({ ch, value, onChange, locked }) {
  const b = ch.budget;
  const v = value || Object.fromEntries(b.channels.map((c) => [c.id, 0]));
  const used = b.channels.reduce((a, c) => a + v[c.id], 0);
  const left = b.total - used;
  const fmt = (n) => `S$${n.toLocaleString('en-SG')}`;
  const set = (id, n) => onChange({ ...v, [id]: Math.max(0, Math.min(n, v[id] + left)) });
  return (
    <div className="budget">
      <div className="doc-card">
        <p className="doc-label">Planning assumptions · fictional</p>
        <ul>{b.assumptions.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
      {b.channels.map((c) => (
        <div key={c.id} className="budget-row">
          <div className="budget-info">
            <strong>{c.label}</strong>
            <span className="small muted">{c.role}</span>
          </div>
          <div className="budget-ctrl">
            <button type="button" className="icon-btn" aria-label={`Decrease ${c.label}`} disabled={locked || v[c.id] <= 0} onClick={() => set(c.id, v[c.id] - b.step)}>−</button>
            <span className="budget-val" aria-live="polite">{fmt(v[c.id])}</span>
            <button type="button" className="icon-btn" aria-label={`Increase ${c.label}`} disabled={locked || left <= 0} onClick={() => set(c.id, v[c.id] + b.step)}>+</button>
          </div>
          <div className="budget-bar" aria-hidden="true"><span style={{ width: `${(v[c.id] / b.total) * 100}%` }} /></div>
        </div>
      ))}
      <p className={`budget-left ${left === 0 ? 'is-done' : ''}`}>
        {left === 0 ? 'Budget fully allocated' : `${fmt(left)} left to allocate`} · total {fmt(b.total)}
      </p>
      {locked && (
        <ul className="budget-rules">
          {ch.rules.map((r) => (
            <li key={r.text} className={r.test(v) ? 'is-right' : 'is-wrong'}>{r.test(v) ? '✓' : '✗'} {r.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SourceLinks({ links }) {
  if (!links?.length) return null;
  return (
    <ul className="source-links">
      {links.map((l) => (
        <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a></li>
      ))}
    </ul>
  );
}

/* ---------------- Challenge wrapper ---------------- */

const TYPE_HINT = {
  mcq: 'Choose one answer',
  multi: 'Select all that apply',
  order: 'Sequence the steps',
  match: 'Match the pairs',
  config: 'Configure the creative',
  mix: 'Set the slider',
  numeric: 'Calculate the metrics',
  budget: 'Allocate the budget',
};

export default function Challenge({ ch, index, total, attempt, onSubmit, onNext, isLast }) {
  const [value, setValue] = useState(() => {
    if (ch.type === 'config') return { market: 'SG', lang: 'en', product: 'graphite', offer: 'none', theme: 'core' };
    if (ch.type === 'mix') return ch.mix.start;
    if (ch.type === 'numeric') return {};
    if (ch.type === 'budget') return Object.fromEntries(ch.budget.channels.map((c) => [c.id, 0]));
    return undefined;
  });
  const [result, setResult] = useState(null);
  const seed = seedFrom(ch.id, attempt);

  const ready = (() => {
    if (ch.type === 'mcq') return value != null;
    if (ch.type === 'multi') return value && value.length > 0;
    if (ch.type === 'order') return value && value.length === ch.items.length;
    if (ch.type === 'match') return value && Object.keys(value).length === ch.left.length;
    if (ch.type === 'config') return true;
    if (ch.type === 'mix') return value != null;
    if (ch.type === 'numeric') return ch.fields.every((f) => String(value?.[f.id] ?? '').trim() !== '');
    if (ch.type === 'budget') return ch.budget.channels.reduce((a, c) => a + value[c.id], 0) === ch.budget.total;
    return false;
  })();

  const check = () => {
    const score = scoreChallenge(ch, value);
    const r = { score, verdict: verdict(score) };
    setResult(r);
    onSubmit(ch, score, value);
  };

  const Input = { mcq: MCQ, multi: Multi, order: Order, match: Match, config: Config, mix: Mix, numeric: Numeric, budget: Budget }[ch.type];
  const locked = !!result;

  return (
    <article className="challenge" aria-labelledby={`t-${ch.id}`}>
      <header className="challenge-head">
        <span className="eyebrow">
          Challenge {index + 1} of {total} · {ch.stage}
        </span>
        <h2 id={`t-${ch.id}`}>{ch.title}</h2>
        <p className="prompt">{ch.prompt}</p>
        <p className="type-hint">{TYPE_HINT[ch.type]}</p>
      </header>

      {ch.context && (
        <div className="doc-card">
          <p className="doc-label">{ch.context.label}</p>
          <ul>
            {ch.context.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      )}

      {ch.cards && <Cards cards={ch.cards} />}

      <Input ch={ch} value={value} onChange={setValue} locked={locked} seed={seed} />

      {!result ? (
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={check} disabled={!ready}>
            Check answer
          </button>
          {!ready && <span className="muted small">Complete your answer to continue</span>}
        </div>
      ) : (
        <div className={`feedback is-${result.verdict}`} role="status" aria-live="polite">
          <p className="feedback-title">
            {result.verdict === 'correct' && 'Correct'}
            {result.verdict === 'partial' && `Partly right · ${Math.round(result.score * 100)}% credit`}
            {result.verdict === 'incorrect' && 'Not quite'}
          </p>
          {result.verdict !== 'correct' && ch.type === 'mcq' && (
            <p className="feedback-answer">
              <strong>Best answer:</strong> {correctAnswerText(ch)[0]}
            </p>
          )}
          {result.verdict !== 'correct' && ['order', 'config', 'multi', 'mix', 'budget'].includes(ch.type) && (
            <div className="feedback-answer">
              <strong>Correct answer:</strong>
              <ul>
                {correctAnswerText(ch).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}
          <p>{ch.explain}</p>
          <p className="source">Source: {ch.ref}</p>
          <SourceLinks links={ch.links} />
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={onNext} autoFocus>
              {isLast ? 'See my results' : 'Next challenge →'}
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
