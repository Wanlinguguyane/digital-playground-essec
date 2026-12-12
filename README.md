# Digital Playground — The Guest Speaker Challenge

**Four sessions. Four challenges. One digital journey.**

An interactive learning arcade for the ESSEC Business School (Singapore) **Digital Platforms** course. Each of the semester's four guest speaker sessions has its own tab with a playable game that consolidates what was taught.

| Tab | Session | Game | Mechanics |
|---|---|---|---|
| 01 — Vibe Coding | LaunchLab: Claude Design, Claude Code, GitHub, and Vercel | **Build & Launch** | Prompt evaluation, tool matching, workflow sequencing, debugging scenarios, launch log |
| 02 — AI Marketing Team | Building an AI Marketing Team (Nick Goh) | **AI Agency Simulator** | Staff the team, wire the handoff chain, validate a fictional brief, human-approval gate, claim and likeness guardrails |
| 03 — LinkedIn | Connect & Influence Through LinkedIn (Cindy Leong) | **LinkedIn Campaign Lab** | Campaign builder with a live plan panel and an end-of-game campaign evaluation |
| 04 — Cape.io | What we're seeing in 2026 and what is coming in 2027 (Vitaliy Nechaev) | **Future-Ready Marketing Challenge** | Part A career/business scenarios; Part B creative-versioning simulator with a live ad preview and product feed |

Each game has 12–13 scored challenges, instant feedback with a source reference (e.g. "Session 2 — PDF page 6"), partial credit on multi-part answers, personalised strengths/weaknesses, a review of missed answers and replay. The Results page shows best score per session, overall mastery, strengths, areas to improve, a reset option and an achievement once all four sessions are completed.

## Tech

- React 19 + Vite 8, no backend, no API keys, no paid services.
- Progress is saved in the browser's `localStorage` under `digital-playground:progress:v2`. Data from the previous site version is ignored, and corrupted data falls back to a clean state.
- Hash routing (`#s1`, `#results`, …) so the site works on Vercel with no rewrite rules.
- Fonts (Inter, Space Grotesk) are bundled locally via Fontsource.

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Requires Node.js 20.19+ (Vercel's default Node version works).

## Deploy (replacing the old site, same URL)

Vercel settings stay as they are (Framework: **Vite**, Build command: `npm run build`, Output: `dist`).

1. In Finder, open your existing local clone `digital-playground-essec` (GitHub Desktop → Repository → Show in Finder). Press **Cmd + Shift + .** to show hidden files.
2. Delete everything in that folder **except the hidden `.git` folder**.
3. Unzip this project and copy all of its contents (including `.gitignore`) into the folder.
4. Open GitHub Desktop. You will see the changed files. Write a summary such as `Final version: four guest speaker games` and click **Commit to main**.
5. Click **Push origin**. Vercel detects the push and rebuilds automatically — the URL `https://digital-playground-essec.vercel.app/` stays the same.
6. After about a minute, open the site and do a hard refresh (Cmd + Shift + R).

## Project structure

```
src/
  App.jsx                 navigation, Home, Results, Sources & credits
  components/Game.jsx      game shell: intro, progress, side panels, summary
  components/Challenge.jsx challenge types: mcq, multi, order, match, config
  components/CreativePreview.jsx  Session 4 simulated ad + product feed
  data/session1-4.js       all challenge content with PDF page references
  data/sessions.js         session metadata
  lib/progress.js          scoring and localStorage persistence
```

## Academic note

Educational student project. Content is based on four ESSEC guest speaker presentations; statistics are attributed to the presentations and the sources they cite. Halden & Co., Northbeam and Lumo Buds are fictional. The Session 4 preview is a simulation, not a Cape.io integration. Not affiliated with or endorsed by any organisation mentioned.
