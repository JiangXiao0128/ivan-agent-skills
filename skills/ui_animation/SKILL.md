# UI Animation — quiet motion for glass chrome and solid content

## Source, license, audit

- Adapted 2026-12-17 from the single `ui-animation` skill in
  mblode/agent-skills (https://github.com/mblode/agent-skills, MIT, commit
  63e973e at audit) — that one skill only, not the rest of the collection.
  Own-wording adaptation, re-scoped to the user's Humanistic Glass rules;
  no upstream text, references or scripts are vendored here.
- SkillSpector static scan (`--no-llm`) of the upstream skill directory at
  install, 2026-12-17: 68/100 HIGH, DO_NOT_INSTALL (6 findings). The three
  HIGH findings were inspected and are keyword false positives (reference
  tables flagged as analysis evasion). The genuine items are its
  reverse-engineering scripts: `extract_frames.py` shells out to ffmpeg
  via subprocess and the skill text suggests installing ffmpeg / Python
  packages. Those scripts are **not adopted**: if motion ever needs
  measuring from a recording, fetch at a pinned commit, re-scan, and run
  only on the user's own recordings in an isolated environment.
- Also not adopted: interface sound effects, scroll-driven marketing
  reveals as a default, and named text-effect specs. Sound or scroll
  choreography only when the user explicitly asks.
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## House rules first (Humanistic Glass)

Motion here serves orientation, not display. Glass floating chrome
(toolbar, palette, drawer, menu, segmented control) may move; solid
content mostly should not. No glow, no light sweeps, no shimmer, no
black-purple anything, no looping decoration, no entrance choreography on
page load. If a motion would still be noticed on the fiftieth use, it is
too much for a high-frequency surface.

## Decide before animating

Four questions, in order: should this animate at all? What does the motion
report (feedback, orientation, continuity)? How often will the user see
it? What is the smallest motion that reports it? Delight scales inversely
with frequency: rare moments may have character, daily actions must be
nearly invisible. Keyboard focus and repeated navigation are immediate —
a state may animate only if focus and task completion never wait for it.

## Timing defaults

Routine UI stays under 300ms; scale duration with distance travelled.

| Element | Duration | Easing |
|---|---|---|
| Press feedback | 100–160ms, starts at 0ms on `:active` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| Tooltip, small popover | 125–200ms (first one; later ones in a group open instantly) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Dropdown, menu, select | 150–250ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Drawer, modal, glass overlay | 200–350ms | enter `cubic-bezier(0.22, 1, 0.36, 1)`, exit faster |
| Move/slide on screen | 200–300ms | `cubic-bezier(0.25, 1, 0.5, 1)` |
| Hover colour/opacity | ~200ms | `ease` |
| Hover transform | 100–150ms | enter curve |

Asymmetry: occasional surfaces enter slightly slower and exit fast
(~140ms). High-frequency ephemeral UI inverts it — enter instantly, exit
with a brief 100–150ms fade — so the action feels immediate. Avoid
`ease-in` for UI; it starts slow and reads as lag. These values mirror
the `motion` tokens in the Humanistic Glass DESIGN.md template; change
them there first, then here.

## Continuity rules

- Elements present in both states transition in place; never duplicate a
  persistent element or hard-cut between views that share components.
- Direction matches layout: forward moves one way, back reverses it.
- Overlays emerge from their trigger: `transform-origin` at the trigger
  for popovers/menus (modals stay centred), entrance scale 0.9–0.96,
  never from `scale(0)`. Where shapes allow, the trigger becomes the
  surface.
- Confirm in place: the button becomes "Copied", holds, reverts. Corner
  toasts only for results with no on-screen origin.
- Paired states animate together with shared duration and easing (overlay
  + backdrop, open + close, hover + focus + pressed). Mismatched timing
  is the usual cause of "feels off".
- One entrance per container: if the panel slides in, its content is
  already visible on arrival; do not also stagger the children. Staggers,
  when used, are 30–50ms steps, total under 300ms, most important first.

## Implementation order and mechanics

CSS transitions > Web Animations API > CSS keyframes > JS rAF. Transitions
retarget mid-flight; keyframes restart from zero, so keyframes are only
for predetermined sequences. Animate `transform` and `opacity`; colour
and background-color are acceptable for state feedback. Never animate
layout properties (`width`, `height`, `top`, `left`) outside a deliberate
container morph, and never `transition: all` — list properties explicitly.
Keep blur small (a 2px blur can hide a rough crossfade; large animated
blur is expensive and reads as glow-adjacent — avoid on glass chrome).
Use `@starting-style` for DOM entry with a mounted-attribute fallback.
Disable transitions during theme switches so every themed property does
not animate at once. Toggle `will-change` only around heavy motion;
pause any looping animation off-screen and when the tab is hidden. Do
not start an animation and expensive work in the same tick.

Springs: reserve for direct manipulation and rare, characterful moments,
not routine chrome. Configure by feel parameters (damping/response or
stiffness/damping/mass) with slight or no overshoot for UI surfaces;
overshoot on a toolbar reads as playfulness the house style does not want.
Interruptible always: a spring or transition must retarget from its
current value and velocity, never jump.

## Gestures and drag

During direct manipulation the element is locked to the pointer with no
easing; easing begins only after release, carrying the release velocity
into the settle (velocity handoff, momentum projection to the resting
point). Boundaries resist with friction/damping instead of hard stops.
Use pointer capture, set `touch-action` deliberately (manipulation for
tappable controls; pan directions explicit for draggable surfaces), and
keep a non-gesture path to the same action — swipe-only is an audit
finding, not a feature.

## Reduced motion and other preferences

`prefers-reduced-motion: reduce` replaces spatial travel, scale and spring
with instant state change or a restrained opacity fade; looping
decoration pauses. Do not use a global `* { transition: none }` — it also
strips the opacity/colour feedback reduced-motion users still rely on.
JS-driven animation must check the preference in JS too; a CSS media
query does not reach it. Pair with `prefers-reduced-transparency` for
glass (solid surface, no blur) per the liquid-glass rules. Gate hover
motion behind `@media (hover: hover) and (pointer: fine)` so touch taps
do not replay hover states.

## Anti-patterns

- Animating on mount with no user trigger; scroll-revealing product UI or
  every section; icon flair (hover wiggles, idle loops) — an icon moves
  only to report a state change.
- Tooltip delay/animation repeated across a toolbar group after the first.
- Easing on scrubbed (scroll-driven) motion: scroll position is the
  clock, so it must be linear with no duration — the one place that rule
  applies.
- Entrance and exit as mirror images when the interaction is asymmetric;
  measure/design open and close separately.
- Motion that delays the result: spinners where a skeleton or instant
  optimistic state belongs, celebrations blocking the next action.

## Validation (evidence, not vibes)

- Retoggle rapidly: transitions retarget instead of restarting.
- Slow playback to ~10% in browser dev tools to catch timing/origin
  errors invisible at full speed.
- Grep the change for layout-property transitions and `transition: all`.
- Exercise the same task under reduced-motion and reduced-transparency.
- Check both themes and a phone width; confirm focus is never waiting on
  an animation and nothing essential appears on hover only.
