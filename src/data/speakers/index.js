import launchlab from './launchlab.js'

// Placeholder sessions: replace each one with a real speaker file
// (see _template.js). Nothing factual is filled in for these on purpose.
const placeholder = (n, accent) => ({
  id: `session-${n}`,
  status: 'placeholder',
  session: `Session ${n}`,
  name: `Guest Speaker ${n}`,
  presenters: 'Speaker name to be added',
  title: 'Talk title to be added',
  accent,
  summary: 'Placeholder. Add this session’s slides or notes to unlock its games.',
  topics: [],
  keyIdeas: [],
  quiz: [],
  matching: [],
  trueFalse: [],
  scenarios: [],
  flashcards: [],
})

// Order here = order of the tabs.
const speakers = [
  launchlab,
  placeholder(2, 'blue'),
  placeholder(3, 'coral'),
  placeholder(4, 'lavender'),
  placeholder(5, 'mint'),
]

export default speakers
