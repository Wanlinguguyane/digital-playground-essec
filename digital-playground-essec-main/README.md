# Digital Playground — The Guest Speaker Challenge

**Six sessions. Six challenges. One digital journey.**

An interactive learning arcade for the ESSEC Business School (Singapore) **Digital Platforms** course. Each of the semester's six guest speaker sessions has its own tab with a playable game that consolidates what was taught.

| Tab | Session | Game | Mechanics |
|---|---|---|---|
| 01 — Vibe Coding | LaunchLab: Claude Design, Claude Code, GitHub, and Vercel | **Build & Launch** | Prompt evaluation, tool matching, workflow sequencing, debugging scenarios, launch log |
| 02 — AI Marketing Team | Building an AI Marketing Team (Nick Goh) | **AI Agency Simulator** | Staff the team, wire the handoff chain, validate a fictional brief, human-approval gate, claim and likeness guardrails |
| 03 — LinkedIn | Connect & Influence Through LinkedIn (Cindy Leong) | **LinkedIn Campaign Lab** | Campaign builder with a live plan panel and an end-of-game campaign evaluation |
| 04 — Cape.io | What we're seeing in 2026 and what is coming in 2027 (Vitaliy Nechaev) | **Future-Ready Marketing Challenge** | Part A career/business scenarios; Part B creative-versioning simulator with a live ad preview and product feed |
| 05 — TikTok | Inside TikTok: From Entertainment to Commerce* (Yinren Peh, 4 Dec 2026) | **From Scroll to Sale** | Four-stage funnel journey for a fictional serum: creator cards, draft phone previews, two-voice slider, shop/affiliate/livestream planning, hero-SKU sequencing, AI brand-safety, final campaign assessment |
| 06 — M+C Saatchi | Creativity and Performance Marketing in the Age of AI* (Shiva Grover & Melissa Yik) | **Escape the Sea of Sameness** — The Creative Performance Lab | Ad cards, AI-brief rewrite, insight and creator selection, KPI matching, S$30,000 budget allocation, metrics calculator, optimisation, lift testing, published Grab case studies, dashboard |

*Descriptive titles, not official lecture titles.

Each game has 12–13 scored challenges, instant feedback with a source reference (e.g. "Session 2 — PDF page 6"), partial credit on multi-part answers, personalised strengths/weaknesses, a review of missed answers and replay. The Results page shows best score per session, overall mastery, strengths, areas to improve, a reset option and an achievement once all six sessions are completed. All games are open from the start, in any order.

## Tech

- React 19 + Vite 8, no backend, no API keys, no paid services.
- Progress is saved in the browser's `localStorage` under `digital-playground:progress:v2`. The six-session update keeps the same key and schema, so scores already saved for Sessions 1–4 are kept; Sessions 5 and 6 start as "Not started". Session ids, totals and completion are derived from `src/data/sessions.js`. Corrupted data falls back to a clean state.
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
3. Unzip this project and copy all of its contents (including `.gitignore`) into the folder. Never add the TikTok transcript PDF to this folder.
4. Open GitHub Desktop. You will see the changed files. Write a summary such as `Add Sessions 5 and 6 (TikTok, M+C Saatchi Performance)` and click **Commit to main**.
5. Click **Push origin**. Vercel detects the push and rebuilds automatically — the URL `https://digital-playground-essec.vercel.app/` stays the same.
6. After about a minute, open the site and do a hard refresh (Cmd + Shift + R).

## Project structure

```
src/
  App.jsx                 navigation, Home, Results, Sources & credits
  components/Game.jsx      game shell: intro, progress, side panels, summary
  components/Challenge.jsx challenge types: mcq, multi, order, match, config, mix (slider),
                           numeric (metrics), budget (allocation); optional visual cards
  components/CreativePreview.jsx  Session 4 simulated ad + product feed
  data/session1-4.js       Sessions 1–4 content with PDF page references
  data/session5.js         Session 5 content, cited by transcript page/section (transcript NOT included)
  data/session6.js         Session 6 content, with source-type labels and public links
  data/sessions.js         session metadata
  lib/progress.js          scoring and localStorage persistence
```

## Academic note

Educational student project. Content is based on six ESSEC guest speaker sessions; statistics are attributed to the presentations and the sources they cite. Session 5 uses a private session transcript that is not published here; confidential figures and algorithm details are excluded. Session 6 draws on publicly available company resources, published campaign case studies and an independent student recap of the guest session; interactive scenarios are original educational simulations. Halden & Co., Northbeam, Lumo Buds, Seri Skin and Satu Eats are fictional. The Session 4–6 previews and dashboards are simulations. Not affiliated with or endorsed by any organisation mentioned.
