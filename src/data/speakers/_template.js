// TEMPLATE — copy this file to add a new guest speaker.
//
// 1. Duplicate this file, e.g. `src/data/speakers/marketplaces.js`.
// 2. Fill in the fields below with the real session material.
// 3. Set status to 'ready'.
// 4. Import it in `src/data/speakers/index.js` and replace one placeholder
//    (or add it to the list). That's it — the tab, games and progress
//    tracking appear automatically.
//
// Any game array you leave empty is simply hidden on that speaker's page.

const newSpeaker = {
  id: 'unique-id', // short, lowercase, no spaces. Used in the URL (#unique-id) and for saved progress.
  status: 'ready',
  session: 'Session X',
  name: 'Speaker or company name',
  presenters: 'Speaker names',
  title: 'Talk title',
  accent: 'blue', // purple | blue | coral | lavender | mint
  summary: 'One or two sentences describing what the session covered.',
  topics: ['Topic A', 'Topic B'],
  keyIdeas: [{ label: 'Idea 1', text: 'Short explanation.' }],

  quiz: [
    // answer = index of the correct option (0 = first)
    { q: 'Question?', options: ['A', 'B', 'C', 'D'], answer: 0, explain: 'Why A is right.' },
  ],
  matching: [{ term: 'Concept', def: 'Definition' }],
  trueFalse: [{ s: 'A statement.', a: true, explain: 'Why it is true.' }],
  scenarios: [
    {
      title: 'Short scenario name',
      situation: 'Describe the situation.',
      options: [
        { text: 'Choice 1', correct: true, feedback: 'Why this is the best decision.' },
        { text: 'Choice 2', correct: false, feedback: 'Why not.' },
      ],
    },
  ],
  flashcards: [{ front: 'Term', back: 'Explanation' }],
}

export default newSpeaker
