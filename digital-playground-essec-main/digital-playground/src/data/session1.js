// Session 1 — LaunchLab: Claude Design, Claude Code, GitHub, and Vercel
// Page references are actual PDF page numbers of "ESSEC Digital Platform Vibecoding 1.pdf".

const S = 'Session 1';

export const session1Challenges = [
  {
    id: 's1-prompt',
    stage: 'Idea',
    topic: 'Prompting',
    type: 'mcq',
    title: 'Write the brief for your AI designer',
    prompt:
      'You want Claude Design to create the front end of a course website. Which prompt will give you the strongest first result?',
    options: [
      { id: 'a', text: '"Create a website for my course."' },
      { id: 'b', text: '"Create a modern website for my coding course with a homepage and lessons."' },
      {
        id: 'c',
        text:
          'A prompt that sets a role, a goal, the target audience, the core pages, key features, a design style and the outputs you expect.',
      },
      { id: 'd', text: '"Make it look amazing — use your best judgment on everything."' },
    ],
    answer: 'c',
    explain:
      'The presentation contrasts two "bad" prompts — the first two options — with a structured prompt that spells out a role, goal, audience, required pages, key features, design style and expected output. Even the "modern website… with a homepage and lessons" version leaves the AI guessing about audience, structure and style.',
    ref: `${S} — PDF pages 5–6`,
  },
  {
    id: 's1-prompt-parts',
    stage: 'Idea',
    topic: 'Prompting',
    type: 'multi',
    title: 'Anatomy of a structured prompt',
    prompt: 'Select every element that appeared in the structured prompt example shown in class.',
    options: [
      { id: 'role', text: 'Role ("You are an expert educational web designer…")' },
      { id: 'audience', text: 'Target audience' },
      { id: 'pages', text: 'Core pages required' },
      { id: 'style', text: 'Design style' },
      { id: 'budget', text: 'Hosting budget' },
      { id: 'output', text: 'Output required (e.g. folder structure, reusable template)' },
      { id: 'competitor', text: "A competitor's source code to copy" },
    ],
    answer: ['role', 'audience', 'pages', 'style', 'output'],
    explain:
      'The example prompt combined Role, Goal, Target audience, Core pages, Key features, Design style and Output required. Neither a hosting budget nor a competitor\'s code was part of it.',
    ref: `${S} — PDF page 6`,
  },
  {
    id: 's1-tools',
    stage: 'Design',
    topic: 'Tool stack',
    type: 'match',
    title: 'Assemble your launch stack',
    prompt: 'Match each tool to the job it does in the LaunchLab workflow.',
    left: [
      { id: 'design', text: 'Claude Design' },
      { id: 'code', text: 'Claude Code' },
      { id: 'github', text: 'GitHub' },
      { id: 'vercel', text: 'Vercel' },
    ],
    right: [
      { id: 'r1', text: 'Builds the visual shell of the site from a description — no code needed' },
      { id: 'r2', text: 'Agentic system that reads the codebase, runs commands and turns the design into a working site' },
      { id: 'r3', text: 'Stores every project file and its history in a repository' },
      { id: 'r4', text: 'Reads the repository, builds the site and hosts it at a public link' },
    ],
    answer: { design: 'r1', code: 'r2', github: 'r3', vercel: 'r4' },
    explain:
      'Design the front end first in Claude Design, build it with Claude Code, store it in a GitHub repository, then let Vercel build and host it. As the slides put it, GitHub stores your code but nothing there is a website yet — Vercel turns it into one.',
    ref: `${S} — PDF pages 4, 8, 14 and 19`,
  },
  {
    id: 's1-handoff',
    stage: 'Design',
    topic: 'Tool stack',
    type: 'mcq',
    title: 'Cross the bridge',
    prompt: 'Your design is finished in Claude Design. How do you send it to Claude Code so it becomes a real, working site?',
    options: [
      { id: 'a', text: 'Take screenshots and upload them to GitHub' },
      { id: 'b', text: 'Use "Handoff to Claude Code…" in the export options of the Share menu' },
      { id: 'c', text: 'Deploy it on Vercel first, then import it into Claude Code' },
      { id: 'd', text: 'Copy the design into a pull request' },
    ],
    answer: 'b',
    explain:
      'The Share menu (top right) contains "Handoff to Claude Code…", described as the bridge between the two tools. The presenters advised locating it before you start, because it is easy to miss.',
    ref: `${S} — PDF page 7`,
  },
  {
    id: 's1-capabilities',
    stage: 'Build',
    topic: 'Claude Code',
    type: 'match',
    title: 'Give Claude Code the right instruction',
    prompt: 'Match each instruction to the Claude Code capability it uses.',
    left: [
      { id: 'routine', text: '"Check this folder for errors every hour."' },
      { id: 'refactor', text: '"Rename this variable everywhere it appears."' },
      { id: 'context', text: '"Which files did we change while fixing that bug earlier?"' },
    ],
    right: [
      { id: 'r1', text: 'Routines — repeated background workflows' },
      { id: 'r2', text: 'Refactoring — reorganise code without changing what it does' },
      { id: 'r3', text: 'Session context — remembers commands, errors and changed files' },
    ],
    answer: { routine: 'r1', refactor: 'r2', context: 'r3' },
    explain:
      'The slides group Claude Code\'s capabilities into Routines (scheduled or multi-step background tasks), Refactoring (renaming, cleaning and reorganising code without changing behaviour) and Session Context (keeping track of commands run, earlier errors, changed files and what you were trying to fix).',
    ref: `${S} — PDF page 11`,
  },
  {
    id: 's1-files',
    stage: 'Build',
    topic: 'Web fundamentals',
    type: 'match',
    title: 'Which file do you open?',
    prompt: 'Your main button needs three fixes. Match each fix to the file you would open.',
    left: [
      { id: 'text', text: 'Change the text on the button' },
      { id: 'colour', text: 'Make the button orange' },
      { id: 'click', text: 'Make something happen when it is clicked' },
    ],
    right: [
      { id: 'html', text: 'index.html — words and structure' },
      { id: 'css', text: 'styles.css — colours, fonts, spacing, layout on phone vs laptop' },
      { id: 'js', text: 'script.js — behaviour when someone clicks, types or submits' },
    ],
    answer: { text: 'html', colour: 'css', click: 'js' },
    explain:
      'These are the exact three questions from the "Some File Types To Remember" slide: HTML holds content and structure, CSS holds the look, and JavaScript holds behaviour.',
    ref: `${S} — PDF page 24`,
  },
  {
    id: 's1-fork',
    stage: 'Store',
    topic: 'GitHub',
    type: 'match',
    title: 'Speak Git',
    prompt: 'Match each situation to the GitHub term the presentation used for it.',
    left: [
      { id: 'fork', text: 'Make your own copy of a classmate\'s repo on your GitHub account, to change it without affecting theirs' },
      { id: 'clone', text: 'Copy a repo from GitHub down onto your laptop to edit the files locally' },
      { id: 'pr', text: 'Propose your changes and ask teammates to review them first' },
      { id: 'merge', text: 'Approve reviewed changes and combine them into the main version' },
    ],
    right: [
      { id: 'r1', text: 'Fork' },
      { id: 'r2', text: 'Clone' },
      { id: 'r3', text: 'Pull request' },
      { id: 'r4', text: 'Merge' },
    ],
    answer: { fork: 'r1', clone: 'r2', pr: 'r3', merge: 'r4' },
    explain:
      'The key-terms slide groups these as "grab an existing project" (fork, clone) and "combine work with a team" (pull request, merge). Commit and push, the "save and upload" pair, are tested separately.',
    ref: `${S} — PDF page 15`,
  },
  {
    id: 's1-git-order',
    stage: 'Store',
    topic: 'GitHub',
    type: 'order',
    title: 'From laptop to live site',
    prompt: 'Put these steps in order, from getting a project onto your computer to seeing your change live.',
    items: [
      { id: 'clone', text: 'Clone the repository to your computer' },
      { id: 'edit', text: 'Edit the files locally' },
      { id: 'commit', text: 'Commit — save a snapshot with a short message' },
      { id: 'push', text: 'Push — send your commits up to GitHub' },
      { id: 'vercel', text: 'Vercel detects the push and rebuilds the live site' },
    ],
    explain:
      'Clone copies the repo down; a commit is a local snapshot; a push sends commits to GitHub; and once the repo is connected, every push makes Vercel rebuild and update the live site automatically.',
    ref: `${S} — PDF pages 15–16, 19 and 21`,
  },
  {
    id: 's1-debug-commit',
    stage: 'Store',
    topic: 'GitHub',
    type: 'mcq',
    title: 'Debug: "my change never went live"',
    prompt:
      'You committed your changes in GitHub Desktop an hour ago, but the GitHub website shows the old files and your Vercel site has not changed. What is the most likely cause?',
    options: [
      { id: 'a', text: 'Vercel only rebuilds once a day' },
      { id: 'b', text: 'A commit is saved locally — you still need to push it to GitHub' },
      { id: 'c', text: 'You need to fork your own repository first' },
      { id: 'd', text: 'Commits can only be made from the terminal' },
    ],
    answer: 'b',
    explain:
      'The key terms slide is explicit: a commit saves a snapshot locally and NOT on GitHub. Only a push updates the online copy — and it is the push that triggers Vercel\'s automatic rebuild.',
    ref: `${S} — PDF page 15`,
  },
  {
    id: 's1-preview',
    stage: 'Deploy',
    topic: 'Vercel',
    type: 'mcq',
    title: 'Show the team before you merge',
    prompt:
      'You are working with two classmates. You want them to see your redesign on a real URL before it replaces the main site. What does the workflow offer?',
    options: [
      { id: 'a', text: 'Push straight to main — changes go live immediately so they can check the live site' },
      { id: 'b', text: 'Open a pull request: teammates review it, and Vercel gives it its own preview link' },
      { id: 'c', text: 'Zip the files and email them' },
      { id: 'd', text: 'Create a new Vercel project for every change' },
    ],
    answer: 'b',
    explain:
      'A push goes live with no review; a pull request asks teammates to review before merging. Vercel gives every pull request its own preview link, so the team can see changes before they are merged.',
    ref: `${S} — PDF pages 18–19 and 21`,
  },
  {
    id: 's1-backend',
    stage: 'Back-end',
    topic: 'Back-end',
    type: 'mcq',
    title: 'Your Wordle clone has amnesia',
    prompt:
      'Players of your Wordle-style game want to log in and keep their saved games across devices. What does your site need?',
    options: [
      { id: 'a', text: 'A bigger styles.css file' },
      { id: 'b', text: 'More commits on GitHub' },
      { id: 'c', text: 'A back-end with authentication and a user database — for example Supabase' },
      { id: 'd', text: 'A Vercel preview link' },
    ],
    answer: 'c',
    explain:
      'A front-end-only site "forgets everyone": close the tab and it no longer knows who you were, so it cannot track users or saved games. Supabase, presented as a backend-as-a-service, provides authentication, verification and a database for users.',
    ref: `${S} — PDF pages 26 and 28`,
  },
  {
    id: 's1-token',
    stage: 'Back-end',
    topic: 'Back-end',
    type: 'mcq',
    title: 'What is that token?',
    prompt: 'After a successful log-in, the site hands your browser a token. What is it?',
    options: [
      { id: 'a', text: 'Your password, stored in the browser' },
      { id: 'b', text: 'A temporary proof of identity your browser shows on every request; it expires, and logging out throws it away' },
      { id: 'c', text: 'A permanent account number that never changes' },
      { id: 'd', text: 'A payment credit used to unlock premium features' },
    ],
    answer: 'b',
    explain:
      'The slides describe a token as a temporary "sticker" saying who you are, shown on every request so the site does not ask for your password on each click. It expires on its own; logging out discards it. Sign-up, log-in and log-out are all requests to another computer — logging in is just an API call.',
    ref: `${S} — PDF page 27`,
  },
];
