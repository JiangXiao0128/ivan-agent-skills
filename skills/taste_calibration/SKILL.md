# Taste Calibration — anti-slop judgement for showcase pages and copy

## Source, license, audit

- Adapted 2026-12-17 from Leonxlnx/taste-skill
  (https://github.com/Leonxlnx/taste-skill, MIT, commit 952435f,
  skill version 2.5.1 at audit). Own-wording extraction of its taste
  heuristics only, re-scoped under the user's Humanistic Glass record;
  no upstream text, references, scripts, assets or templates are
  vendored here.
- SkillSpector static scan (`--no-llm`) 2026-12-17: **72/100 HIGH,
  DO_NOT_INSTALL**, 16 findings, on the instruction surface
  (`SKILL.md` + `references/`, 21/23 components fully inspected).
  All 16 are keyword false positives on manual inspection (14
  "analysis-evasion" hits on the filename `sections.md`, one
  "system prompt leakage" on the words "print rules", one
  "MCP rug pull" on a mention of `npx skills`). The full-directory
  scan (1631 files, 40 MB of bundled assets) and a scripts-included
  scan both exceeded the time budget and were stopped; the scripts
  were audited by reading instead. The genuine risks are real and
  are **not adopted**: a `Stop` hook that runs `gate.mjs`, Node
  checker/dealer scripts, network fetching of photographs and icons,
  and `install.sh`. Nothing upstream is executed, hooked or copied.
- Sponsor/promotional material excluded entirely: the README sponsor
  table (SerpApi, interfaces.dev, React Bits, IMG.LY, Sent.dm,
  BrandPush.co) and the TasteCode desktop-app promotion. None of it
  appears in the upstream skill body, and none is carried here.
- Also not adopted: the checker/gate/copy-lint enforcement machinery
  (detector territory, covered elsewhere), the random "deal" system
  for palettes/type/layouts, the bundled UI-fragment/photo/icon
  asset kit, the absolute violet ban (conflicts with the Humanistic
  Glass dusk-iris accent candidate), radius-by-trade and square
  place pages, exact one-section-per-screen heights, dealt font
  pairings and its font ban list, and hover timing numbers
  (`ui_animation` owns motion).
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## Scope and precedence

This skill calibrates taste on **showcase surfaces**: landing pages,
product/game/IP presentation pages, portfolios, and the copy on them.
It does not govern tools, dashboards or data notebooks, where density
and repeated structure are correct (`dashboard_honest_data` and
`ui_ux_audit` own those). Humanistic Glass governs tokens, surfaces
and type roles; `frontend_design` governs subject-first direction.
Where this skill and Humanistic Glass disagree, Humanistic Glass
wins and the disagreement is named, not averaged.

## 1. The kind of subject sets the effect budget

- Classify the subject before styling anything: is the thing itself
  technical (software, game, hardware) or not (a place, a physical
  product, people for hire)? Effects follow the subject, not the
  designer's appetite.
- Shader grounds, scroll scenes, dark hero bands and animated loops
  belong only where the subject is technical. A non-technical page
  earns variety from photographs, type scale, composition and flat
  colour — an effect there reads as decoration apologising for
  missing material.
- Budget per page: at most one effect and one or two deliberate
  "moments" (a type-led or photo-led set piece). Everything else
  stays quiet. A page where every section performs has no hierarchy.
- For IP/game pages the world's own key art and material lead; an
  effect never stands in for missing world material.

## 2. Show the real thing

- The subject appears big and whole where it is introduced, not
  mid-size inside a grey panel on a grey ground. If the page sells
  a thing, the thing is the largest object on the first screen.
- Every headline promise is pictured. A claim about a feature,
  a room, a character or a workflow gets a visual that shows that
  exact thing, or the claim is cut.
- A different view per section; the same object or photograph never
  carries more than about three sections. After that, another kind
  of material the brief supports takes over (use, parts, people,
  world, process).
- Software is shown as its own interface doing its own work — the
  diff with its Accept action, the invoice, the calendar — never a
  generic dashboard, chat window or stat card standing in for it.
- Real marks stay real: a known product's icon or a client's logo
  is used as-is, never redrawn, tinted or approximated. A fictional
  mark is designed, not borrowed.
- Stand-in material is labelled as stand-in in the handover report,
  never passed off as the client's product, people or place, and
  never shown wearing another maker's name. Slots for material the
  client will supply (trailer, key art, screenshots) are built to
  read finished now with a named stand-in, never left empty.
- No caption under a visual that explains, labels or apologises for
  it; if the picture needs a sentence to make sense, replace the
  picture. Licence credits consolidate into one footer line.
  (Editorial captions that add information the image cannot carry
  are a deliberate exception, not a default.)

## 3. Alignment is the cheapest form of polish

- One content column with equal left and right edges from header to
  footer. Every block starts on the left line or a column start and
  ends on a column end; nothing bleeds out to one side only.
- Two text lines per page: the left line and one split line, chosen
  before building and reused on every split. Centred or right-set
  blocks wider than half the column move left.
- Card rows are full and one height per row; the first card sits on
  the left line, the last on the right. No staggered, tilted,
  peeking or overlapping elements, and no dead space beside a short
  text block.
- All spacing comes from one scale. Ad-hoc margins are how a page
  starts to look assembled rather than designed.
- One system per page: one button pair, one radius family, one
  hairline weight, one link look, one card recipe. A second style
  for the same job is a taste failure, not variety.

## 4. Cards: two levels, never three

- Nesting stops at card → panel → content. A card holding a
  patterned panel holding a white UI card reads as three boxes and
  instantly cheapens the page. The panel must read as a picture or
  a calm field, not as another frame.
- The card itself is barely there: one surface step off the page, a
  hairline, generous padding. Colour and interest live inside the
  panel, not in the card chrome. No resting drop shadow doing the
  separation work.
- Nested corners form one family: inner radius ≈ outer radius minus
  the inset between them. Titles level across a row; panel edges
  align with text edges.
- The fragment inside sits at true size and may be cut by the panel
  edge — a glimpse of something bigger — never shrunk to a toy
  floating centred with even ground all round.
- Card text is reading text: full ink at reading size. Small grey
  card paragraphs are the single most reliable template tell;
  muted colour is for labels and meta only.

## 5. Colour and type restraint (within Humanistic Glass)

- The interface stays roughly 90–95% neutral; colour arrives from
  the subject — photographs, product, key art, real logos. One
  accent at most, spent on the primary action, focus and small
  marks, a few percent of any screen. Exactly one filled button
  marks the main action in any view.
- Highlight by contrast and size, never by colouring words or
  putting marker bars behind them. Colour inside a word is a
  once-a-page event at most.
- Reading text is full ink at 16px or more; muted tones only for
  labels, dates and meta. Nothing under 13px anywhere. One size per
  kind of element across the page, and a statistic never outgrows
  the heading above it.
- Labels in sentence case at medium weight; tracked-out capitals
  and small-caps eyebrows are template chrome. A number never
  breaks from its unit. Headline weight stays moderate — size and
  tight tracking carry it, not bold-and-big.
- Words over a photograph only where the crop is calm and dark at
  every width, or on a solid surface; no gradient scrim rescuing a
  busy image.

## 6. Composition: one idea, varied shapes

- Each section carries one idea and one main action. Two competing
  actions on one screen means the section has not decided what it
  is for.
- Vary the composition between sections; never run the same
  structure (eyebrow, claim, lede, three cards) down the whole
  page. Variety comes from layout and material, not from adding
  effects.
- No fact stated twice in different words, and no section half
  empty. Length follows the material: a section with little to say
  is short, not padded to match its neighbours.
- A rough word budget per screen keeps copy honest; when a screen
  needs far more words than its neighbours, it is probably two
  sections or an unmade decision.

## 7. Copy taste: specifics over adjectives

- The first screen says plainly what is offered, for whom, with one
  hard fact. Headings name things (a noun in every heading);
  buttons are a verb plus its object. The page never talks about
  itself or how it was built.
- Specifics come from the brief or not at all. Invented detail —
  a plausible time, batch number, percentage or anecdote produced
  because detail persuades — is worse than a plain line. Without
  the fact, write the plainer sentence.
- An adjective standing in for a fact is a tell: "seamless" for the
  setup steps, "powerful" for the figure, "robust" for the failure
  case. Replace each with the step, figure or case. The same for
  virtue words about oneself (honest, calm, thoughtful, truly):
  a page never calls itself honest; it shows an admission or a
  number. Chinese copy has its own set （赋能、抓手、闭环、一站式、
  极致体验） — same test, same fix.
- Numbers live in the sentence they prove, with their unit and
  source in the brief. A strip of three figures over one-word
  labels under the hero is a model-page fingerprint; round,
  unsourced proof figures ("3× faster", "98% satisfied") are cut.
- Rhetorical devices are budgeted, not banned: contrast frames
  ("not X, but Y" and its substitutes *rather than / instead of /
  without the*), negation runs, two-fragment headings ("X. Y."),
  number-pair headings and the dry quip ending each paragraph are
  each fine once and a tell in clusters. Count substitutes together
  with the original; the fix is usually stating the positive fact
  alone and ending on information.
- One register per client, chosen from the subject's own voice —
  not one warm, wry, literary house voice for every page. A brand
  name's metaphor is spent once or never. Testimonials and people
  exist only when the brief supplies them; never invent reviews,
  customers or a default cast of names.
- Microcopy is written, not left stock: form errors, empty states
  and confirmations carry the same register as the hero. A
  hand-tuned headline over a default error message is where the
  template shows.
- Over-correction breeds its own tells: banning hype produces calm
  vocabulary, banning threes produces pairs, demanding specificity
  produces invented numbers. After applying any rule, check what
  habit it created.

## 8. Taste pass before calling it done

Look at screenshots at desktop and phone widths and check, in order:
the subject is big, whole and pictured per promise; edges line up
and rows are full; no third level of boxes; no small grey reading
text; accent is a few percent with one filled action per view; no
section repeats the previous structure; copy has a hard fact early,
no invented specifics, no adjective doing a fact's job. Fix by
removing or replacing material before adding decoration. Systematic
measurement (widths, states, contrast, keyboard) belongs to
`ui_ux_audit`; this pass is judgement, not detection.
