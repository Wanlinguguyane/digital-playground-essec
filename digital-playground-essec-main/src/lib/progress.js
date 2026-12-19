// Progress persistence and scoring.
// Storage key and schema are unchanged from the four-session version (v2), so existing scores for
// Sessions 1–4 are kept. Session ids are derived from the session data: a session that has never been
// played simply has no entry and shows as "Not started". Unknown or malformed entries are dropped.
import { SESSIONS } from '../data/sessions.js';

const KEY = 'digital-playground:progress:v2';
const VERSION = 2;
const SESSION_IDS = SESSIONS.map((s) => s.id);

const empty = () => ({ version: VERSION, sessions: {} });

function isNum(n) {
  return typeof n === 'number' && Number.isFinite(n);
}

function sanitizeSession(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const best = isNum(raw.best) ? Math.min(100, Math.max(0, Math.round(raw.best))) : null;
  if (best === null) return null;
  const last = isNum(raw.last) ? Math.min(100, Math.max(0, Math.round(raw.last))) : best;
  const attempts = isNum(raw.attempts) && raw.attempts > 0 ? Math.floor(raw.attempts) : 1;
  const topics = {};
  if (raw.topics && typeof raw.topics === 'object') {
    for (const [k, v] of Object.entries(raw.topics)) {
      if (typeof k === 'string' && isNum(v)) topics[k] = Math.min(1, Math.max(0, v));
    }
  }
  return { best, last, attempts, topics, completedAt: typeof raw.completedAt === 'string' ? raw.completedAt : null };
}

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== VERSION || typeof parsed.sessions !== 'object') return empty();
    const out = empty();
    for (const id of SESSION_IDS) {
      const s = sanitizeSession(parsed.sessions[id]);
      if (s) out.sessions[id] = s;
    }
    return out;
  } catch {
    return empty();
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* storage unavailable (private mode etc.) — progress lives in memory only */
  }
}

export function clearProgress() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  return empty();
}

export function recordResult(progress, sessionId, pct, topics) {
  const prev = progress.sessions[sessionId];
  const next = {
    best: prev ? Math.max(prev.best, pct) : pct,
    last: pct,
    attempts: (prev?.attempts || 0) + 1,
    topics,
    completedAt: new Date().toISOString(),
  };
  return { ...progress, sessions: { ...progress.sessions, [sessionId]: next } };
}

export function overall(progress) {
  const done = SESSION_IDS.filter((id) => progress.sessions[id]);
  // Mastery = average of best scores across all sessions; unplayed sessions count as 0
  // so mastery reflects the whole course, but they are displayed as "Not started", never as a score.
  const mastery = Math.round(SESSION_IDS.reduce((a, id) => a + (progress.sessions[id]?.best || 0), 0) / SESSION_IDS.length);
  return { completed: done.length, total: SESSION_IDS.length, mastery, allDone: done.length === SESSION_IDS.length };
}

// ---------- Scoring of a single challenge: returns a value 0..1 ----------
export function scoreChallenge(ch, response) {
  if (response == null) return 0;
  switch (ch.type) {
    case 'mcq':
      return response === ch.answer ? 1 : 0;
    case 'multi': {
      const sel = new Set(response);
      const ans = new Set(ch.answer);
      let hits = 0;
      let wrong = 0;
      sel.forEach((id) => (ans.has(id) ? hits++ : wrong++));
      return Math.max(0, (hits - wrong) / ans.size);
    }
    case 'order': {
      const correct = ch.items.map((i) => i.id);
      let ok = 0;
      response.forEach((id, i) => {
        if (correct[i] === id) ok++;
      });
      return ok / correct.length;
    }
    case 'match':
    case 'config': {
      const keys = Object.keys(ch.answer);
      const ok = keys.filter((k) => response[k] === ch.answer[k]).length;
      return ok / keys.length;
    }
    case 'mix': {
      // Slider answer: full credit inside the target range, half credit within `near` points of it.
      const v = Number(response);
      const { min, max, near = 10 } = ch.answer;
      if (v >= min && v <= max) return 1;
      const dist = v < min ? min - v : v - max;
      return dist <= near ? 0.5 : 0;
    }
    case 'numeric': {
      const ok = ch.fields.filter((f) => {
        const v = parseFloat(String(response[f.id] ?? '').replace(',', '.'));
        return Number.isFinite(v) && Math.abs(v - f.answer) <= (f.tolerance ?? 0.001);
      }).length;
      return ok / ch.fields.length;
    }
    case 'budget': {
      const ok = ch.rules.filter((r) => r.test(response)).length;
      return ok / ch.rules.length;
    }
    default:
      return 0;
  }
}

export function verdict(score) {
  if (score >= 0.999) return 'correct';
  if (score > 0) return 'partial';
  return 'incorrect';
}
