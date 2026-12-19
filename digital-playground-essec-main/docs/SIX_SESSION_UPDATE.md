# Six-session update — changes, sources and testing

Update date: 19 December 2026. Adds Session 5 (TikTok) and Session 6 (M+C Saatchi Performance) to the existing four-session site. Sessions 1–4 content, design and games are unchanged.

## 1. Summary of changes

- Two new games: **From Scroll to Sale** (Session 5, pink accent, 14 challenges) and **Escape the Sea of Sameness — The Creative Performance Lab** (Session 6, teal accent, 13 challenges).
- Three new reusable challenge types: `mix` (slider with partial credit), `numeric` (calculated answers with tolerance) and `budget` (allocation that can never exceed the budget, scored against disclosed rules). Optional visual `cards` (creator cards, draft phone previews, ad cards) can sit above any question.
- New side panels: a vertical phone preview that builds up through the funnel (Session 5) and a client file, distinctiveness meter and fictional KPI dashboard (Session 6).
- The end-of-game evaluation grid is now data-driven (`evalSlots`) and used by Sessions 3, 5 and 6.
- Clickable source links in feedback and in the missed-answer review; a source-type key on the Session 6 intro.
- Homepage: six cards in a 3 / 2 / 1-column grid (desktop / tablet / mobile), challenge count and estimated time on every card, new tagline, "play in any order" note. Navigation: two new tabs (the existing scrollable menu handles the extra width on small screens).
- Results, completion, mastery, achievement and "all sessions done" logic are derived from the session list — no hard-coded 4 or 6 remain.
- Sources & credits page: Session 5 and Session 6 source notes, public links, non-endorsement list extended (TikTok, ByteDance, M+C Saatchi Performance, Grab).
- `.gitignore` added (also blocks `*.pdf` and `*transcript*`).

### Progress migration

The localStorage key (`digital-playground:progress:v2`) and schema are unchanged, so existing scores for Sessions 1–4 load as before. Session ids are now read from `sessions.js`; Sessions 5 and 6 simply have no entry until played and show "Not started". Mastery = average best score across all six sessions (unplayed = 0%), so a visitor with four completed sessions will see their mastery recalculated out of six. Reset (with confirmation) clears all six.

## 2. Modified and new files

| File | Status |
|---|---|
| `src/data/session5.js` | new |
| `src/data/session6.js` | new |
| `docs/SIX_SESSION_UPDATE.md` | new |
| `.gitignore` | new |
| `src/data/sessions.js` | modified — Sessions 5–6 metadata, `minutesFor` |
| `src/lib/progress.js` | modified — derived session ids, `allDone`, scoring for mix/numeric/budget |
| `src/components/Challenge.jsx` | modified — Cards, Mix, Numeric, Budget, SourceLinks |
| `src/components/Game.jsx` | modified — Session 5/6 side panels, generic evaluation, subtitle, source note |
| `src/App.jsx` | modified — six-session copy, counts, cards, results, credits |
| `src/styles.css` | modified — pink/teal accents, grid, new components |
| `README.md` | modified |

Not touched: Sessions 1–4 data, `CreativePreview.jsx`, `main.jsx`, `index.html`, `vite.config.js`, `package.json`, `package-lock.json` (no new dependencies).

Unused files found in the repository (left in place, not imported by the app): `src/progress.jsx`, `src/util.js`, `src/components/{Home,Results,SpeakerPage}.jsx`, `src/components/games/*`, `src/data/speakers/*`, and an older duplicate copy of the project in `digital-playground/`. They are from an earlier version and can be deleted later if you wish; they do not affect the build.

## 3. Academic source verification

### Session 5 — transcript (primary source)

Every challenge cites transcript page and section (e.g. "p. 9 (§12)"). The transcript is not in the repository, the build or any asset.

| # | Challenge | Stage | Transcript |
|---|---|---|---|
| 1 | One loop, not three silos | Discovery | p. 1 §1, p. 2 §3, p. 6 §8 |
| 2 | Which draft is made for the feed? | Discovery | p. 2 §3, p. 3 §4, p. 6 §9 |
| 3 | A sound is trending this week | Discovery | p. 6–7 §9 |
| 4 | Pick the creator for the job | Consideration | p. 4–5 §6, p. 5 §8 |
| 5 | Storytime or product description? | Consideration | p. 5 §7 |
| 6 | Set the two-voice mix (slider) | Consideration | p. 6 §8, p. 7 §10 |
| 7 | Write the creator brief | Consideration | p. 5 §6, p. 7 §10 |
| 8 | Make the case for TikTok Shop | Purchase | p. 7 §9, p. 8 §11 |
| 9 | Speak social commerce | Purchase | p. 9 §12 |
| 10 | Plan the launch livestream | Purchase | p. 8 §11, p. 9 §12 |
| 11 | Grow a hero SKU | Advocacy & growth | p. 9 §12 |
| 12 | Learn from the cases (Pocky, Maybelline, Prime Video, Anessa) | Advocacy & growth | p. 7–8 §10, p. 9 §12 |
| 13 | Use AI without breaking trust (incl. L'Oréal, as the speaker described it) | Advocacy & growth | p. 10 §13, p. 11 §14 |

Deliberately excluded: the audience figures marked confidential (§5), the speaker's remarks on the internal workings of the recommendation algorithm, the [unclear] user figure, platform rankings (e-commerce position), consumer-survey percentages, the Nivea ROAS figure and the Prime Video entry count, student names and classroom exchanges. The 70/30 ratio is presented as contextual guidance discussed in the lecture, not a rule. "Inside TikTok: From Entertainment to Commerce" is labelled a descriptive title.

### Session 6 — public sources (checked 19 December 2026)

| Claim used | Source | Type |
|---|---|---|
| Sea of sameness; creativity as targeting in automated broad-audience campaigns; creative diversification; creators add a real face, voice and trusted audience; AI only as good as its inputs (human insight, brand codes, first-party data, customer language) | Independent student recap (advisorgeo.com). It states that the speakers' remarks are paraphrased from the author's notes and that its examples are the author's own — none were used | Secondary |
| Melissa Yik — Country Director, Singapore (announcement dated 3 Nov 2022) | mcsaatchiperformance.com/news/two-senior-execs-elevated-in-apac/ | Company |
| Shiva Grover — "Strategy" (conservative role; a more senior title in third-party sources was not used) | Recap + user brief | Secondary |
| Founded 2006, part of M+C Saatchi Group since 2010 | mcsaatchiperformance.com/about-us/ | Company |
| Discover → Plan → Launch → Optimise → Scale | mcsaatchiperformance.com/singapore/ | Company |
| GrabPayLater: 2 Apr–30 Jun 2024; 1M+ gameplays; 40% play rate; 48% lower CPC; playable ad, influencers/TikTok, Meta | Case study page | Case (agency-reported) |
| Grab Advance Booking: 1M unique users; 2.1% conversion rate; 28% lower cost per GrabCar booking; YouTube/CTV, Meta/TikTok, travel platforms, retargeting | Case study page. Note: the page reports 1M users who *opened the app* | Case (agency-reported) |
| GrabFood Internet Hawker Centre: 50 hawker centres; 65% sales increase for stall owners; 35.7% online VTR; DOOH near HDB estates and hawker centres; three video perspectives | Case study page | Case (agency-reported) |
| CTR, CPC, CPA, ROAS, CAC ≠ CPA, attributed ≠ incremental, lift tests, KPI–objective fit, channel roles | General principles | General |
| Satu Eats, all campaign data, budget assumptions, ad and creator cards | Original | Simulation |

The case studies are explicitly not claimed to have been presented in the lecture. No speaker quotation, lecture date or official title is given. The performance-marketing page link was supplied in the brief and is listed in credits; its content was not used for any specific claim.

## 4. Technical testing report (performed in this environment)

- `npm install` and `npm run build` (Vite 8) succeed with no errors.
- Data check (Node script): every challenge in all six sessions has a unique id, a valid stage, title, prompt, explanation, source and topic; a perfect answer scores exactly 1 for all 76 challenges.
- Edge cases: budget all-in-search = 0, balanced split = 1; slider 70% = 1, 50% or 85% = 0.5, 30% = 0; metrics accept "2.0", ".60" and decimal commas.
- Automated browser run (Playwright, headless Chrome, production build):
  - Seeded four-session progress (80/90/70/60) → home shows 4/6 completed, 50% mastery, Sessions 5–6 "Not started" (migration preserved).
  - Sessions 5 and 6 played all-wrong (0%) and all-correct (100%); best score kept.
  - Sessions 1–3 replayed at 100%; Session 4 at 87% (its configurator was left at default values by the script — expected).
  - Results: 6/6, achievement shown; state survives a page refresh; reset with confirmation empties all six.
  - No console or page errors during the run.
  - Screenshots checked at 1300 px desktop and 390 px mobile.
- Source check: grep of `src/` for confidential figures, algorithm terms and excluded statistics returned nothing in the new content; no PDF or transcript file in the project.

Not tested here: real Safari/iOS devices, screen readers, tablet hardware, and the Vercel deployment itself.
See docs/FINAL_AUDIT_S5_S6.md for the final question-by-question audit (supersedes the Session 5/6 tables above).
