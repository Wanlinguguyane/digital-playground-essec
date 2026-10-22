export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function verdict(score, max) {
  const r = max ? score / max : 0
  if (r === 1) return { title: 'Perfect run', note: 'Every single one. Ship it.' }
  if (r >= 0.8) return { title: 'Merged with praise', note: 'Strong work. Review the one or two you missed below.' }
  if (r >= 0.5) return { title: 'Approved with comments', note: 'Solid base. Read the explanations, then try again.' }
  return { title: 'Changes requested', note: 'Go through the explanations below and play again.' }
}

// A short git-style hash for the activity log, derived from the timestamp.
export const shortHash = (n) => (n * 2654435761 >>> 0).toString(16).padStart(8, '0').slice(0, 7)

export function timeAgo(t) {
  const s = Math.round((Date.now() - t) / 1000)
  if (s < 60) return 'just now'
  const m = Math.round(s / 60)
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  return `${Math.round(h / 24)} d ago`
}
