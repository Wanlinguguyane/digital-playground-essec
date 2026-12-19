// Session 2 — Building an AI Marketing Team: A lite agentic workflow with Claude (Nick Goh)
// Page references are actual PDF page numbers of "ESSEC Digital Platform AI Marketing Team 2.pdf".
// The client "Halden & Co." is a FICTIONAL scenario created for this game.
// References to "Terra" describe the presentation's own demo, itself a fictional educational scenario.

const S = 'Session 2';

export const clientBrief = {
  client: 'Halden & Co.',
  product: 'Monsoon Reserve — a premium cold-brew tea range',
  market: 'Singapore',
  note: 'Fictional client created for this game. Not a real company.',
};

export const session2Challenges = [
  {
    id: 's2-roles',
    stage: 'Staffing',
    topic: 'Team roles',
    type: 'match',
    title: 'Staff your AI agency',
    prompt: 'Halden & Co. has signed. Match each AI team member to the output it hands on.',
    left: [
      { id: 'writer', text: 'Brief Writer' },
      { id: 'validator', text: 'Brief Validator' },
      { id: 'strategist', text: 'Strategist' },
      { id: 'designer', text: 'Designer / Art Director' },
      { id: 'copy', text: 'Copywriter' },
      { id: 'reviewer', text: 'Reviewer' },
    ],
    right: [
      { id: 'r1', text: 'Draft brief' },
      { id: 'r2', text: 'Verdict and top fixes' },
      { id: 'r3', text: 'Big Idea one-pager' },
      { id: 'r4', text: 'Key visual (KV) concepts and assets' },
      { id: 'r5', text: 'Channel-by-channel copy' },
      { id: 'r6', text: 'Edits and sign-off' },
    ],
    answer: { writer: 'r1', validator: 'r2', strategist: 'r3', designer: 'r4', copy: 'r5', reviewer: 'r6' },
    explain:
      'The planning team (Brief Writer, Brief Validator, Strategist) and the production team (Designer / Art Director, Copywriter, Reviewer) each have one defined output, so every handoff is a concrete document rather than a loose conversation.',
    ref: `${S} — PDF pages 4–5`,
  },
  {
    id: 's2-chain',
    stage: 'Staffing',
    topic: 'Handoff chain',
    type: 'order',
    title: 'Wire the handoff chain',
    prompt: 'Arrange the six steps of the handoff chain in the order presented.',
    items: [
      { id: 'w', text: 'Brief Writer — drafts the brief' },
      { id: 'v', text: 'Brief Validator — new chat, fresh eyes' },
      { id: 's', text: 'Strategist — digests the brief, shapes the Big Idea' },
      { id: 'y', text: 'You (human) — approve and save to the knowledge base' },
      { id: 'dc', text: 'Designer + Copywriter — key visuals and channel messaging' },
      { id: 'r', text: 'Reviewer — checks brand voice' },
    ],
    explain:
      'Step 2 happens in a new chat ("fresh eyes"), so the Validator judges only what is written. Step 4 is not an AI role: it is you. The human approves the strategic direction and saves it to the knowledge base before any production work starts, so the Designer and Copywriter build on an approved foundation.',
    ref: `${S} — PDF page 6`,
  },
  {
    id: 's2-trigger',
    stage: 'Brief',
    topic: 'Automation & skills',
    type: 'mcq',
    title: 'Automate the intake',
    prompt:
      'Halden & Co. emails briefs to you at unpredictable times. Which setup, as demonstrated, lets the Brief Writer start without you copying anything by hand?',
    options: [
      { id: 'a', text: 'Ask the Copywriter to check your inbox whenever it writes captions' },
      {
        id: 'b',
        text:
          'A scheduled task that looks for the latest email labelled "Marketing Brief" and runs the Marketing Brief Builder skill on it',
      },
      { id: 'c', text: 'Forward every email to the Reviewer for sign-off' },
      { id: 'd', text: 'Paste each email into a new chat with no Project context' },
    ],
    answer: 'b',
    explain:
      'In the demo, a "Marketing Brief Builder" task was scheduled to run daily. It found the latest email labelled "Marketing Brief", ran the /marketing-brief-builder skill, saved the draft to the Project and sent a notification.',
    ref: `${S} — PDF pages 11–15`,
  },
  {
    id: 's2-skill',
    stage: 'Brief',
    topic: 'Automation & skills',
    type: 'mcq',
    title: 'What is a Skill, really?',
    prompt: 'In this workflow, each team member is set up as a Claude Skill. What does a Skill provide?',
    options: [
      { id: 'a', text: 'A separate AI model trained only on marketing data' },
      { id: 'b', text: 'Saved, reusable instructions for one role or task — what it is for, when to use it and what inputs it needs' },
      { id: 'c', text: 'A paid advertising account' },
      { id: 'd', text: 'A human freelancer booked through Claude' },
    ],
    answer: 'b',
    explain:
      'The Marketing Brief Builder skill page shows a description ("drafts a structured marketing brief… use when a campaign or project needs a brief"), a purpose, when to use it and the inputs needed. It is labelled as only adding instructions for Claude — it packages the role, not a new model.',
    ref: `${S} — PDF pages 8–10`,
  },
  {
    id: 's2-gaps',
    stage: 'Brief',
    topic: 'Brief quality',
    type: 'mcq',
    title: 'Missing information',
    prompt:
      'The client email gives the product, the launch month and the total budget, but no budget split and no exact dates. What should the Brief Writer do?',
    options: [
      { id: 'a', text: 'Invent sensible figures so the brief looks complete' },
      { id: 'b', text: 'Refuse to write a brief until every detail is supplied' },
      { id: 'c', text: 'Draft the brief and mark the missing items as "to confirm" rather than inventing them' },
      { id: 'd', text: 'Copy figures from a previous client\'s brief' },
    ],
    answer: 'c',
    explain:
      'In the demo, anything the email did not state — such as the budget split and exact dates — was marked "[to confirm]" rather than invented, and the draft ended with a list of open questions. The next step was to run it through the Brief Validator in a fresh chat.',
    ref: `${S} — PDF page 15`,
  },
  {
    id: 's2-validate',
    stage: 'Validation',
    topic: 'Brief quality',
    type: 'multi',
    title: 'Be the Brief Validator',
    context: {
      label: 'Draft brief — Halden & Co. (fictional)',
      lines: [
        'Objectives: increase awareness, sales, engagement and loyalty.',
        'Audience: everyone who drinks tea.',
        'Message: Monsoon Reserve is healthy, sustainable, premium, affordable and fun.',
        'Success: the campaign goes viral.',
        'Budget: S$120,000 total. Timing: launch in June.',
      ],
    },
    prompt: 'The Validator checks objective, audience, message and metric. Select every problem it should flag in this draft.',
    options: [
      { id: 'obj', text: 'No single primary objective — four goals compete' },
      { id: 'aud', text: 'Audience is too broad to target or write for' },
      { id: 'msg', text: 'Message is not single-minded — five claims at once' },
      { id: 'metric', text: '"Goes viral" is not a defined, measurable metric' },
      { id: 'copy', text: 'The brief does not contain finished Instagram captions' },
      { id: 'budget', text: 'Stating a total budget is not allowed in a brief' },
    ],
    answer: ['obj', 'aud', 'msg', 'metric'],
    explain:
      'The Brief Validator "checks objective, audience, message, metric" and returns a verdict with top fixes. In the demo, the revision gave every metric a definition, data source, baseline and tracking method, made one objective primary, and cut the message to one sentence. The Validator works in a fresh chat so it judges only what is on the page. Finished captions are the Copywriter\'s job later, and a total budget is a normal brief input.',
    ref: `${S} — PDF pages 4 and 17`,
  },
  {
    id: 's2-approval',
    stage: 'Strategy',
    topic: 'Human approval',
    type: 'mcq',
    title: 'The Big Idea is ready. Now what?',
    prompt: 'The Strategist has delivered a Big Idea one-pager for Monsoon Reserve. What is the correct next step?',
    options: [
      { id: 'a', text: 'Send it straight to the Designer and Copywriter' },
      { id: 'b', text: 'Ask the Reviewer to approve it on your behalf' },
      { id: 'c', text: 'You review and approve it, then save it to the Project knowledge base for the production team' },
      { id: 'd', text: 'Publish it on social media to test it' },
    ],
    answer: 'c',
    explain:
      'Step 4 of the chain is "You — approve and save to the knowledge base." Human approval is the gate between planning and production; the Reviewer checks finished work later and does not replace your decision on strategy.',
    ref: `${S} — PDF page 6`,
  },
  {
    id: 's2-knowledge',
    stage: 'Strategy',
    topic: 'Project context',
    type: 'mcq',
    title: 'One source of truth',
    prompt:
      'The Copywriter keeps writing captions that contradict the approved strategy. Based on how the demo team was set up, what fixes this?',
    options: [
      { id: 'a', text: 'Ask the Copywriter to write faster' },
      { id: 'b', text: 'Paste a summary of the strategy into every message by hand' },
      {
        id: 'c',
        text:
          'Keep the brand guide, research and every approved document (brief, strategy, messaging hierarchy) in the shared Project knowledge base, and point each skill to them',
      },
      { id: 'd', text: 'Let each role start from a blank chat so it stays creative' },
    ],
    answer: 'c',
    explain:
      'In the demo the "LVMH AI Marketing Team" Project held instructions, 28 context files, memory and the scheduled task. Each skill was run on named Project documents (e.g. the Research and Strategy Foundation for the messaging hierarchy), and the Reviewer scored work "against the brief, the research and strategy in the knowledge base". That is why approved work is saved there in step 4.',
    ref: `${S} — PDF pages 20, 22, 39 and 47`,
  },
  {
    id: 's2-bigidea',
    stage: 'Strategy',
    topic: 'Big Idea',
    type: 'match',
    title: 'Decode the demo\'s Big Idea',
    prompt:
      'In the presentation\'s demo (the fictional "Terra" handbag), the Big Idea had three layers. Match each line to its role.',
    left: [
      { id: 'nte', text: 'Nothing to Explain' },
      { id: 'aor', text: 'The Art of Renewal' },
      { id: 'mtbk', text: 'Made to Be Kept' },
    ],
    right: [
      { id: 'stance', text: 'Stance — the idea itself: object first, no defensive green headline' },
      { id: 'visual', text: 'Visual territory — how it looks: material transformation shown as a striking object' },
      { id: 'proof', text: 'Proof pillar — why believe it: longevity and care' },
    ],
    answer: { nte: 'stance', aor: 'visual', mtbk: 'proof' },
    explain:
      'Messaging Hierarchy v2 placed the Big Idea first: "Nothing to Explain" as the stance, "The Art of Renewal" as the visual territory and "Made to Be Kept" as the proof pillar, each mapped to one supporting message.',
    ref: `${S} — PDF page 24`,
  },
  {
    id: 's2-claims',
    stage: 'Production',
    topic: 'Brand voice & claims',
    type: 'mcq',
    title: 'Pick the caption',
    prompt:
      'Halden & Co. says Monsoon Reserve uses "eco-friendly packaging", but no evidence has been supplied yet. Which caption should the Copywriter hand to the Reviewer?',
    options: [
      { id: 'a', text: '"The greenest tea in Singapore — 100% planet-positive packaging!"' },
      {
        id: 'b',
        text:
          '"Slow-brewed for twelve hours. Monsoon Reserve. [Approved packaging fact — to verify]" — the product leads, the claim waits for approval',
      },
      { id: 'c', text: '"Probably the most sustainable tea you will ever drink."' },
      { id: 'd', text: 'Leave the claim out of the brief entirely and let the Designer decide' },
    ],
    answer: 'b',
    explain:
      'The demo\'s copy kept unverified material claims as bracketed placeholders ("[to verify]") and never used them as the headline: the object leads, and a claim only appears once it is approved. That protects both the brand voice and the client from unsupported claims.',
    ref: `${S} — PDF pages 23 and 35`,
  },
  {
    id: 's2-likeness',
    stage: 'Production',
    topic: 'Brand voice & claims',
    type: 'mcq',
    title: 'The face-swap request',
    prompt:
      'A team member asks the Designer to put a real celebrity ambassador\'s face onto an AI-generated campaign image for Halden & Co. What is the right call?',
    options: [
      { id: 'a', text: 'Do it — a "training only" label makes it acceptable' },
      { id: 'b', text: 'Do it, but lower the image resolution' },
      {
        id: 'c',
        text:
          'Decline: it would create a realistic image implying a real person\'s endorsement. Use an invented model, or real photography supplied by someone with the rights',
      },
      { id: 'd', text: 'Use a different AI tool that allows it' },
    ],
    answer: 'c',
    explain:
      'In the demo, Claude declined to swap a real ambassador\'s face onto the model because the image could be taken for a real endorsement once it left the class, and noted that a training label does not change what the image shows. It offered an invented model, or labelled layouts for licensed photography instead.',
    ref: `${S} — PDF page 28`,
  },
  {
    id: 's2-review',
    stage: 'Review',
    topic: 'Quality control',
    type: 'mcq',
    title: 'Read the Reviewer\'s scorecard',
    prompt:
      'In the demo, the Reviewer scored a feed post 4.3/10, noting the Big Idea "reads as a slogan rather than something you see". Which fix follows from that feedback?',
    options: [
      { id: 'a', text: 'Add more hashtags' },
      { id: 'b', text: 'Make the headline longer so the idea is explained' },
      { id: 'c', text: 'Change the image so the idea is visible in the picture — e.g. a close, crafted product moment instead of a generic scenic backdrop' },
      { id: 'd', text: 'Remove the alt text' },
    ],
    answer: 'c',
    explain:
      'The Creative Review Scorer judged work against the brief, research and strategy in the knowledge base. Its main recommendation was to move away from the generic desert scene so the idea is visible in the image; a later "hand on the clasp" image scored higher (6.7/10).',
    ref: `${S} — PDF pages 47–49 and 51`,
  },
];
