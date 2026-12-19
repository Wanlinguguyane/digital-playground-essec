// Session 3 — Connect & Influence Through LinkedIn (Cindy Leong, LinkedIn Marketing Solutions)
// Page references are actual PDF page numbers of "ESSEC Digital Platform Linkedin 3.pdf".
// Figures are attributed to the presentation and the source it cites; they are not universal current facts.
// "Northbeam" is a FICTIONAL company created for this game.

const S = 'Session 3';

export const campaignBrief = {
  company: 'Northbeam',
  offer: 'Route-planning analytics software for mid-sized logistics companies in APAC',
  note: 'Fictional B2B company created for this game.',
};

// Each challenge maps to one part of the campaign plan shown in the side panel.
export const planSlots = ['Platform', 'Objective', 'Audience', 'Message', 'Content', 'Visibility', 'Formats'];

export const session3Challenges = [
  {
    id: 's3-ecosystem',
    stage: 'Platform',
    topic: 'LinkedIn ecosystem',
    type: 'match',
    title: 'Know the platform',
    prompt:
      'Before planning, map LinkedIn\'s four business lines (built on what the deck calls the Economic Graph) to what each one does.',
    left: [
      { id: 'hire', text: 'Hire' },
      { id: 'market', text: 'Market' },
      { id: 'learn', text: 'Learn' },
      { id: 'sell', text: 'Sell' },
    ],
    right: [
      { id: 'r1', text: 'Attract and recruit candidates from the largest talent pool' },
      { id: 'r2', text: 'Reach the world\'s largest professional audience' },
      { id: 'r3', text: 'Develop talent and keep skills current with online learning' },
      { id: 'r4', text: 'Power social selling with sales and relationship intelligence' },
    ],
    answer: { hire: 'r1', market: 'r2', learn: 'r3', sell: 'r4' },
    explain:
      'LinkedIn\'s stated vision is to create economic opportunity for every member of the global workforce. The deck shows the platform evolving from "the job site" (pre-2017) to "the feed" (pre-2022) to "the ecosystem" (2022–today, 1.3B+ members) — from whom you know to what you know. Northbeam\'s campaign lives in the Market line.',
    ref: `${S} — PDF pages 5–9`,
    plan: 'Market line of the ecosystem',
  },
  {
    id: 's3-objective',
    stage: 'Objective',
    topic: 'B2B buying journey',
    type: 'mcq',
    title: 'Set the campaign objective',
    prompt:
      'The presentation cited the 95:5 rule (most buyers are not in-market today) and research that most B2B buyers already have a "Day One" list of brands. What should Northbeam\'s LinkedIn campaign prioritise?',
    options: [
      { id: 'a', text: 'Only lead-generation ads aimed at people searching for software this week' },
      { id: 'b', text: 'Building brand familiarity across buying groups now, so Northbeam is on the Day One list when they enter the market' },
      { id: 'c', text: 'Discounts, because most deals are lost to cheaper competitors' },
      { id: 'd', text: 'Pausing until buyers show purchase intent' },
    ],
    answer: 'b',
    explain:
      'The slides cite 86% of B2B buyers having a "Day One" list and 92% buying from it (2025 B2B Buyer Experience), with an average journey of 10.1 months. If most buyers are not in-market today, the job is to be known before they are.',
    ref: `${S} — PDF pages 17 and 20`,
    plan: 'Build familiarity before buyers are in-market',
  },
  {
    id: 's3-fomu',
    stage: 'Message',
    topic: 'Brand strategy',
    type: 'mcq',
    title: 'Name the real enemy',
    prompt: 'According to Rule #1 in the presentation, what is the biggest obstacle Northbeam\'s messaging must overcome?',
    options: [
      { id: 'a', text: 'Competitors with more features' },
      { id: 'b', text: 'Indecision — the buyer group\'s fear of messing up outweighs their fear of missing out' },
      { id: 'c', text: 'Buyers who have never heard of LinkedIn' },
      { id: 'd', text: 'Ad blockers' },
    ],
    answer: 'b',
    explain:
      'Rule #1: "Recognize that indecision is the enemy." Fear of Messing Up is bigger than Fear of Missing Out, and the slide cites Forrester: 40% of deals get stuck because the buyer group cannot agree.',
    ref: `${S} — PDF pages 17–18`,
    plan: 'Reduce the risk of deciding',
  },
  {
    id: 's3-buyability',
    stage: 'Message',
    topic: 'Brand strategy',
    type: 'mcq',
    title: 'Sell buyability, not capability',
    prompt: 'Which headline best applies Rule #2 for Northbeam?',
    options: [
      { id: 'a', text: '"200+ features. The most powerful routing engine in APAC."' },
      { id: 'b', text: '"Now 15% cheaper than last year."' },
      { id: 'c', text: '"Rolled out in six weeks by logistics teams like yours — with support at every step, so it\'s a decision you can defend."' },
      { id: 'd', text: '"We are the future of logistics."' },
    ],
    answer: 'c',
    explain:
      'Rule #2 says three of the five top decision drivers are about group dynamics, not price or features — the top one being "felt I could defend the decision if it went wrong", alongside managing bumps in the road and an aligned group.',
    ref: `${S} — PDF page 19`,
    plan: '"A decision you can defend"',
  },
  {
    id: 's3-buying-group',
    stage: 'Audience',
    topic: 'Audience strategy',
    type: 'multi',
    title: 'Reach the hidden buyers',
    prompt:
      'Northbeam sells to mid-sized logistics firms. Select every member of the buying group your campaign should reach.',
    options: [
      { id: 'ops', text: 'Head of Operations' },
      { id: 'it', text: 'IT / data lead' },
      { id: 'cfo', text: 'Finance director' },
      { id: 'proc', text: 'Procurement manager' },
      { id: 'students', text: 'University students' },
      { id: 'jobs', text: 'Members open to new jobs' },
    ],
    answer: ['ops', 'it', 'cfo', 'proc'],
    explain:
      'Rule #3: being known by experts is not enough. The slide cites LinkedIn and Bain: vendors are 20x more likely to be bought when known by the whole buyer group. Buying groups average 6 people in SMB and 20+ in enterprise (Gartner, as cited).',
    ref: `${S} — PDF pages 17 and 20`,
    plan: 'The whole buying group',
  },
  {
    id: 's3-targeting',
    stage: 'Audience',
    topic: 'Audience strategy',
    type: 'match',
    title: 'Configure the targeting',
    prompt: 'Match each requirement to the LinkedIn first-party targeting option that delivers it.',
    left: [
      { id: 'accounts', text: 'Reach people at 50 named target companies' },
      { id: 'senior', text: 'Only directors and above' },
      { id: 'industry', text: 'Only people working in logistics' },
      { id: 'retarget', text: 'Re-engage people who watched Northbeam\'s video' },
    ],
    right: [
      { id: 'r1', text: 'Account Targeting' },
      { id: 'r2', text: 'Job Seniority' },
      { id: 'r3', text: 'Company Industry' },
      { id: 'r4', text: 'Retargeting' },
    ],
    answer: { accounts: 'r1', senior: 'r2', industry: 'r3', retarget: 'r4' },
    explain:
      'The presentation framed LinkedIn\'s first-party data as company attributes (name, industry, size), job attributes (title, function, seniority, years of experience), member attributes, and account, contact and retargeting options plus predictive audiences.',
    ref: `${S} — PDF page 14`,
    plan: 'Accounts · seniority · industry · retargeting',
  },
  {
    id: 's3-b2c',
    stage: 'Audience',
    topic: 'Audience strategy',
    type: 'mcq',
    title: 'Side quest: a B2C client',
    prompt:
      'A private bank (fictional) asks whether LinkedIn suits its wealth-management launch, a high-consideration consumer product. What did the presentation argue?',
    options: [
      { id: 'a', text: 'No — LinkedIn is for B2B only' },
      {
        id: 'b',
        text:
          'Yes — members increasingly share life moments and aspirations, celebrate career growth, and include investors across the wealth spectrum; LinkedIn is where professionals become premium consumers',
      },
      { id: 'c', text: 'Only if the bank targets students' },
      { id: 'd', text: 'Only through job ads' },
    ],
    answer: 'b',
    explain:
      'Section 3 of the deck says LinkedIn has a unique value proposition for high-consideration B2C. It cites a LinkedIn study (July 2025, Indian respondents) in which 75% of members say they share more of themselves, and LinkedIn internal data on active investors from mass market to ultra-high-net-worth. Rep-only custom segments such as Mass Affluent and High Net Worth were also shown.',
    ref: `${S} — PDF pages 15 and 27–31`,
    plan: 'Also fits high-consideration B2C',
  },
  {
    id: 's3-peers',
    stage: 'Content',
    topic: 'Brand strategy',
    type: 'mcq',
    title: 'You are shortlisted',
    prompt: 'Northbeam is on a buyer\'s shortlist. Which content does Rule #4 suggest will matter most now?',
    options: [
      { id: 'a', text: 'A spec sheet proving the product is better' },
      { id: 'b', text: 'A price comparison showing Northbeam is cheaper' },
      { id: 'c', text: 'Customer stories and peer recommendations showing previous success' },
      { id: 'd', text: 'A brand anthem video with no product' },
    ],
    answer: 'c',
    explain:
      'Rule #4, "Let your customers sell for you": once vendors are shortlisted, peer voices decide. The slide (LinkedIn, Bain & Company) ranks "had previous success" and "heavily recommended" well above "promised to be a better product" or "was cheaper".',
    ref: `${S} — PDF page 21`,
    plan: 'Customer proof & peer voices',
  },
  {
    id: 's3-digital-natives',
    stage: 'Content',
    topic: 'Content strategy',
    type: 'mcq',
    title: 'Design for digital-native buyers',
    prompt:
      'Most of Northbeam\'s buyers are now Millennials and Gen Z. Which content plan matches what the presentation said digital natives expect?',
    options: [
      { id: 'a', text: 'A 40-page PDF behind a long registration form' },
      { id: 'b', text: 'Ungated guides, short video and transparent explanations of how its AI works, making Northbeam easy to compare and buy' },
      { id: 'c', text: 'Cold calls only' },
      { id: 'd', text: 'Print brochures at trade shows' },
    ],
    answer: 'b',
    explain:
      'The slides say B2B marketers must adapt for digital natives, who expect a frictionless buying experience: ungated content, video and AI transparency. B2B brands must be easy to compare and easy to buy from.',
    ref: `${S} — PDF pages 22–26`,
    plan: 'Ungated, video-led, transparent',
  },
  {
    id: 's3-citable',
    stage: 'Visibility',
    topic: 'AI search & LLMs',
    type: 'mcq',
    title: 'Which article gets cited?',
    prompt:
      'The deck cited Similarweb: 83% of AI-assisted searches end without a click, and "LinkedIn shapes what LLMs trust". Northbeam drafts four LinkedIn articles. Which is most likely to be cited by AI search?',
    options: [
      { id: 'a', text: 'A 150-word personal update about the team offsite' },
      { id: 'b', text: 'An opinion piece with no headings, no data and no named tools' },
      { id: 'c', text: '"How to choose route-planning software": clear headings, a side-by-side comparison, named tools, bullet points and hard data, about 1,000 words' },
      { id: 'd', text: 'A repost of a two-year-old press release' },
    ],
    answer: 'c',
    explain:
      'The Meltwater 2026 data presented: top-cited articles use clear headings, bullet lists, named companies or tools and hard data; strong formats include "how to choose" guides and comparisons. The deck also says AI favours original, fresh, educational content and recommends articles of 800–1,200 words. Because buyers may never click through, being citable on trusted platforms (LinkedIn is cited as the #2 most-cited domain, Meltwater 2026) matters more than the website alone.',
    ref: `${S} — PDF pages 34, 37–38, 45 and 48–49`,
    plan: 'Citable "how to choose" guides',
  },
  {
    id: 's3-voices',
    stage: 'Visibility',
    topic: 'Thought leadership',
    type: 'mcq',
    title: 'Who should post?',
    prompt: 'Northbeam has no famous influencers. What does the presentation recommend?',
    options: [
      { id: 'a', text: 'Wait until the company page has 100K followers' },
      { id: 'b', text: 'Activate credible voices — executives, employees, analysts — aim for authentic engagement (10+ quality comments). You don\'t need virality to be cited' },
      { id: 'c', text: 'Pay for a celebrity to repost the company page' },
      { id: 'd', text: 'Post once a quarter to avoid fatigue' },
    ],
    answer: 'b',
    explain:
      'The deck notes 35% of citations came from members with fewer than 10K followers ("you don\'t need virality to be cited"), and recommends activating trusted voices with 3K+ followers, aiming for 10+ comments, and posting educational content 2–3 times a week.',
    ref: `${S} — PDF pages 47, 49–50`,
    plan: 'Executives & employees as experts',
  },
  {
    id: 's3-loop',
    stage: 'Visibility',
    topic: 'Paid & organic',
    type: 'order',
    title: 'Power the loop',
    prompt: '"Paid amplification doesn\'t buy citations, it powers the loop that earns them." Put the loop in order, starting with paid.',
    items: [
      { id: 'paid', text: 'Paid amplification' },
      { id: 'eng', text: 'Engagement / signal' },
      { id: 'index', text: 'LLM indexing' },
      { id: 'rec', text: 'Recommendation' },
      { id: 'disc', text: 'More discovery' },
    ],
    explain:
      'Paid media puts strong content in front of more people; the engagement it earns is a signal; content gets indexed by LLMs; it is recommended in AI answers; that drives more discovery — and the loop continues.',
    ref: `${S} — PDF page 53`,
    plan: 'Paid fuels the organic loop',
  },
  {
    id: 's3-formats',
    stage: 'Formats',
    topic: 'Ad formats',
    type: 'match',
    title: 'Choose the formats',
    prompt: 'Match each piece of Northbeam content to the paid format the presentation linked to it.',
    left: [
      { id: 'ceo', text: 'The CEO\'s post on fleet-routing lessons' },
      { id: 'article', text: 'A long-form "how to choose" newsletter' },
      { id: 'webinar', text: 'A live product webinar' },
      { id: 'dm', text: 'A guided conversation in LinkedIn inbox with "Tell me more" choices' },
    ],
    right: [
      { id: 'r1', text: 'Thought Leader Ads' },
      { id: 'r2', text: 'Newsletter and Article Ads' },
      { id: 'r3', text: 'Event Ads' },
      { id: 'r4', text: 'Conversation Ads (Sponsored Messaging)' },
    ],
    answer: { ceo: 'r1', article: 'r2', webinar: 'r3', dm: 'r4' },
    explain:
      'Thought Leader Ads amplify posts by employees and executives; Newsletter and Article Ads promote long-form content; Event Ads promote live events; Conversation Ads run inside LinkedIn Messaging with clickable choices. Other formats shown included Boosted video, Single Image, Carousel and Connected TV Ads.',
    ref: `${S} — PDF pages 54 and 56–59`,
    plan: 'Thought Leader · Article · Event · Conversation',
  },
];
