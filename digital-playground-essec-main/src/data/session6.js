// Session 6 — Creativity and Performance Marketing in the Age of AI (Melissa Yik & Shiva Grover, M+C Saatchi Performance)
// No slides or notes from the session were available. Sources, by type:
//   [Recap]   themes identified in an independent student recap of the ESSEC guest lecture (secondary source)
//   [Company] verified information published by M+C Saatchi Performance
//   [Case]    published campaign case studies — figures are historical results reported by the agency;
//             they are NOT claimed to have been presented during the ESSEC lecture
//   [General] general digital-marketing principles
//   [Sim]     fictional educational simulation
// "Satu Eats" and all campaign data below are FICTIONAL. No speaker quotation is used or invented.

export const LINKS = {
  recap: { label: 'Independent student recap of the guest session (secondary source)', url: 'https://www.advisorgeo.com/guest-speakers/mc-saatchi-performance-ai-sea-of-sameness.html' },
  singapore: { label: 'M+C Saatchi Performance — Singapore', url: 'https://www.mcsaatchiperformance.com/singapore/' },
  about: { label: 'M+C Saatchi Performance — About us', url: 'https://www.mcsaatchiperformance.com/about-us/' },
  perf: { label: 'M+C Saatchi Performance — Performance marketing', url: 'https://www.mcsaatchiperformance.com/what-we-do/performance-marketing/' },
  melissa: { label: 'M+C Saatchi Performance — Melissa Yik appointment (Nov 2022)', url: 'https://www.mcsaatchiperformance.com/news/two-senior-execs-elevated-in-apac/' },
  paylater: { label: 'Case study — GrabPayLater gamification (agency-reported)', url: 'https://www.mcsaatchiperformance.com/case-studies/grabpaylater-bnpl-gamification-singapore/' },
  advance: { label: 'Case study — Grab Transport Advance Booking (agency-reported)', url: 'https://www.mcsaatchiperformance.com/case-studies/driving-awareness-conversions-for-grab-transports-advance-booking-feature/' },
  hawker: { label: 'Case study — GrabFood Internet Hawker Centre (agency-reported)', url: 'https://www.mcsaatchiperformance.com/case-studies/case-study-grabfoods-internet-hawker-centre/' },
  group: { label: 'M+C Saatchi Group', url: 'https://mcsaatchi.com/' },
};

export const clientFile = {
  client: 'Satu Eats',
  product: 'Food delivery app launching in Singapore',
  goal: 'Acquire first-time customers who place an order',
  problem: 'Competitors run near-identical AI-generated ads',
  note: 'Fictional client created for this game.',
};

// Agency approach published on the Singapore website (Discover → Plan → Launch → Optimise → Scale).
export const labStages = ['Discover', 'Plan', 'Launch', 'Optimise', 'Scale'];

// Fictional campaign data for the metrics challenge and the dashboard.
export const campaignData = { spend: 6000, impressions: 500000, clicks: 10000, customers: 300, revenue: 18000, otherCosts: 3000 };

const R = '[Recap] Theme from the independent student recap of the guest session';
const G = '[General] Digital-marketing principle';
const SIM = '[Sim] Fictional simulation';

const rawChallenges = [
  /* ---------------- Discover ---------------- */
  {
    id: 's6-sameness',
    stage: 'Discover',
    topic: 'Sea of sameness',
    type: 'mcq',
    title: 'Spot the sea of sameness',
    prompt: 'These are three competitors’ current ads (fictional). Why are ads like these likely to struggle?',
    cards: {
      kind: 'ads',
      items: [
        { tag: 'Competitor 1', title: 'Delicious food, delivered fast.', body: 'Glossy bowl of noodles on a wooden table. “Order now!”', look: 'generic' },
        { tag: 'Competitor 2', title: 'Your favourite meals, at your door.', body: 'Glossy bowl of rice on a wooden table. “Order today!”', look: 'generic' },
        { tag: 'Competitor 3', title: 'Craving something tasty? We deliver.', body: 'Glossy burger on a wooden table. “Download now!”', look: 'generic' },
      ],
    },
    options: [
      { id: 'a', text: 'They are too short — longer copy would fix it' },
      { id: 'b', text: 'Built from similar tools, prompts and generic inputs, they converge on the same promises and visuals, so nothing tells viewers which brand is which' },
      { id: 'c', text: 'AI-generated ads are banned on most platforms' },
      { id: 'd', text: 'They use food images — food ads should never show food' },
    ],
    answer: 'b',
    explain:
      'The "sea of sameness": when every brand uses the same AI tools with generic inputs, taglines, visuals and tone of voice converge, and standing out becomes rare. Efficiency in producing ads does not by itself create differentiation.',
    ref: R,
    links: ['recap'],
    plan: 'Generic ads diagnosed',
  },
  {
    id: 's6-insight',
    stage: 'Discover',
    topic: 'Human insight',
    type: 'mcq',
    title: 'Find the human insight',
    prompt: 'Which of these is a useful consumer insight for Satu Eats, rather than a description or a market fact? (All are fictional.)',
    options: [
      { id: 'a', text: 'Singapore residents aged 25–34 who own a smartphone' },
      { id: 'b', text: 'People like convenient food' },
      { id: 'c', text: 'Night-shift nurses finish when nearby hawker stalls have closed, so they settle for vending-machine snacks — they want a proper hot meal that arrives before their break ends' },
      { id: 'd', text: 'The food delivery market is competitive' },
    ],
    answer: 'c',
    explain:
      'A demographic tells you who; an insight tells you why — a specific need, tension and context in the customer’s own terms. It is the kind of input competitors cannot copy from the same prompt, and it gives both creative teams and AI tools something distinctive to work from.',
    ref: `${R}; ${G}`,
    links: ['recap'],
    plan: 'Night-shift insight',
  },
  {
    id: 's6-brief',
    stage: 'Discover',
    topic: 'Quality of AI inputs',
    type: 'mcq',
    title: 'Improve the AI brief',
    prompt: 'A junior colleague wrote the prompt below. Which revision will give the AI tool the best chance of producing distinctive work?',
    context: {
      label: 'Original prompt',
      lines: ['“Create a fun ad for a food delivery app. Make it eye-catching.”'],
    },
    options: [
      { id: 'a', text: '“Create a REALLY fun, VERY eye-catching ad for a food delivery app. Use bright colours.”' },
      { id: 'b', text: '“Copy the style of the market leader’s latest ad.”' },
      { id: 'c', text: '“Objective: first orders from night-shift workers. Insight: stalls are closed when their shift ends. Context: Singapore hospitals, 2 a.m. breaks. Brand voice: warm, a bit cheeky. Must use: our orange bowl icon and ‘Makan anytime’ line. Use phrases from our customer reviews.”' },
      { id: 'd', text: '“Make 50 versions so the algorithm can choose.”' },
    ],
    answer: 'c',
    explain:
      'Generic prompts produce generic results. The recap’s practical takeaway was to feed AI real inputs: insights only you have, distinctive brand assets and a recognisable voice, first-party data and the customers’ own language. Volume alone (option d) multiplies sameness rather than fixing it.',
    ref: R,
    links: ['recap'],
    plan: 'Insight-led AI brief',
  },

  /* ---------------- Plan ---------------- */
  {
    id: 's6-diversify',
    stage: 'Plan',
    topic: 'Creative diversification',
    type: 'mcq',
    title: 'Diversify for real',
    prompt: 'You can launch three ads. Which set gives genuinely different creative for busy professionals, students and families?',
    options: [
      { id: 'a', text: 'The same ad in orange, green and blue' },
      { id: 'b', text: 'The same headline with three different photos of burgers' },
      { id: 'c', text: 'Three concepts: "Lunch in the 20 minutes between meetings" · "Split one group order for study night" · "Sunday dinner, no washing-up"' },
      { id: 'd', text: 'One ad shown to everyone, to keep the brand consistent' },
    ],
    answer: 'c',
    explain:
      'Meaningful diversification changes the idea — the motivation, use case, message and format — not just the colour or a headline. Each concept in option C speaks to a different need, while the brand assets stay consistent.',
    ref: `${R}; ${G}`,
    links: ['recap'],
    plan: '3 distinct concepts',
  },
  {
    id: 's6-creator',
    stage: 'Plan',
    topic: 'Creator authenticity',
    type: 'mcq',
    title: 'Choose a creator',
    prompt: 'Which creator best fits Satu Eats’ launch in Singapore? (All fictional.)',
    cards: {
      kind: 'creators',
      items: [
        { tag: 'Lifestyle celebrity', title: 'Regional influencer', body: 'Very large following across Asia. Luxury travel and fashion. Rarely talks about food.', meta: ['Followers ●●●●●', 'Local food fit ●○○○○'] },
        { tag: 'Local food creator', title: 'Hawker reviewer', body: 'Mid-sized Singapore audience. Honest, funny stall reviews; lots of comment conversations.', meta: ['Followers ●●○○○', 'Local food fit ●●●●●'] },
        { tag: 'Viral prank page', title: 'Prank account', body: 'Big global audience for pranks. Very few followers in Singapore.', meta: ['Followers ●●●●○', 'Local food fit ○○○○○'] },
      ],
    },
    options: [
      { id: 'a', text: 'The regional celebrity — the most followers' },
      { id: 'b', text: 'The local hawker reviewer — the right audience, credible food content and cultural relevance' },
      { id: 'c', text: 'The prank page — virality beats fit' },
    ],
    answer: 'b',
    explain:
      'Creators add what generic AI content lacks: a real face and voice, cultural relevance and the trust of their community. Fit between their audience, content and the campaign matters more than follower count alone.',
    ref: `${R}; ${G}`,
    links: ['recap'],
    plan: 'Local food creator',
  },
  {
    id: 's6-objective',
    stage: 'Plan',
    topic: 'Objectives & KPIs',
    type: 'match',
    title: 'Match objective to KPI',
    prompt: 'Match each campaign objective to the KPI that measures it best. Then remember: Satu Eats’ business objective is first-time orders.',
    left: [
      { id: 'aware', text: 'Make people aware the brand exists' },
      { id: 'traffic', text: 'Send people to the landing page' },
      { id: 'install', text: 'Get the app installed' },
      { id: 'order', text: 'Acquire customers who place a first order' },
    ],
    right: [
      { id: 'r1', text: 'Reach and ad recall' },
      { id: 'r2', text: 'Clicks and click-through rate (CTR)' },
      { id: 'r3', text: 'Installs and cost per install' },
      { id: 'r4', text: 'First-time orders and cost per acquisition (CPA)' },
    ],
    answer: { aware: 'r1', traffic: 'r2', install: 'r3', order: 'r4' },
    explain:
      'A KPI is only meaningful against the objective it serves. Installs do not pay the bills if nobody orders, and clicks can be cheap without leading anywhere. Satu Eats should optimise towards first-time orders, while watching upper-funnel KPIs as supporting signals.',
    ref: G,
    plan: 'KPI: first orders',
  },

  /* ---------------- Launch ---------------- */
  {
    id: 's6-targeting',
    stage: 'Launch',
    topic: 'Creativity as targeting',
    type: 'mcq',
    title: 'Creative meets the algorithm',
    prompt: 'You launch an automated campaign with broad audiences and your three distinct concepts. How do the different concepts help?',
    options: [
      { id: 'a', text: 'They don’t — the algorithm finds the right people whatever the creative says' },
      { id: 'b', text: 'Each concept attracts different people, and their responses help the platform’s system learn who each message is for — so the creative brief starts to work like a targeting brief' },
      { id: 'c', text: 'Creative now replaces all targeting decisions, budgets and exclusions' },
      { id: 'd', text: 'Using more colours automatically unlocks more audiences' },
    ],
    answer: 'b',
    explain:
      'With automated, broad-audience campaigns, the recap describes the system finding people based on the creative itself, so distinct ideas reach different audiences. That does not remove the marketer’s job: you still set the objective, budget, brand-safety rules and any targeting controls, and you judge the results.',
    ref: `${R}; ${G}`,
    links: ['recap'],
    plan: 'Broad + diverse creative',
  },
  {
    id: 's6-media',
    stage: 'Launch',
    topic: 'Media planning',
    type: 'mcq',
    title: 'Build the media mix',
    prompt: 'Which media plan is the most coherent for acquiring first-time customers for a new delivery app?',
    options: [
      { id: 'a', text: 'Retargeting only — it has the best-looking return' },
      { id: 'b', text: 'Paid search only — people already search for food delivery' },
      { id: 'c', text: 'Discovery media (paid social with creators, online video) to create demand · paid search to capture high-intent searches · retargeting, with frequency caps, for people who installed but have not ordered' },
      { id: 'd', text: 'Spread the budget evenly over every channel available' },
    ],
    answer: 'c',
    explain:
      'Each channel has a role: discovery channels reach people who are not yet looking, search captures existing demand, and retargeting nudges people already in the funnel. Retargeting-only plans can look efficient because they reach people who were likely to convert anyway. The agency’s published approach likewise moves from a Plan stage that matches goals to channel mix and budget, to launching across platforms.',
    ref: `${G}; [Company] M+C Saatchi Performance Singapore — approach`,
    links: ['singapore'],
    plan: 'Discover + intent + retarget',
  },
  {
    id: 's6-budget',
    stage: 'Launch',
    topic: 'Budget allocation',
    type: 'budget',
    title: 'Allocate the launch budget',
    prompt: 'Split a fictional S$30,000 launch budget across three channels, in steps of S$1,000. Use the planning assumptions below.',
    budget: {
      total: 30000,
      step: 1000,
      channels: [
        { id: 'search', label: 'Paid search', role: 'Captures people already searching for delivery' },
        { id: 'social', label: 'Paid social + creators', role: 'Creates demand and tests the three concepts' },
        { id: 'prog', label: 'Programmatic', role: 'Extends reach (incl. video) and retargets installers' },
      ],
      assumptions: [
        'Search volume for a new brand is limited: above about S$12,000, extra search spend mostly buys pricier clicks for the same searches.',
        'Every channel needs a minimum test budget of S$3,000 to learn anything.',
        'Any single channel above S$18,000 (60%) is assumed to saturate.',
      ],
    },
    rules: [
      { text: 'Paid search kept at or below S$12,000 (limited search demand)', test: (v) => (v?.search ?? 0) <= 12000 },
      { text: 'Every channel funded with at least S$3,000', test: (v) => ['search', 'social', 'prog'].every((k) => (v?.[k] ?? 0) >= 3000) },
      { text: 'No single channel above S$18,000', test: (v) => ['search', 'social', 'prog'].every((k) => (v?.[k] ?? 0) <= 18000) },
    ],
    explain:
      'There is no single "right" split — any allocation meeting the three assumptions earns full credit. Putting everything into the channel with the cheapest clicks ignores channel roles and saturation. These assumptions are invented for teaching; they are not industry benchmarks and this exercise does not predict real results.',
    ref: SIM,
    plan: 'Budget split',
  },

  /* ---------------- Optimise ---------------- */
  {
    id: 's6-metrics',
    stage: 'Optimise',
    topic: 'Performance metrics',
    type: 'numeric',
    title: 'Read the dashboard',
    prompt: 'Calculate the five metrics from the fictional first-week data.',
    context: {
      label: 'Fictional week-1 data',
      lines: ['Spend: S$6,000', 'Impressions: 500,000', 'Clicks: 10,000', 'New customers acquired: 300', 'Attributed revenue: S$18,000', 'Other acquisition costs: S$3,000 (welcome vouchers S$1,500 + creative production S$1,500)'],
    },
    fields: [
      { id: 'ctr', label: 'CTR', hint: 'clicks ÷ impressions × 100', suffix: '%', answer: 2, tolerance: 0.01 },
      { id: 'cpc', label: 'CPC', hint: 'spend ÷ clicks', prefix: 'S$', answer: 0.6, tolerance: 0.005 },
      { id: 'cpa', label: 'Advertising CPA', hint: 'spend ÷ acquisitions', prefix: 'S$', answer: 20, tolerance: 0.01 },
      { id: 'roas', label: 'ROAS', hint: 'attributed revenue ÷ spend', suffix: '×', answer: 3, tolerance: 0.01 },
      { id: 'cac', label: 'CAC', hint: '(ad spend + other acquisition costs) ÷ new customers', prefix: 'S$', answer: 30, tolerance: 0.01 },
    ],
    explain:
      'CTR = 10,000 ÷ 500,000 × 100 = 2% (how often an impression becomes a click). CPC = 6,000 ÷ 10,000 = S$0.60 (cost of traffic). CPA = 6,000 ÷ 300 = S$20 (advertising cost per new customer). ROAS = 18,000 ÷ 6,000 = 3× (attributed revenue per dollar of media; revenue, not profit). CAC = (6,000 + 3,000) ÷ 300 = S$30: it is broader than advertising CPA because it also counts vouchers, creative production and other acquisition costs, so the two are not identical. ROAS also relies on attribution, so it is not proof of incremental revenue.',
    ref: `${G}; ${SIM}`,
    plan: 'Metrics computed',
  },
  {
    id: 's6-optimise',
    stage: 'Optimise',
    topic: 'Optimisation',
    type: 'mcq',
    title: 'Which ad gets the budget?',
    prompt: 'Two concepts each spent S$1,500 (fictional). The objective is first-time orders. Which should get more budget?',
    cards: {
      kind: 'ads',
      items: [
        { tag: 'Ad A', title: '“Free dessert dance challenge”', body: 'Very entertaining; lots of clicks.', meta: ['CTR 3.5%', 'CPC S$0.40', '40 first orders'], look: 'fun' },
        { tag: 'Ad B', title: '“Hot meal before your break ends”', body: 'Night-shift insight concept.', meta: ['CTR 1.6%', 'CPC S$0.85', '75 first orders'], look: 'insight' },
      ],
    },
    options: [
      { id: 'a', text: 'Ad A — higher CTR and cheaper clicks' },
      { id: 'b', text: 'Ad B — fewer and dearer clicks, but more first orders for the same spend' },
      { id: 'c', text: 'Split evenly forever, because both have strengths' },
    ],
    answer: 'b',
    explain:
      'Ad A: S$1,500 ÷ 40 = S$37.50 per first order. Ad B: S$1,500 ÷ 75 = S$20. A high CTR or a low CPC is not success on its own: judge against the objective, then keep testing — Ad A’s engagement may still be useful for a different, awareness-focused objective.',
    ref: `${G}; ${SIM}`,
    plan: 'Shift to Ad B',
  },

  /* ---------------- Scale ---------------- */
  {
    id: 's6-lift',
    stage: 'Scale',
    topic: 'Incrementality',
    type: 'mcq',
    title: 'Is it really working?',
    prompt: 'The dashboard says the retargeting campaign "drove" 500 orders. Before you triple its budget, what should you do?',
    options: [
      { id: 'a', text: 'Triple it — the attribution report is proof' },
      { id: 'b', text: 'Run a controlled test (a holdout group or a geographic or platform lift test) to compare exposed people with a similar unexposed group' },
      { id: 'c', text: 'Switch to whichever attribution model shows the most orders' },
      { id: 'd', text: 'Stop all measurement — it is never accurate' },
    ],
    answer: 'b',
    explain:
      'Attributed conversions are not necessarily incremental: some of those customers would have ordered anyway. A holdout or lift test estimates the difference the ads actually made, which is the right basis for scaling. The agency’s published approach also scales only once performance is proven.',
    ref: `${G}; [Company] M+C Saatchi Performance Singapore — approach (Scale)`,
    links: ['singapore'],
    plan: 'Lift test before scaling',
  },
  {
    id: 's6-grab',
    stage: 'Scale',
    topic: 'Singapore case studies',
    type: 'match',
    title: 'Learn from published Singapore cases',
    prompt:
      'These three Grab campaigns are published as case studies by M+C Saatchi Performance (they are not claimed to have been presented in the lecture). Match each business challenge to the approach that fitted it.',
    left: [
      { id: 'paylater', text: 'GrabPayLater: a buy-now-pay-later product many people found hard to understand' },
      { id: 'advance', text: 'Grab Advance Booking: shift habits from "ride now" to "ride later"' },
      { id: 'hawker', text: 'GrabFood Internet Hawker Centre: bring offline hawkers online' },
    ],
    right: [
      { id: 'r1', text: 'A playable ad that turned the explanation into a game, supported by influencers on TikTok and Meta ads' },
      { id: 'r2', text: 'Messaging about punctuality moments (flights, meetings), reaching travellers and commuters through video, social, travel platforms and retargeting' },
      { id: 'r3', text: 'Local insight: digital out-of-home screens near housing estates and hawker centres, plus videos from the merchant, customer and rider perspectives' },
    ],
    answer: { paylater: 'r1', advance: 'r2', hawker: 'r3' },
    explain:
      'In each case the creative or media idea answers the specific business problem. Agency-reported historical results: GrabPayLater (2 Apr–30 Jun 2024) — over 1 million gameplays, a 40% play rate and 48% lower CPC; Advance Booking — 1 million unique users opening the Grab app, a 2.1% conversion rate and a 28% lower cost per GrabCar booking; Internet Hawker Centre — 50 hawker centres onboarded, a 65% sales increase for participating stall owners and a 35.7% online video view-through rate. The focus here is advertising communication, not an endorsement of borrowing.',
    ref: '[Case] Published case studies, M+C Saatchi Performance (agency-reported results)',
    links: ['paylater', 'advance', 'hawker'],
    plan: 'Case lessons applied',
  },
];

// Resolve link keys into { label, url } objects for the feedback and review panels.
export const session6Challenges = rawChallenges.map((c) => (c.links ? { ...c, links: c.links.map((k) => LINKS[k]) } : c));
