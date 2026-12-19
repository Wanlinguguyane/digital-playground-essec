// Session 5 — Inside TikTok: From Entertainment to Commerce (Yinren Peh, TikTok) · guest session of 4 December 2026
// Source: the edited transcript of the guest session (11 pages). The transcript itself is private and is NOT part of
// this repository; references give its page and section numbers only.
// Deliberately excluded: the audience figures the speaker marked as confidential, any detail of how the
// recommendation algorithm works, unclear passages, platform rankings and campaign performance figures.
// "Seri Skin" and its "Dew Barrier Serum" are FICTIONAL. Nothing in this game is a TikTok prediction.

const S = 'Session 5 — guest session transcript';

export const serumBrief = {
  brand: 'Seri Skin',
  product: 'Dew Barrier Serum',
  market: 'Singapore, then Southeast Asia',
  note: 'Fictional brand and product created for this game.',
};

// Funnel stages, in order. Used for the stage track, the phone preview and the final campaign assessment.
export const funnelStages = ['Discovery', 'Consideration', 'Purchase', 'Advocacy & growth'];

export const session5Challenges = [
  /* ---------------- Discovery ---------------- */
  {
    id: 's5-funnel',
    stage: 'Discovery',
    topic: 'Full-funnel thinking',
    type: 'mcq',
    title: 'One loop, not three silos',
    prompt:
      'Your regional director suggests splitting the launch: an agency makes an entertaining awareness film for TikTok, and a separate team handles sales on marketplaces months later, with no link between the two. What is the strongest response, based on the session?',
    options: [
      { id: 'a', text: 'Agree: entertainment platforms build awareness, and selling should always happen somewhere else' },
      { id: 'b', text: 'Connect the stages: entertaining content earns attention, the same environment builds consideration and lets people buy, and each stage feeds signals into the next' },
      { id: 'c', text: 'Skip the awareness film and run only discount ads, because brands are judged on quarterly sales' },
      { id: 'd', text: 'Focus only on follower growth; sales will follow automatically' },
    ],
    answer: 'b',
    explain:
      'The speaker described TikTok as an entertainment platform that drives the whole funnel — brand building, consideration and sales — in one closed loop, unlike the older split between a social network for top-of-funnel marketing and a separate marketplace for selling. Discovery leads to participation, purchase and people talking about the product, which in turn helps the right content reach the right people. He added that this region is very mobile-first, and that the platform has grown from music and dance into diverse interest communities such as beauty, parenting, cleaning tips, tech and finance.',
    ref: `${S}, p. 1 (§1), p. 2 (§3), p. 3 (§4–5) and p. 6 (§8)`,
    phone: 'Full-funnel plan',
  },
  {
    id: 's5-native',
    stage: 'Discovery',
    topic: 'Native creative',
    type: 'mcq',
    title: 'Which draft is made for the feed?',
    prompt: 'Three launch drafts are on your desk. Which one is the best starting point for TikTok?',
    cards: {
      kind: 'phones',
      items: [
        { id: 'a', tag: 'Draft A', title: 'The TV spot, cropped', body: 'Horizontal 16:9 film with letterboxing. Logo and slogan for the first five seconds, then a voice-over about "advanced barrier technology".', look: 'wide' },
        { id: 'b', tag: 'Draft B', title: 'Creator close-up', body: 'Vertical, full screen, sound on. Opens on a creator’s face: “My skin after a week of air-con and late nights…” then shows the texture and how she layers it.', look: 'vertical' },
        { id: 'c', tag: 'Draft C', title: 'Product still', body: 'Vertical static pack shot with a long paragraph of ingredients and the price in small print.', look: 'still' },
      ],
    },
    options: [
      { id: 'a', text: 'Draft A — it reuses the expensive TV production' },
      { id: 'b', text: 'Draft B — vertical, sound-on, with a hook in the first seconds and a relatable message' },
      { id: 'c', text: 'Draft C — it gives the most product information' },
    ],
    answer: 'b',
    explain:
      'Some basics still apply, according to the speaker: the ad has to be vertical, it needs a hook to draw people in within the first few seconds, and you need to be consistent. The format is full screen with sound on, and content that looks like traditional advertising is not welcome — relatable, real content made for the format works better.',
    ref: `${S}, p. 2 (§3), p. 3 (§4) and p. 6 (§9)`,
    phone: 'Vertical hook',
  },
  {
    id: 's5-culture',
    stage: 'Discovery',
    topic: 'Cultural relevance',
    type: 'mcq',
    title: 'A sound is trending this week',
    prompt:
      'A viral audio clip is everywhere this week. Your intern wants to copy the format with the serum by tomorrow. What do you do?',
    options: [
      { id: 'a', text: 'Copy it immediately and add the logo — speed is everything' },
      { id: 'b', text: 'Ignore trends entirely; they do not last' },
      { id: 'c', text: 'Brief several local creators on the product and how it feels to use, and let them advise how to place it authentically in their communities and in what is emerging' },
      { id: 'd', text: 'Wait for next quarter’s social-listening report from the agency' },
    ],
    answer: 'c',
    explain:
      'Creators live in their communities, so they see what is emerging before brands do (brands usually hear it second-hand through agencies and social listening). The advice was to work with many creators and bring them a brief about the product and the experience of using it, rather than chasing trends. The host also noted that a one-size-fits-all playbook made brands look alike — once everyone is told to do the same thing, everyone does it.',
    ref: `${S}, p. 6–7 (§9)`,
    phone: 'Creator-led trend',
  },

  /* ---------------- Consideration ---------------- */
  {
    id: 's5-creator',
    stage: 'Consideration',
    topic: 'Creator marketing',
    type: 'mcq',
    title: 'Pick the creator for the job',
    prompt:
      'Objective for this phase: explain how the serum works and earn the trust of skincare-savvy viewers who compare ingredients before buying. Which creator fits this objective best?',
    cards: {
      kind: 'creators',
      items: [
        { id: 'a', tag: 'Celebrity', title: 'Film actress', body: 'Very large following, mass appeal, polished content. Does not usually talk about skincare routines.', meta: ['Reach ●●●●●', 'Expertise ●○○○○'] },
        { id: 'b', tag: 'Community creator', title: 'Skincare explainer', body: 'Mid-sized, loyal audience. Tests products on camera, explains ingredients, answers comments.', meta: ['Reach ●●○○○', 'Expertise ●●●●●'] },
        { id: 'c', tag: 'Entertainment page', title: 'Meme account', body: 'Huge audience for comedy clips. No connection to beauty.', meta: ['Reach ●●●●○', 'Expertise ○○○○○'] },
      ],
    },
    options: [
      { id: 'a', text: 'The film actress — the biggest reach always wins' },
      { id: 'b', text: 'The skincare explainer — relatable, knowledgeable and trusted by the community you want to convince' },
      { id: 'c', text: 'The meme account — virality matters more than fit' },
    ],
    answer: 'b',
    explain:
      'The speaker described a spectrum. Brands mostly use celebrities today as a volume mechanism, for reach and mass appeal. Community creators bring authenticity: they feel accessible and their audiences have watched them grow. When a student added that you can see how community creators actually use a product, the speaker agreed that you want someone who really loves the product. For a consideration objective on a skincare product, expertise and trust matter more than raw reach. A celebrity could still play a role in a separate reach-focused phase.',
    ref: `${S}, p. 4–5 (§6) and p. 5 (§8)`,
    phone: 'Community creator',
  },
  {
    id: 's5-story',
    stage: 'Consideration',
    topic: 'Content strategy',
    type: 'mcq',
    title: 'Storytime or product description?',
    prompt: 'For a skincare serum, which content approach does the session support?',
    options: [
      { id: 'a', text: 'Storytelling only — emotion is all that matters' },
      { id: 'b', text: 'Product description only — skincare buyers are purely rational' },
      { id: 'c', text: 'Both: a story that builds memory and emotional connection, plus credible functional information, because skincare is a higher-involvement decision' },
      { id: 'd', text: 'Neither — use only the price and a discount code' },
    ],
    answer: 'c',
    explain:
      'Storytelling builds the memory structures people draw on the next time they shop the category. But for higher-involvement choices — the speaker gave the example that the wrong skincare could damage your skin — people want a deeper dive into the reasons. The "happy answer" was that many campaigns combine both.',
    ref: `${S}, p. 5 (§7)`,
    phone: 'Story + product facts',
  },
  {
    id: 's5-twovoice',
    stage: 'Consideration',
    topic: 'Two-voice model',
    type: 'mix',
    title: 'Set the two-voice mix',
    prompt:
      'This phase aims to get people to consider and try the serum. Use the slider to set the share of creator content versus brand content.',
    mix: { left: 'Brand content', right: 'Creator content', step: 5, start: 50 },
    answer: { min: 60, max: 80, near: 10 },
    answerText: 'Mostly creator content — roughly 70% creator, 30% brand (full credit for 60–80%)',
    explain:
      'The speaker said research with brands found a mix of about 70/30 in either direction, depending on the job to be done: more creator content to drive consideration and trial; more brand content to introduce something new and reassure people that it comes from an established brand. He called this the "two-voice model". Treat it as guidance discussed in the lecture for this context, not a universal rule.',
    ref: `${S}, p. 6 (§8) and p. 7 (§10)`,
    phone: 'Two-voice mix',
  },
  {
    id: 's5-brief',
    stage: 'Consideration',
    topic: 'Creator briefing',
    type: 'multi',
    title: 'Write the creator brief',
    prompt: 'Which elements belong in your brief to the skincare creators? Select all that apply.',
    options: [
      { id: 'a', text: 'A clear objective for the content (e.g. explain the serum and encourage people to try it)' },
      { id: 'b', text: 'Key product information and the claims the brand can support' },
      { id: 'c', text: 'Distinctive brand assets that must stay recognisable (name, colours, pack)' },
      { id: 'd', text: 'Freedom to choose the format, story and voice that fit their audience' },
      { id: 'e', text: 'A word-for-word script every creator must read' },
      { id: 'f', text: 'No product information at all, so the content feels more organic' },
    ],
    answer: ['a', 'b', 'c', 'd'],
    explain:
      'If you don’t brief well, you won’t get good creative. Established creators do not want "black-and-white" briefs telling them what to say, because they need to stay true to their audience. At the same time, many brands see their recognisable brand assets diluted in creator content, which can look samey — so the brief must protect distinctive assets and give real product information. (With very small creators, the speaker noted brands often give more specific instructions.)',
    ref: `${S}, p. 5 (§6) and p. 7 (§10)`,
    phone: 'Creator brief',
  },

  /* ---------------- Purchase ---------------- */
  {
    id: 's5-shop',
    stage: 'Purchase',
    topic: 'TikTok Shop',
    type: 'mcq',
    title: 'Make the case for TikTok Shop',
    prompt:
      'Finance points out that the cost per acquisition on TikTok Shop may be higher than on marketplaces, because you have to create content and run livestreams. Which argument from the session best supports using it anyway?',
    options: [
      { id: 'a', text: 'It is always the cheapest channel for every sale' },
      { id: 'b', text: 'It removes friction between discovering the serum in a video and buying it, and it can bring in first-time customers — repurchases often happen on other channels, so judge it on incremental sales' },
      { id: 'c', text: 'It replaces the need for any other sales channel' },
      { id: 'd', text: 'Products sold there never need content' },
    ],
    answer: 'b',
    explain:
      'The speaker acknowledged that acquisition costs can be higher than on marketplaces. But cross-channel research shared by brands typically found that many first-time purchases happen on TikTok thanks to video discovery, while repurchase happens elsewhere. On other platforms people are redirected to a website or marketplace; on TikTok Shop the path from video to purchase is frictionless.',
    ref: `${S}, p. 7 (§9) and p. 8 (§11)`,
    phone: 'Shop button',
  },
  {
    id: 's5-affiliates',
    stage: 'Purchase',
    topic: 'Social commerce',
    type: 'match',
    title: 'Speak social commerce',
    prompt: 'Match each social-commerce term to its meaning, as described in the session.',
    left: [
      { id: 'creator', text: 'Creator' },
      { id: 'affiliate', text: 'Affiliate' },
      { id: 'basket', text: 'Product link (the "yellow basket")' },
      { id: 'gmv', text: 'GMV' },
    ],
    right: [
      { id: 'r1', text: 'Larger following, less direct selling — builds the story and the audience' },
      { id: 'r2', text: 'Earns a commission negotiated with the brand (open or closed plans) for driving sales' },
      { id: 'r3', text: 'Added to a video so viewers can go straight to the brand’s shop' },
      { id: 'r4', text: 'Gross merchandise value — the total value of goods sold' },
    ],
    answer: { creator: 'r1', affiliate: 'r2', basket: 'r3', gmv: 'r4' },
    explain:
      'In this region, the speaker distinguished creators from affiliates (elsewhere they may be called the same). Affiliates receive the product, talk about it to their followers and add a product link to their video that goes directly to the brand’s shop. A sales spike from affiliates tends to fade after a few weeks, which is why reruns need to be spaced out.',
    ref: `${S}, p. 9 (§12)`,
    phone: 'Affiliate links',
  },
  {
    id: 's5-live',
    stage: 'Purchase',
    topic: 'Livestream commerce',
    type: 'multi',
    title: 'Plan the launch livestream',
    prompt: 'Which choices will make your serum livestream more engaging? Select all that apply.',
    options: [
      { id: 'a', text: 'Live demonstrations of texture and layering, answering viewers’ questions in real time' },
      { id: 'b', text: 'Different hosts and real-life usage scenarios (morning routine, after the gym, before make-up)' },
      { id: 'c', text: 'Rotating topics: benefits, how to use, promotions, engagement moments' },
      { id: 'd', text: 'Enough products and talking points to sustain the session' },
      { id: 'e', text: 'One host reading the same script on a loop for three hours' },
      { id: 'f', text: 'Turning off comments to stay on message' },
    ],
    answer: ['a', 'b', 'c', 'd'],
    explain:
      'Livestreams work because they feel real: a viewer asks a question and the host demonstrates the answer, like being in a showroom. In the speaker’s Anessa example, the brand used different hosts and scenarios, showed the product in daily life, rotated topics — because nobody sits through a livestream unless it is a special occasion — and chose products carefully so there was enough to talk about.',
    ref: `${S}, p. 8 (§11) and p. 9 (§12)`,
    phone: 'LIVE demo',
  },

  /* ---------------- Advocacy & growth ---------------- */
  {
    id: 's5-calendar',
    stage: 'Advocacy & growth',
    topic: 'Shopping calendar',
    type: 'mcq',
    title: 'Plan the shopping calendar',
    prompt: 'Your team wants to test a new serum variant this year. According to the session, how do many consumer brands use the big sales moments?',
    options: [
      { id: 'a', text: 'Avoid them: sales periods are only for clearing old stock' },
      { id: 'b', text: 'Launch the new variant just before a sales peak to test the response: keep it if it does well, drop it quickly if not' },
      { id: 'c', text: 'Run the same promotion every month so that no moment stands out' },
      { id: 'd', text: 'Wait until a variant is proven elsewhere for a full year' },
    ],
    answer: 'b',
    explain:
      'Demand spikes around shopping peaks, and the region has many sales moments. The speaker said many CPG brands launch a new product just before these dates to test it, then keep or drop the variant quickly. He also mentioned culturally relevant moments such as Lunar New Year, Christmas and Ramadan, plus offline activations linked to selling, such as festivals with livestreams on site.',
    ref: `${S}, p. 9 (§12)`,
    phone: 'Sales-moment test',
  },
  {
    id: 's5-hero',
    stage: 'Advocacy & growth',
    topic: 'Hero SKU strategy',
    type: 'order',
    title: 'Grow a hero SKU',
    prompt: 'Put the product lifecycle for your shop in the order recommended in the session.',
    items: [
      { id: 'focus', text: 'Put all your effort behind one key product — the serum — to draw people to the shop' },
      { id: 'hero', text: 'Build it into a hero SKU with creators, affiliates and livestreams' },
      { id: 'bundle', text: 'Bundle it (e.g. serum + sheet masks) to cross-sell and grow GMV' },
      { id: 'pipeline', text: 'When demand for the hero fades after a few months, launch the next exclusive or new variant' },
    ],
    explain:
      'Spreading your efforts means you won’t get focused demand, so the typical lifecycle starts with one product. Once it is a hero SKU, bundling it — the speaker’s own example was a hero serum with masks — helps cross-sell. Hero SKUs tend to last a few months, so brands need a pipeline of new products, ideally exclusives or new consumption occasions rather than simply moving existing sales online.',
    ref: `${S}, p. 9 (§12)`,
    phone: 'Hero + bundle',
  },
  {
    id: 's5-cases',
    stage: 'Advocacy & growth',
    topic: 'Campaign examples',
    type: 'match',
    title: 'Learn from the cases',
    prompt: 'Match each campaign example shown in the session to the lesson it illustrates.',
    left: [
      { id: 'pocky', text: 'Pocky, Indonesia' },
      { id: 'maybelline', text: 'Maybelline SuperStay, Vietnam' },
      { id: 'prime', text: 'Prime Video "Dubbing Factory", France' },
      { id: 'anessa', text: 'Anessa sun care' },
    ],
    right: [
      { id: 'r1', text: 'Creators invented recipes and desserts — new consumption occasions' },
      { id: 'r2', text: 'Culturally relevant, creator-led storytelling with female rappers, plus product communication' },
      { id: 'r3', text: 'Participation built on a native feature (duets) and designed around creators' },
      { id: 'r4', text: 'Livestreams with different hosts, usage scenarios and rotating topics' },
    ],
    answer: { pocky: 'r1', maybelline: 'r2', prime: 'r3', anessa: 'r4' },
    explain:
      'Each case shows a different growth lever discussed by the speaker: more consumption occasions (Pocky), cultural relevance and community (Maybelline), building the campaign around creators and participation rather than adding them at the end (Prime Video), and interactive livestream commerce (Anessa). No campaign results are quoted here.',
    ref: `${S}, p. 7–8 (§10) and p. 9 (§12)`,
    phone: 'Community growth',
  },
  {
    id: 's5-ai',
    stage: 'Advocacy & growth',
    topic: 'AI & brand trust',
    type: 'multi',
    title: 'Use AI without breaking trust',
    prompt: 'Your team wants to scale content with generative AI. Which uses are appropriate for a skincare brand? Select all that apply.',
    options: [
      { id: 'a', text: 'Generating a background scene or pack shot for an approved product visual' },
      { id: 'b', text: 'Remixing an existing approved video into a more energetic cut for a different audience' },
      { id: 'c', text: 'Quickly creating rough concepts to test ideas before production' },
      { id: 'd', text: 'Clearly labelling AI-generated content and keeping human review before anything goes live' },
      { id: 'e', text: 'An AI-generated "before and after" showing skin results the serum has not been shown to deliver' },
      { id: 'f', text: 'An AI-generated face presented as a real customer testimonial' },
    ],
    answer: ['a', 'b', 'c', 'd'],
    explain:
      'The speaker presented AI as a way to remix and scale existing assets and to generate research stimuli quickly, with transparency (labelling) and screening for brand safety. On the delivery side, he described advertisers loading many assets and letting the system match them to people. Insight should still start human. As an example of different comfort levels, he said L’Oréal will not use AI-generated hair or skin, because that is what it sells and it does not want anyone to doubt the brand, while it does use AI-generated backgrounds and product shots. That is the speaker’s account, not a verified company policy.',
    ref: `${S}, p. 10 (§13) and p. 11 (§14)`,
    phone: 'AI label + review',
  },
];
