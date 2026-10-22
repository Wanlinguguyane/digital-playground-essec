# Digital Playground — The Guest Speaker Challenge

Interactive review games for every guest speaker session of the ESSEC Digital Platforms course.
React + Vite, no backend, no login. Progress is saved in the browser (`localStorage`).

## Run it locally

```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Deploy (GitHub → Vercel)

1. Create a new repository on github.com (green **New repository** button).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Digital Playground first version"
   git branch -M main
   git remote add origin <your repo URL>
   git push -u origin main
   ```
   (Or ask Claude Code: “Push this project to GitHub. Initialise a git repo, commit everything with a clear message, and push it to <repo URL>.”)
3. On vercel.com, sign in with GitHub → **New Project** → **Import Git Repository** → pick the repo → **Deploy**.
   Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
4. From then on, every push redeploys the site.

Need a single file instead (e.g. for tiiny.host)? Run `npm run build:single` and upload `dist-single/index.html`.

## Add or replace a guest speaker

All content lives in `src/data/speakers/`.

1. Copy `_template.js` to a new file, e.g. `session2.js`, and fill in the fields.
2. Open `src/data/speakers/index.js`, import your file and put it in place of `placeholder(2, 'blue')`.
3. Save. The tab, homepage card, all five games and progress tracking appear automatically.

Each speaker file has these game arrays. Leave one empty and that game is hidden:

| Field        | Shape                                                                 |
| ------------ | --------------------------------------------------------------------- |
| `quiz`       | `{ q, options: [..], answer: <index>, explain }` (5 recommended)       |
| `matching`   | `{ term, def }` (4–8 pairs)                                            |
| `trueFalse`  | `{ s, a: true/false, explain }`                                        |
| `scenarios`  | `{ title, situation, options: [{ text, correct, feedback }] }`         |
| `flashcards` | `{ front, back }`                                                      |

## Project structure

```
src/
  App.jsx                 top bar, tabs, hash navigation (#home, #launchlab, #results…)
  progress.jsx            localStorage progress store + score helpers
  util.js                 shuffle, verdict text, time formatting
  styles.css              design tokens (light + dark) and all styles
  components/
    Home.jsx              homepage: hero, progress summary, speaker cards
    SpeakerPage.jsx       reusable speaker template + placeholder version
    Results.jsx           scoreboard, activity log, reset
    games/                Quiz, Matching, TrueFalse, Scenarios, Flashcards, GameEnd
  data/speakers/
    launchlab.js          Session 1 content (from the LaunchLab workshop slides)
    _template.js          copy this for new speakers
    index.js              tab order + placeholders
```

## Notes

- Progress is per browser and per device. Clearing site data or using a private window resets it.
- Scores: each game keeps the best result. Flashcards are optional and not counted in points.
- Change the storage key in `src/progress.jsx` if you ever need to reset everyone's saved progress.
