# Final audit — Sessions 5 and 6 (19 December 2026)

Basis key: **T** = stated in the Session 5 transcript · **R** = theme in the independent student recap (secondary) · **C** = official M+C Saatchi Performance page · **CS** = published case study (agency-reported figures) · **G** = general marketing principle · **F** = fictional scenario built to apply the principle. All question wording, scenarios, options and explanations are original; no sentence is copied from the transcript, the recap or the company pages.

## Session 5 — From Scroll to Sale (14 challenges)

| # | Challenge | Stage | Basis | Transcript | Audit result |
|---|---|---|---|---|---|
| 1 | One loop, not three silos | Discovery | T + F | p.1 §1, p.2 §3, p.3 §4–5, p.6 §8 | Supported. **Fixed:** added mobile-first region and evolution from music/dance to communities (were uncovered) |
| 2 | Which draft is made for the feed? | Discovery | T + F | p.2 §3, p.3 §4, p.6 §9 | **Fixed:** "the brand must be consistent" → "you need to be consistent" (exact meaning of transcript) |
| 3 | A sound is trending this week | Discovery | T + F | p.6–7 §9 | Supported (creators spot trends first; playbooks made brands alike) |
| 4 | Pick the creator for the job | Consideration | T + F | p.4–5 §6 | **Fixed:** "see how they use the product" was a student's point; now attributed as a class remark the speaker agreed with |
| 5 | Storytime or product description? | Consideration | T | p.5 §7 | Supported (skincare = higher-involvement example is the speaker's) |
| 6 | Set the two-voice mix | Consideration | T + F | p.6 §8, p.7 §10 | Supported; 70/30 framed as contextual guidance, 60–80% full credit |
| 7 | Write the creator brief | Consideration | T | p.5 §6, p.7 §10 | Supported; notes the small-creator exception |
| 8 | Make the case for TikTok Shop | Purchase | T | p.7 §9, p.8 §11 | Supported; no ranking or CPA figure used |
| 9 | Speak social commerce | Purchase | T | p.9 §12 | Supported; Nivea ROAS figure excluded |
| 10 | Plan the launch livestream | Purchase | T + F | p.8 §11, p.9 §12 | Supported (showroom demo, Anessa) |
| 11 | Plan the shopping calendar | Advocacy & growth | T | p.9 §12 | **New:** seasonal events / culturally relevant moments were required but uncovered |
| 12 | Grow a hero SKU | Advocacy & growth | T + F | p.9 §12 | **Fixed ambiguity:** the "pipeline" step could be read as coming before bundling; now explicitly "when demand fades after a few months" |
| 13 | Learn from the cases | Advocacy & growth | T | p.7–8 §10, p.9 §12 | Supported; no results (e.g. entry counts) quoted |
| 14 | Use AI without breaking trust | Advocacy & growth | T + F | p.10 §13, p.11 §14 | **Fixed:** added AI asset matching in delivery (was uncovered). L'Oréal described as the speaker's account |

Confidentiality check: no audience figures, user numbers, DAU/MAU or time-spent claims, no description of how the recommendation algorithm works internally, no [unclear] passage, no students' or host's names, no survey percentages, no market rankings. The internal docs were also cleaned of a phrase that described the algorithm. The transcript is not in the repository or the build, and `.gitignore` blocks `*.pdf` and `*transcript*`.

## Session 6 — Escape the Sea of Sameness (13 challenges)

| # | Challenge | Stage | Basis | Source | Audit result |
|---|---|---|---|---|---|
| 1 | Spot the sea of sameness | Discover | R + F | Recap | Supported; competitor ads are original fictional cards |
| 2 | Find the human insight | Discover | R + G + F | Recap (human insight, customer language) | Supported; insight is fictional and labelled |
| 3 | Improve the AI brief | Discover | R + F | Recap (AI only as good as inputs) | Supported; brand line and icon fictional |
| 4 | Diversify for real | Plan | R + G + F | Recap (creative diversification) | Supported |
| 5 | Choose a creator | Plan | R + G + F | Recap (creators: real face, trusted audience) | Supported |
| 6 | Match objective to KPI | Plan | G | — | Supported |
| 7 | Creative meets the algorithm | Launch | R + G | Recap | Supported; explicitly says targeting controls, budget and brand safety remain the marketer's job |
| 8 | Build the media mix | Launch | G + C | Singapore page (Plan/Launch) | Supported |
| 9 | Allocate the launch budget | Launch | F | Disclosed fictional assumptions | Supported; cannot exceed S$30,000; all-in-one-channel scores 0; no conversions predicted |
| 10 | Read the dashboard | Optimise | G + F | — | **Fixed:** CAC added as a calculated field (was explained but never tested) |
| 11 | Which ad gets the budget? | Optimise | G + F | — | **Fixed:** correct option gave away the CPA figures; now neutral wording, maths in feedback |
| 12 | Is it really working? | Scale | G + C | Singapore page (Scale) | Supported |
| 13 | Learn from published Singapore cases | Scale | CS | Three case-study pages | Supported; Advance Booking "1 million users" corrected to "opened the Grab app", as the case page states; not attributed to the lecture |

Not attributed to the speakers: any case study, figure or quotation. The lecture date and official title are not given. Shiva Grover's role is given only as "Strategy". The homepage cards now mark both new session titles as "descriptive title".

### Calculation check (fictional week-1 data)

| Metric | Formula | Result |
|---|---|---|
| CTR | 10,000 ÷ 500,000 × 100 | 2% |
| CPC | 6,000 ÷ 10,000 | S$0.60 |
| Advertising CPA | 6,000 ÷ 300 | S$20 |
| ROAS | 18,000 ÷ 6,000 | 3× |
| CAC | (6,000 + 3,000) ÷ 300 | S$30 |
| Ad A / Ad B CPA (challenge 11) | 1,500 ÷ 40 / 1,500 ÷ 75 | S$37.50 / S$20 |

The answers are hard-coded in the data, and the dashboard tiles compute the same values from `campaignData`.

## Sessions 1–4 preservation

Diff against the uploaded ZIP: `session1–4.js`, `CreativePreview.jsx`, `index.html`, `vite.config.js` and the package files are byte-identical. Changes to shared components are additive only (new types, panels, styles); the Session 3 evaluation grid still uses its original `planSlots`.

## Tests actually performed

- `npm run build`: no errors.
- Node data check, all 76 challenges: unique ids, valid stages, all fields present, perfect answer = 100%; partial-credit edge cases for slider, budget and metrics.
- Playwright on the production build (headless Chrome), desktop:
  - migration from seeded four-session scores (4/6, 50%)
  - all-wrong and all-right runs of Sessions 5–6 (0% / 100%)
  - Sessions 1–3 at 100%; Session 4 at 87%, because the script leaves its configurator at its defaults
  - 6/6 with the achievement; persistence after refresh; reset with confirmation
  - no console or page errors
- Mobile at 360 px: every page and every challenge of all six games, before and after answering, checked for horizontal overflow. One overflow was found (budget rows, 8 px) and fixed.

## Still needs manual verification

- Safari on Mac and iPhone, and an iPad (tablet layout).
- Keyboard-only and screen-reader play-through, especially the slider, budget and number fields.
- That the descriptive titles and speaker roles are acceptable to your professor.
- The Vercel deployment after you push.
- That the external links still open (they were checked on 19 December 2026).
