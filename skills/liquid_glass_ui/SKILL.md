# Liquid Glass UI — real refraction, Humanistic Glass rules

## Source, license, audit

- Adapted in Muse on 2026-12-17. Primary source: dashersw/liquid-glass-js
  (https://github.com/dashersw/liquid-glass-js, MIT, commit 78cb6cc at audit):
  vanilla JS, WebGL 2.0, `Container`/`Button` classes, shapes rounded/circle/pill,
  nested glass. Alternative: millkivey/liquid-glass
  (https://github.com/millkivey/liquid-glass, MIT, commit 352e56b at audit):
  zero-dependency, one `data-glass` attribute, Snell-law SVG displacement over the
  live backdrop in Chromium; Safari/Firefox need a named `data-glass-source`.
- Own-wording adaptation; no upstream code is vendored into this skill directory.
  At build time, fetch/pin the chosen library (exact version or commit), keep its
  MIT notice, and re-scan with SkillSpector (`--no-llm`) before first use in a
  new project. SkillSpector static scan (`--no-llm`) at install, 2026-12-17:
  dashersw repo 24/100 MEDIUM CAUTION (2 findings, both in demo/README: CDN
  script tag for html2canvas in demo index.html, placeholder clone URL —
  neither is in the library core; neutralised by pinning/vendoring, never
  loading the CDN build); millkivey `src/` 0/100 LOW, zero findings
  (recommendation still CAUTION because some analyzers were degraded).
- Manual audit notes: dashersw core (`container.js`/`button.js`/`glass.css`,
  ~1,370 lines) has no network calls, eval, cookies or storage; but it samples
  the page with html2canvas (`html2canvas(document.body)`) — the backdrop is a
  snapshot, not live: it goes stale on scroll/content change until re-sampled,
  sampling is expensive, and it rasterises whatever is on the page (exclude
  sensitive regions, never sample pages showing credentials). html2canvas is a
  real dependency despite "zero dependencies" marketing; pin it, never load from
  a floating CDN in production. millkivey refracts the live page (video, scroll,
  other glass) in Chromium and has one same-origin `fetch(..., only-if-cached)`
  for backdrop images; its optional sound/voice extras stay off unless asked.

## Standing design rules (user's Humanistic Glass — non-negotiable)

Governing record: `personal_aesthetic` (P1 Humanistic Glass main body + P2
small-element补入， grilled 2026-12-18) decides preference and adjudication;
`humanistic_glass_design_md` holds the token values. This skill only
implements the floating material inside that boundary. Liquid glass is the
user's favourite material — Apple-style real refraction — which is exactly
why its boundary matters: favourite does not mean everywhere.

- Glass is interaction material only: floating toolbar, command palette, drawer,
  menu/popover, segmented control, temporary status overlay. Main content, long
  text, tables and data cards use stable solid surfaces. Never whole-page glass,
  never a wall of glass cards, never glass-in-glass nesting beyond one level.
- Palette: warm porcelain light / obsidian dark, follow system by default.
  Single accent per mode — **wine red is the Light (daytime) accent, Klein
  blue is the Dark (night) accent** (2026-12-18 grill; the other colour does
  not join in the same mode). Dark gold is baroque ornament gold only, dusk
  violet is superseded and not enabled, ink green is eliminated. Glass tint,
  focus rings and selected states on glass take the current mode's accent
  token, never a hard-coded red or blue. No black-purple gradients, no
  glow, no oversized radii. Soft medium radius: overlays/drawers 18-20px,
  controls 8-12px, capsule only where the control is truly a capsule.
- Typography unchanged by glass: serif titles/reading, sans UI, mono numbers.
  Text on glass must keep WCAG AA contrast against the worst-case backdrop;
  if it cannot, raise tint opacity or use a solid surface instead.

## Choosing the implementation

- Muse space / single-file page / existing DOM to enhance: prefer millkivey
  (`data-glass` on existing elements, ordinary links/inputs underneath keep
  keyboard/screen-reader behaviour), with the CSS fallback below. Its live
  refraction suits floating chrome over scrolling content and shader backgrounds.
- Greenfield component set where glass buttons/containers are created in code,
  or nested glass is the point: dashersw `Container`/`Button`, accepting the
  html2canvas snapshot model — re-sample on resize and after major content
  change, debounce it, and do not put it over fast-scrolling content.
- React projects (Linmiu web etc.): wrap whichever library in one component
  file; the rest of the app must not import it directly, so it can be swapped
  or disabled in one place.

## Fallbacks and accessibility (always ship)

- Safari / no WebGL / displacement unsupported: CSS fallback
  `background: color-mix(in srgb, var(--surface) 72%, transparent);
  backdrop-filter: blur(18px) saturate(1.4); border: 1px solid var(--border);`
  with `-webkit-backdrop-filter`. The fallback is the design baseline; refraction
  is an enhancement, never load-bearing for layout or legibility.
- `prefers-reduced-transparency: reduce` → solid surface, no blur.
  `prefers-reduced-motion: reduce` → no drop travel, wobble, ripple or spring;
  state changes are instant. Respect both in JS as well as CSS.
- Focus rings stay visible on glass (current mode's accent outline — wine
  red in Light, Klein blue in Dark — with offset); glass must never
  swallow pointer events meant for content beneath except on the control itself.

## Performance budget

- At most ~6 live glass instances per viewport (one toolbar + one overlay +
  a few controls); each is a WebGL context or displacement filter. Menus and
  drawers create glass on open and destroy it on close.
- Mobile / low-power / `navigator.hardwareConcurrency` low or save-data:
  drop to the CSS fallback. Cap devicePixelRatio for glass canvases at 2.
- Pause rendering when the overlay is hidden or the tab is backgrounded;
  no requestAnimationFrame loop for static glass.
- Verify in the real target (space preview / browser): scroll under the glass,
  dark mode, reduced-motion, and a low-end viewport, before calling it done.

## Parameters (starting points, tune by eye)

- dashersw: `tintOpacity` 0.2-0.35, edgeIntensity ~0.02, rimIntensity ~0.08,
  blurRadius 5-8. Warp off for toolbars/menus (centre distortion hurts text).
- millkivey: `--glass-blur` 4-6, `--glass-depth` 30-45, `--glass-bezel` 18-26,
  accent var set to the theme accent token (wine red Light / Klein blue
  Dark, from `humanistic_glass_design_md`). `clear` type only over
  photos/video.
