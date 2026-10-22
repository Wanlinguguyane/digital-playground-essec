import { useEffect, useState } from 'react'
import { shuffle } from '../../util.js'

// Optional review deck. Flip a card, then mark it "Got it" or "Review again".
// Cards marked "Review again" come back at the end of the deck.
export default function Flashcards({ items, onFinish }) {
  const [deck, setDeck] = useState(() => items.map((c, k) => ({ ...c, k })))
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState([])
  const [reported, setReported] = useState(false)

  const card = deck[i]
  const allKnown = known.length === items.length

  useEffect(() => {
    if (allKnown && !reported) {
      setReported(true)
      onFinish(items.length, items.length)
    }
  }, [allKnown, reported, items.length, onFinish])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest && e.target.closest('input,textarea')) return
      if (e.key === ' ' && e.target === document.body) {
        e.preventDefault()
        setFlipped((f) => !f)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function go(d) {
    setFlipped(false)
    setI((x) => (x + d + deck.length) % deck.length)
  }
  function rate(gotIt) {
    if (gotIt) {
      if (!known.includes(card.k)) setKnown([...known, card.k])
      go(1)
    } else {
      setKnown(known.filter((k) => k !== card.k))
      // move card to the end so it comes back later
      const rest = deck.filter((_, x) => x !== i)
      setDeck([...rest, card])
      setFlipped(false)
      if (i >= rest.length) setI(0)
    }
  }
  function restart(shuffled) {
    const base = items.map((c, k) => ({ ...c, k }))
    setDeck(shuffled ? shuffle(base) : base)
    setI(0)
    setFlipped(false)
    setKnown([])
    setReported(false)
  }

  if (allKnown) {
    return (
      <div className="tf-intro">
        <div className="tf-badge mono">{items.length} / {items.length} known</div>
        <h3>Deck complete</h3>
        <p className="muted">You marked every card as known. Shuffle and run it again, or move on to a game.</p>
        <button className="btn btn-primary" onClick={() => restart(true)} id="fc-restart">Shuffle and restart</button>
      </div>
    )
  }

  return (
    <div className="flash">
      <div className="game-meta">
        <span>Card {i + 1} of {deck.length}</span>
        <span>{known.length} known</span>
      </div>
      <button
        className={`flashcard ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? 'Show front' : 'Flip card'}
        id="fc-card"
      >
        <span className="fc-inner">
          <span className="fc-face fc-front">
            <span className="eyebrow">Term</span>
            <span className="fc-text">{card.front}</span>
            <span className="fc-hint">Tap to flip</span>
          </span>
          <span className="fc-face fc-back">
            <span className="eyebrow">Meaning</span>
            <span className="fc-text small-text">{card.back}</span>
          </span>
        </span>
      </button>
      <div className="fc-controls">
        <button className="btn btn-ghost" onClick={() => go(-1)} id="fc-prev">← Prev</button>
        <button className="btn btn-soft-no" onClick={() => rate(false)} disabled={!flipped} id="fc-again">Review again</button>
        <button className="btn btn-soft-ok" onClick={() => rate(true)} disabled={!flipped} id="fc-know">Got it</button>
        <button className="btn btn-ghost" onClick={() => go(1)} id="fc-next">Next →</button>
      </div>
      <div className="fc-foot">
        <button className="link-btn" onClick={() => restart(true)} id="fc-shuffle">Shuffle deck</button>
      </div>
    </div>
  )
}
