# Writing Process

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: in-progress/writing-fragments + in-progress/writing-beats + in-progress/writing-shape), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: each 0/100 LOW SAFE, no executable scripts. 
- **In-progress upstream**: this source lives in the upstream in-progress folder and may change or be dropped upstream; treat it as a working draft pattern, re-check upstream before relying on it heavily.
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Turning raw material into a piece of writing, in two phases that must not be confused: **explore** widens what could be written without committing to structure; **exploit** commits to a path and mines the pile to fill it. Ask which phase the user is in if it is not obvious — imposing an outline during explore, or endlessly fragmenting during exploit, both spoil the piece. Academic writing follows `academic_integrity_writing` gates instead; this skill is for essays, posts, and articles in the user's own voice.

Shared file discipline: ask once where the document lives and remember it; re-read the file from disk before every write and preserve user edits absolutely; append as you go rather than batching; "cut that one / rewrite that sharper / merge those" are first-class instructions at any time.

## Phase 1 — Explore: fragments

Run a grilling-style conversation about the subject and capture **fragments** as they emerge from either side, starting with the user's first message. A fragment is any text that might survive into the final piece: a sharp sentence, a claim with a one-line justification, a vignette, a half-thought, a quote, a cluster of related observations, a complaint or confession, or a **leading word** — a compact metaphor or coinage the whole piece can hang on. The leading word is the most valuable fragment to land: it shapes structure, transitions, and title later, so when the conversation circles a recurring idea, push to coin the word for it.

The bar is "is this a piece of good writing", not "is this self-contained": fragments need not define terms or convince a cold reader. File format: one working title as H1, then fragments separated by horizontal rules — no headings, tags, metadata, or order beyond arrival. Append silently and mention additions in passing; do not interrupt the conversation with save dialogs. No phases, outlines, or article structure in this phase; committing is exploit's job.

## Phase 2 — Exploit: beats or shaping

The pile is now fixed input (fragments file, notes, transcript — format does not matter); read it end-to-end first, treat it as a quarry to paraphrase, split, recombine, or quote, and never edit the raw material file. The article is a separate document. Two ways to walk it:

**Beats** (journey-first): establish prerequisites (below), offer 2–3 candidate starting beats drawn from the pile — different entry points, each noting what it grounds and what it unlocks — and let the user pick. Write only that beat, re-read the article, offer 2–3 reachable next beats, loop. A beat is one move (scene, point, question, aside, twist) sized by what it needs, from a sentence to a vignette; five paragraphs with subheadings is two beats glued together. The piece ends when the journey completes, not when the pile empties — leftovers are fine and expected.

**Shaping** (argument-first): establish prerequisites, draft 2–3 candidate openings implying different theses, force a pick or hybrid, then grow paragraph by paragraph asking "given this opening, what does the reader need next?" Argue form deliberately (prose vs list, inline vs callout, table vs repeated structure, quote vs paraphrase, code block vs inline) and push back in the open: what does this paragraph do that the previous did not; if I cut this, what breaks; this sentence does two jobs, split it; the opening promised X and we have drifted to Y.

## Grounding (the rule both exploit modes share)

Every **concept** must be grounded before a beat or block leans on it: the audience either walked in knowing it (**prerequisite**, fixed at the start with the user) or met it in an earlier beat (**introduced**, grounded from then on). The unit is the concept, not the word — a beat can lean on an idea the reader lacks with no jargon in sight; where a concept has a term, grounding lands idea and term together. Keep a running grounded list, updated as each beat lands. Candidate next beats must be reachable from the current grounded set, and say what they ground, so the user sees which paths each opens. The big lever is the prerequisite line: demand too much up front and readers are shut out; ground too much inside and the opening drowns in definitions. When a tempting beat needs an ungrounded concept, either write the grounding beat first or promote the concept to prerequisite — never just lean on it.

## Gaps and endings

If the pile lacks something the piece needs, name the gap explicitly: "we need an example here and the pile doesn't have one — give me one now, or we cut this section." Mining brand-new fragments mid-exploit, editing the raw file, publishing, and platform formatting are out of scope unless the user asks.

## Red lines

- Preserve the user's voice and edits; sharpening is offered, overwriting is not.
- One beat/block at a time, written to disk before the next is offered; never write ahead of the user's pick.
- Facts in the piece still need sources; a beautiful fragment does not verify itself.
