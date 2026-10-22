import { useEffect, useState } from 'react'
import speakers from './data/speakers/index.js'
import { ProgressProvider, overallStats, useProgress } from './progress.jsx'
import Home from './components/Home.jsx'
import SpeakerPage from './components/SpeakerPage.jsx'
import Results from './components/Results.jsx'

// Simple hash navigation: #home, #results, or #<speaker id> (e.g. #launchlab).
const readHash = () => (window.location.hash || '').replace(/^#/, '') || 'home'

function Shell() {
  const [route, setRoute] = useState(readHash)
  const { data } = useProgress()

  useEffect(() => {
    const onHash = () => setRoute(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function navigate(to) {
    setRoute(to)
    try {
      window.history.replaceState(null, '', `#${to}`)
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const idx = speakers.findIndex((s) => s.id === route)
  const speaker = speakers[idx]
  const all = overallStats(speakers, data)
  const pct = all.max ? Math.round((all.best / all.max) * 100) : 0

  let page
  if (route === 'results') page = <Results speakers={speakers} navigate={navigate} />
  else if (speaker) page = <SpeakerPage key={speaker.id} speaker={speaker} nextSpeaker={speakers[idx + 1]} navigate={navigate} />
  else page = <Home speakers={speakers} navigate={navigate} />

  const current = route === 'results' ? 'results' : speaker ? speaker.id : 'home'

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => navigate('home')} aria-label="Digital Playground home">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-text">Digital Playground</span>
          </button>
          <span className="topbar-score" title="Overall score">
            <span className="mini-bar"><span style={{ width: `${pct}%` }} /></span>
            <span className="mono">{pct}%</span>
          </span>
        </div>
        <nav className="tabs-wrap" aria-label="Sections">
          <div className="tabs">
            <button className={`tab ${current === 'home' ? 'on' : ''}`} onClick={() => navigate('home')} id="tab-home">Home</button>
            {speakers.map((s) => (
              <button
                key={s.id}
                className={`tab acc-${s.accent} ${current === s.id ? 'on' : ''} ${s.status !== 'ready' ? 'tab-locked' : ''}`}
                onClick={() => navigate(s.id)}
                id={`tab-${s.id}`}
              >
                <span className="tab-dot" aria-hidden="true" />
                {s.status === 'ready' ? s.name : s.session}
              </button>
            ))}
            <button className={`tab ${current === 'results' ? 'on' : ''}`} onClick={() => navigate('results')} id="tab-results">Results</button>
          </div>
        </nav>
      </header>
      <main className="main">{page}</main>
      <footer className="footer">
        <p>Digital Playground · ESSEC Digital Platforms. Built with React + Vite. Progress is stored only in your browser.</p>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <Shell />
    </ProgressProvider>
  )
}
