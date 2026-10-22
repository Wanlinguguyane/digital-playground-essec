// Session 1 — LaunchLab workshop.
// Every question below is based only on the workshop slides
// "LaunchLab: Claude Design, Claude Code, GitHub, and Vercel" (ESSEC Digital Platforms, W2.2).

const launchlab = {
  id: 'launchlab',
  status: 'ready', // 'ready' | 'placeholder'
  session: 'Session 1',
  name: 'LaunchLab',
  presenters: 'Yibo, Nirvan & Rishabh',
  title: 'Claude Design, Claude Code, GitHub, Vercel & Supabase',
  accent: 'purple', // purple | blue | coral | lavender | mint
  summary:
    'From idea to live website: design the front end without code, build it with an agentic coding tool, store it on GitHub, deploy it on Vercel, and add log-ins and data with Supabase.',
  topics: ['Claude Design', 'Claude Code', 'GitHub', 'Vercel', 'Authentication', 'Supabase'],
  keyIdeas: [
    { label: '1 · Design', text: 'Claude Design builds the visual shell of your site. You describe the look; no code needed.' },
    { label: '2 · Build', text: 'Hand the design off to Claude Code, which turns it into a real, working site.' },
    { label: '3 · Store', text: 'GitHub keeps your files and their history in a repository you can share and collaborate on.' },
    { label: '4 · Deploy', text: 'Vercel reads your repo, builds the site and hosts it at a public link that updates on every push.' },
    { label: '5 · Remember', text: 'A site alone forgets everyone. Supabase adds authentication and a database for your users.' },
  ],

  /* ---------- 1. Multiple-choice quiz (5 questions) ---------- */
  quiz: [
    {
      q: 'What is Claude Design used for in the LaunchLab workflow?',
      options: [
        'Hosting your finished website at a public link',
        'Building the visual shell of your site by describing how it should look, without writing code',
        'Storing every version of your project files',
        'Creating a user table for sign-ups',
      ],
      answer: 1,
      explain:
        'Step 1 of the workflow is Design: Claude Design lets you make the website look how you want without any code. Hosting is Vercel’s job, version history is GitHub’s, and user tables come from Supabase.',
    },
    {
      q: 'Your design is finished. How do you send it to Claude Code?',
      options: [
        'Export as PDF and upload it to GitHub',
        'Copy the share link into Vercel',
        'Open the Share menu and choose “Handoff to Claude Code…”',
        'Download the project as a .zip and email it',
      ],
      answer: 2,
      explain:
        '“Handoff to Claude Code…” sits in the Share menu’s export options. It is the bridge between the two tools, so the speakers advised finding it before you start building.',
    },
    {
      q: 'You committed your changes, but your teammate still can’t see them on GitHub. Why?',
      options: [
        'A commit saves a snapshot locally. You still need to push it to GitHub.',
        'Commits are only visible after Vercel deploys them',
        'You need to fork the repo first',
        'Commits are private until someone merges them',
      ],
      answer: 0,
      explain:
        'Commit saves a snapshot with a short note on your computer, not on GitHub. Push sends those commits up so the online copy is up to date.',
    },
    {
      q: 'What is the difference between GitHub and Vercel?',
      options: [
        'They do the same thing; Vercel is just faster',
        'GitHub hosts the live website; Vercel stores the code',
        'GitHub stores your code and its versions; Vercel builds it and hosts it at a public link',
        'GitHub is for teams; Vercel is for solo projects',
      ],
      answer: 2,
      explain:
        'GitHub stores every file and every version, but nothing there is a website yet. Vercel reads the repo, builds the site and hosts it at a public link that updates every time you push.',
    },
    {
      q: 'After you log in, what is the token your browser receives?',
      options: [
        'A permanent copy of your password',
        'A temporary “sticker” that tells the site who you are on every request, and expires on its own',
        'A new row in the user table',
        'A preview link for your pull request',
      ],
      answer: 1,
      explain:
        'If your email and password match the user table, the site hands your browser a token. The browser shows it on every request so you are not asked for your password on every click. Logging out throws it away.',
    },
  ],

  /* ---------- 2. Matching game ---------- */
  matching: [
    { term: 'Fork', def: 'Make your own copy of someone else’s repo on your GitHub account, without affecting the original' },
    { term: 'Clone', def: 'Copy a repo from GitHub down onto your computer to edit the files locally' },
    { term: 'Commit', def: 'Save a snapshot of your changes with a short note. It stays local, not on GitHub' },
    { term: 'Push', def: 'Send the commits saved on your computer up to GitHub' },
    { term: 'Pull Request', def: 'Propose your changes and ask teammates to review them before they join the main project' },
    { term: 'Merge', def: 'Approve the changes from a pull request and combine them into the main version' },
  ],

  /* ---------- 3. True / false speed challenge ---------- */
  trueFalse: [
    { s: 'Committing your changes automatically uploads them to GitHub.', a: false, explain: 'A commit is saved locally. You need to push it.' },
    { s: 'A fork is your own copy of someone else’s repo on your GitHub account.', a: true, explain: 'You can change a fork without affecting the original.' },
    { s: 'Pushing to a branch waits for a teammate’s approval before changes go live.', a: false, explain: 'Push is a direct action: no waiting, no review.' },
    { s: 'With Vercel connected, every pull request gets its own preview link.', a: true, explain: 'Your team can see changes before merging them.' },
    { s: 'After connecting Vercel, you upload your files manually after each change.', a: false, explain: 'Every push triggers an automatic rebuild. You never upload again.' },
    { s: 'When you sign up, the user table stores a scrambled version of your password.', a: true, explain: 'The user table keeps your email and a scrambled password.' },
    { s: 'Logging out throws your token away.', a: true, explain: 'The site stops recognising you until you log in again.' },
    { s: 'A website made only of its own files can show live data like today’s weather.', a: false, explain: 'It only knows its own files: whatever you typed in the code.' },
    { s: 'Supabase is an open-source backend-as-a-service (BaaS) platform.', a: true, explain: 'It provides authentication, verification and a database.' },
    { s: 'styles.css controls what happens when someone clicks a button.', a: false, explain: 'Behaviour lives in script.js. styles.css is the look.' },
    { s: 'Claude Code is an agentic, terminal-based coding system.', a: true, explain: 'It reads codebases, runs shell commands and debugs failures.' },
    { s: 'Logging in is just an API call.', a: true, explain: 'Your site sends a request to another computer and gets an answer back.' },
  ],

  /* ---------- 4. Scenario-based decisions ---------- */
  scenarios: [
    {
      title: 'The team project',
      situation:
        'You are adding a new feature to a classmate’s project. She wants to check your changes before anything lands in the main version.',
      options: [
        { text: 'Push straight to the main branch', correct: false, feedback: 'A push goes live immediately with no review. That skips the check she asked for.' },
        { text: 'Open a pull request so she can review, comment and approve', correct: true, feedback: 'Right. Pull requests are for team work or contributing to someone else’s project. Once approved, it is merged.' },
        { text: 'Email her a .zip of your files', correct: false, feedback: 'That loses the history and the review discussion that GitHub gives you.' },
      ],
    },
    {
      title: 'Solo sprint',
      situation: 'You are working alone on your own branch and you are confident in your changes. You want them on GitHub now.',
      options: [
        { text: 'Push your commits', correct: true, feedback: 'Correct. Push is the right tool when working solo or on your own branch.' },
        { text: 'Open a pull request and wait for reviewers', correct: false, feedback: 'Possible, but there is no one to review. Pull requests are for team work.' },
        { text: 'Fork your own repo first', correct: false, feedback: 'A fork copies someone else’s repo. You already own this one.' },
      ],
    },
    {
      title: 'Going live',
      situation: 'Your code is on GitHub. You want a public link that updates by itself every time you push.',
      options: [
        { text: 'Re-upload the files to a host after every change', correct: false, feedback: 'That works, but you would be doing it by hand forever.' },
        { text: 'Sign in to Vercel with GitHub, New Project → Import Git Repository → Deploy', correct: true, feedback: 'Yes. Vercel then watches the repo and rebuilds your live site on every push.' },
        { text: 'Make the repository public; GitHub turns it into a website', correct: false, feedback: 'A public repo is shared code, but nothing on GitHub is a website yet. Vercel builds it.' },
      ],
    },
    {
      title: 'The hackathon rule',
      situation:
        'The brief says: “Any form or data feature (e.g. sign-ups) must actually persist. A pretty front-end wired to nothing is disqualified.”',
      options: [
        { text: 'Add a backend with a database and authentication, such as Supabase', correct: true, feedback: 'Exactly. Without a backend, your site forgets everyone when they close the tab.' },
        { text: 'Make the sign-up button look more convincing in Claude Design', correct: false, feedback: 'That is the “pretty front-end wired to nothing” the brief disqualifies.' },
        { text: 'Deploy on Vercel; that saves the form data', correct: false, feedback: 'Vercel builds and hosts your site. Storing users needs a database.' },
      ],
    },
    {
      title: 'Make it orange',
      situation: 'Your main button should be orange instead of blue. Which file do you open?',
      options: [
        { text: 'index.html', correct: false, feedback: 'index.html holds the words and structure, like the button’s text.' },
        { text: 'styles.css', correct: true, feedback: 'Yes. styles.css is the look: colours, fonts, spacing, and how it changes on a phone.' },
        { text: 'script.js', correct: false, feedback: 'script.js is the behaviour: what happens on click, typing or submit.' },
      ],
    },
    {
      title: 'Better prompting',
      situation: 'You ask Claude Design for a course website. Which prompt follows the workshop’s advice?',
      options: [
        { text: '“Create a website for my course.”', correct: false, feedback: 'This was the workshop’s example of bad prompting: no audience, pages or style.' },
        { text: '“Create a modern website for my coding course with a homepage and lessons.”', correct: false, feedback: 'Better, but still on the “bad prompting” slide. It leaves out audience, design style and outputs.' },
        { text: 'A prompt stating role, goal, target audience, core pages, design style, key features and output required', correct: true, feedback: 'Right. The good example spelled out each of these, plus building it to expand later.' },
      ],
    },
  ],

  /* ---------- 5. Flashcards (optional) ---------- */
  flashcards: [
    { front: 'Repository (repo)', back: 'The one place on GitHub that stores all your project files and their history.' },
    { front: 'Three things GitHub lets you do', back: 'Store your project, share it (public repos anyone can learn from), and collaborate without overwriting each other’s code.' },
    { front: 'Push vs Pull Request', back: 'Push: uploads commits directly, no review. Pull request: proposes changes for teammates to discuss, approve or reject.' },
    { front: 'Vercel in three steps', back: 'Connect your GitHub repo once, deploy on every push, preview every pull request.' },
    { front: 'Claude Code', back: 'An agentic, terminal-based coding system: it reads whole codebases, runs shell commands and pipelines, and debugs failures.' },
    { front: 'Routines (Claude Code)', back: 'Repeated background workflows, e.g. “check this folder for errors every hour.”' },
    { front: 'Refactoring (Claude Code)', back: 'Cleaning up or reorganising code without changing what it does, e.g. renaming a variable everywhere.' },
    { front: 'Session context (Claude Code)', back: 'It keeps track of commands run, earlier errors, files changed and what you were trying to fix.' },
    { front: 'index.html · styles.css · script.js', back: 'Structure and words · the look · the behaviour.' },
    { front: 'Two things a plain site can’t do', back: 'It forgets everyone (no users or saved games), and it only knows its own files (no live data).' },
    { front: 'Sign up → Log in → Log out', back: 'New row in the user table → credentials checked, token issued → token thrown away.' },
    { front: 'Supabase', back: 'An open-source backend-as-a-service for authentication, verification and a database. Connects to GitHub, Vercel and Lovable, and shows usage statistics.' },
    { front: 'Deploying with tiiny.host', back: 'Ask Claude Code to zip all site files with index.html at the top level, then upload the zip.' },
    { front: 'Using Lovable instead?', back: 'Project → Settings → GitHub → Connect. Lovable creates the repo and keeps it in sync; skip to Vercel.' },
  ],
}

export default launchlab
