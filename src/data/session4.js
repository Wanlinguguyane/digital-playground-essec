// Session 4 — What we're seeing in 2026 and what is coming in 2027 (Vitaliy Nechaev, Cape.io)
// Page references are actual PDF page numbers of "ESSEC Digital Platform Cape 4.pdf".
// Part A distinguishes the speaker's personal experience and views from general facts.
// Part B is an EDUCATIONAL SIMULATION. "Lumo Buds" is fictional; this is not a Cape.io integration.

const S = 'Session 4';

// Simulated product feed used by the creative preview (fictional data).
export const feed = {
  markets: {
    SG: { name: 'Singapore', currency: (n) => `S$${n}`, store: 'Orchard flagship', prices: { graphite: 189, sand: 189 } },
    ID: { name: 'Indonesia', currency: (n) => `Rp ${n.toLocaleString('id-ID')}`, store: 'Jakarta, Senayan', prices: { graphite: 2099000, sand: 2099000 } },
    JP: { name: 'Japan', currency: (n) => `¥${n.toLocaleString('ja-JP')}`, store: 'Tokyo, Shibuya', prices: { graphite: 19800, sand: 19800 } },
    TH: { name: 'Thailand', currency: (n) => `฿${n.toLocaleString('th-TH')}`, store: 'Bangkok, Siam', prices: { graphite: 4490, sand: 4490 } },
  },
  stock: {
    SG: { graphite: true, sand: true },
    ID: { graphite: true, sand: false },
    JP: { graphite: true, sand: true },
    TH: { graphite: true, sand: true },
  },
  products: { graphite: 'Lumo Buds — Graphite', sand: 'Lumo Buds — Sand' },
};

export const copy = {
  en: { headline: 'Sound, unplugged.', cta: 'Shop now', from: 'From' },
  id: { headline: 'Suara, tanpa kabel.', cta: 'Beli sekarang', from: 'Mulai' },
  ja: { headline: '音を、自由に。', cta: '今すぐ購入', from: '価格' },
  th: { headline: 'เสียงที่ไร้สาย', cta: 'ซื้อเลย', from: 'เริ่มต้น' },
};

export const configFields = [
  {
    id: 'market',
    label: 'Market',
    options: [
      { id: 'SG', text: 'Singapore' },
      { id: 'ID', text: 'Indonesia' },
      { id: 'JP', text: 'Japan' },
      { id: 'TH', text: 'Thailand' },
    ],
  },
  {
    id: 'lang',
    label: 'Language',
    options: [
      { id: 'en', text: 'English' },
      { id: 'id', text: 'Bahasa Indonesia' },
      { id: 'ja', text: 'Japanese' },
      { id: 'th', text: 'Thai' },
    ],
  },
  {
    id: 'product',
    label: 'Product (from feed)',
    options: [
      { id: 'graphite', text: 'Graphite' },
      { id: 'sand', text: 'Sand' },
    ],
  },
  {
    id: 'offer',
    label: 'Offer',
    options: [
      { id: 'none', text: 'No offer' },
      { id: 'launch', text: 'Launch week −20%' },
      { id: 'case', text: 'Free case · ends 30 June' },
    ],
  },
  {
    id: 'theme',
    label: 'Brand theme',
    options: [
      { id: 'core', text: 'Core (navy)' },
      { id: 'festive', text: 'Year-end festive' },
      { id: 'sale', text: 'Mid-year sale' },
    ],
  },
];

export const session4Challenges = [
  // ---------- PART A — Career and business decisions ----------
  {
    id: 's4-rules',
    part: 'A',
    stage: 'Career',
    topic: 'Career adaptability',
    type: 'mcq',
    title: '"5 years = 5 jobs = 5x salary"',
    prompt:
      'Vitaliy showed this line next to his own move from Microsoft to Xerox, under the heading "New Market Rules Every 10 Years". How should you read it?',
    options: [
      { id: 'a', text: 'As a guaranteed formula: change jobs every year and your salary will multiply' },
      { id: 'b', text: 'As the speaker\'s personal career experience, illustrating his view that market rules keep changing and adaptability pays off' },
      { id: 'c', text: 'As a legal rule for employment in Singapore' },
      { id: 'd', text: 'As advice never to change jobs' },
    ],
    answer: 'b',
    explain:
      'This was drawn from the speaker\'s own career and presented as his perspective, not a universal rule. The transferable lesson is about adapting when market rules change — not a promise that any particular number of job moves multiplies pay.',
    ref: `${S} — PDF pages 6 and 13`,
  },
  {
    id: 's4-network',
    part: 'A',
    stage: 'Career',
    topic: 'Networking',
    type: 'mcq',
    title: 'Your first year in Asia',
    prompt:
      'You have just started a marketing job in Singapore. Following the speaker\'s advice, which habit is the best long-term investment?',
    options: [
      { id: 'a', text: 'Focus only on your current tasks; relationships can wait' },
      { id: 'b', text: 'Deliberately build relationships — coffee meetings, dinners, events — because your network follows you from job to job' },
      { id: 'c', text: 'Collect as many LinkedIn connections as possible without talking to anyone' },
      { id: 'd', text: 'Only network when you are looking for a new job' },
    ],
    answer: 'b',
    explain:
      'The speaker asked "How many coffee meetings? How many dinners? How many flights?", referenced the book Never Eat Alone, and argued that your network is the only asset that follows you from job to job. This is his view, drawn from experience.',
    ref: `${S} — PDF pages 5, 11 and 19`,
  },
  {
    id: 's4-cashflow-order',
    part: 'A',
    stage: 'Business',
    topic: 'Cash-flow timing',
    type: 'order',
    title: 'Your first deal as a founder',
    prompt: 'In the speaker\'s example of starting your own business, put the stages of a US$100,000 deal in order.',
    items: [
      { id: 'contact', text: 'First contact with the customer (June 2027)' },
      { id: 'po', text: 'Purchase order of $100,000 received (January 2028)' },
      { id: 'invoice', text: 'Invoice sent (March 2028)' },
      { id: 'cash', text: '+$100,000 actually in the bank (June 2028)' },
    ],
    explain:
      'First contact (June 2027) to cash (June 2028) is about twelve months, and payment lands three months after the invoice. Winning the order is not being paid: a founder needs runway to survive that gap.',
    ref: `${S} — PDF page 17`,
  },
  {
    id: 's4-thin',
    part: 'A',
    stage: 'Business',
    topic: 'Market opportunity',
    type: 'mcq',
    title: 'Pick your battlefield',
    prompt: 'You are choosing where to launch a small creative-tech consultancy. Which choice follows "Go where competition is thin, not where the crowd already is"?',
    options: [
      { id: 'a', text: 'The most crowded, most-talked-about segment, because demand is proven' },
      { id: 'b', text: 'An under-served market or niche where few competitors operate yet, even if it is less fashionable' },
      { id: 'c', text: 'Wherever your classmates are launching' },
      { id: 'd', text: 'Wait until a market is saturated, then undercut on price' },
    ],
    answer: 'b',
    explain:
      'The speaker\'s advice was to go where competition is thin rather than follow the crowd. He presented it as a personal recommendation alongside his view that young professionals should be in Asia; it is a strategic principle, not a guarantee.',
    ref: `${S} — PDF pages 15–16 and 18`,
  },

  // ---------- PART B — Creative automation challenge ----------
  {
    id: 's4-why',
    part: 'B',
    stage: 'Creative ops',
    topic: 'Creative efficiency',
    type: 'mcq',
    title: 'Why automate creative production?',
    prompt:
      'Cape.io\'s slides claimed −70% manual work in ad production and +30% ad performance. What is the logic connecting the two, as presented?',
    options: [
      { id: 'a', text: 'Automation replaces designers entirely' },
      { id: 'b', text: 'Fewer repetitive production steps free teams to spend time on strategy, design and messaging, which improves creative quality' },
      { id: 'c', text: 'Cheaper ads are automatically more effective' },
      { id: 'd', text: 'Automation increases the media budget' },
    ],
    answer: 'b',
    explain:
      'The slide links "reduce manual production" to "increase creative focus": automating repetitive work lets teams move faster, produce more variations and focus on quality. The percentages are Cape.io\'s own claims from the presentation, not independent benchmarks.',
    ref: `${S} — PDF page 23`,
  },
  {
    id: 's4-studio',
    part: 'B',
    stage: 'Creative ops',
    topic: 'Creative efficiency',
    type: 'mcq',
    title: 'Build once, scale endlessly',
    prompt:
      'Your team must deliver Lumo Buds ads in display, video and social formats for four markets. Which approach matches Cape.io\'s "creative studio" idea?',
    options: [
      { id: 'a', text: 'Design every format for every market from scratch' },
      { id: 'b', text: 'Design one master creative, then adapt it into every channel and format, with data driving the variations' },
      { id: 'c', text: 'Run one format only, everywhere' },
      { id: 'd', text: 'Outsource each market to a different agency with its own design' },
    ],
    answer: 'b',
    explain:
      'The slides present a content engine to "build once, scale endlessly", create for every channel, turn data into dynamic creative with feeds, and adapt and optimise at scale, as a one-stop shop for scaling all creative formats. The opening line: great ideas need scale to succeed.',
    ref: `${S} — PDF pages 21, 24–25`,
  },
  {
    id: 's4-feed',
    part: 'B',
    stage: 'Creative ops',
    topic: 'Feed-powered creative',
    type: 'mcq',
    title: 'Sold out in Jakarta',
    prompt:
      'Lumo Buds — Sand has just sold out in Indonesia. With feed-powered creative connected to inventory and pricing, what should happen to the Indonesian ads?',
    options: [
      { id: 'a', text: 'A designer manually rebuilds every Indonesian ad next week' },
      { id: 'b', text: 'Nothing — ads keep promoting the sold-out colour until the campaign ends' },
      { id: 'c', text: 'The creative updates as the data changes — showing the in-stock variant and current price — within rules that keep it on-brand' },
      { id: 'd', text: 'All markets switch off their ads' },
    ],
    answer: 'c',
    explain:
      'Feed-powered creative connects live data across products, inventory, pricing and locations, keeps creative current as the data changes, and keeps you in control of what changes while staying on-brand.',
    ref: `${S} — PDF page 26`,
  },
  {
    id: 's4-config-jp',
    part: 'B',
    stage: 'Versioning',
    topic: 'Localisation',
    type: 'config',
    title: 'Version it: Japan launch',
    prompt:
      'Build the Japan launch variant from the master template. Brief: Japanese audience, lead with the Sand colourway, launch-week discount, core brand theme.',
    answer: { market: 'JP', lang: 'ja', product: 'sand', offer: 'launch', theme: 'core' },
    explain:
      'One master template, many versions: you only changed the variable layers — market, language, product, offer and theme — while the layout stays the same. Price and store details come from the feed automatically.',
    ref: `${S} — PDF pages 25 and 27`,
  },
  {
    id: 's4-levers',
    part: 'B',
    stage: 'Versioning',
    topic: 'Creative versioning',
    type: 'match',
    title: 'Pull the right lever',
    prompt: 'Match each change to the creative-versioning lever shown on the Cape.io slide.',
    left: [
      { id: 'deadline', text: 'Change the sale end date and the legal disclaimer' },
      { id: 'price', text: 'Swap in the live price and the in-stock product image' },
      { id: 'season', text: 'Switch background colours for a year-end festive campaign' },
      { id: 'local', text: 'Translate into Thai and add the Bangkok store details' },
    ],
    right: [
      { id: 'r1', text: 'Tailor your offers' },
      { id: 'r2', text: 'Refresh product details' },
      { id: 'r3', text: 'Adapt brand themes' },
      { id: 'r4', text: 'Localize for any market' },
    ],
    answer: { deadline: 'r1', price: 'r2', season: 'r3', local: 'r4' },
    explain:
      'Tailor offers = deadlines, sublines, legal disclaimers, dates. Refresh product details = product names, live pricing, imagery. Adapt brand themes = background colours, logos, seasonal or sub-brand themes. Localize = languages, local promotions, franchise or store details.',
    ref: `${S} — PDF page 27`,
  },
  {
    id: 's4-config-id',
    part: 'B',
    stage: 'Versioning',
    topic: 'Feed-powered creative',
    type: 'config',
    title: 'Version it: Indonesia mid-year sale',
    prompt:
      'Build the Indonesian variant. Brief: local language, mid-year sale theme, free-case offer — and feature only a colour that is in stock in this market (check the feed).',
    answer: { market: 'ID', lang: 'id', product: 'graphite', offer: 'case', theme: 'sale' },
    explain:
      'The feed shows Sand is out of stock in Indonesia, so the variant must feature Graphite. Connecting creative to inventory data stops you advertising what customers cannot buy.',
    ref: `${S} — PDF pages 26–27`,
  },
  {
    id: 's4-control',
    part: 'B',
    stage: 'Brand control',
    topic: 'Brand consistency',
    type: 'multi',
    title: 'Lock the brand, free the data',
    prompt:
      'You are setting up the master template for 4 markets. Which elements should be variable — driven by the feed or market settings — rather than locked?',
    options: [
      { id: 'price', text: 'Price' },
      { id: 'lang', text: 'Language of the headline and CTA' },
      { id: 'store', text: 'Local store details' },
      { id: 'deadline', text: 'Offer deadline' },
      { id: 'layout', text: 'Overall layout and typography system' },
      { id: 'quality', text: 'Brand quality standards' },
    ],
    answer: ['price', 'lang', 'store', 'deadline'],
    explain:
      'Cape.io\'s message was to scale variations while "staying in control of what changes" and keeping creative on-brand. Data such as price, language, store details and deadlines vary by market; the template\'s design system and quality bar stay consistent.',
    ref: `${S} — PDF pages 25–27`,
  },
  {
    id: 's4-workflow',
    part: 'B',
    stage: 'Brand control',
    topic: 'Creative automation',
    type: 'order',
    title: 'Run the campaign end to end',
    prompt: 'Order the campaign workflow as presented in the Cape.io introduction slide.',
    items: [
      { id: 'plan', text: 'Plan your campaign' },
      { id: 'templates', text: 'Create interactive templates' },
      { id: 'personalise', text: 'Hyper-personalise your offer (geo-targeting, pricing changes)' },
      { id: 'publish', text: 'Publish to Meta, TikTok, Google, X and others' },
      { id: 'monitor', text: 'Monitor and improve — A/B tests, impressions, clicks, CTR' },
    ],
    explain:
      'The slide presents one unified flow: plan, build interactive templates, personalise offers, publish across platforms, then monitor and improve with A/B testing and key metrics.',
    ref: `${S} — PDF page 22`,
  },
];
