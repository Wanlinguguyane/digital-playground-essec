// Progress persistence and scoring.
// Uses a new, versioned localStorage key so data from the previous site version is ignored.

const KEY = 'digital-playground:progress:v2';
const VERSION = 2;
const SESSION_IDS = ['s1', 's2', 's3', 's4'];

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
  // Mastery = average of best scores across all four sessions; unplayed sessions count as 0
  // so mastery reflects the whole course, but they are displayed as "Not started", never as a score.
  const mastery = Math.round(SESSION_IDS.reduce((a, id) => a + (progress.sessions[id]?.best || 0), 0) / SESSION_IDS.length);
  return { completed: done.length, total: SESSION_IDS.length, mastery };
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
    default:
      return 0;
  }
}

export function verdict(score) {
  if (score >= 0.999) return 'correct';
  if (score > 0) return 'partial';
  return 'incorrect';
}
