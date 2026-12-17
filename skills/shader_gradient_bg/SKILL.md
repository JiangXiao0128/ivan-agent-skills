# Shader Gradient Background — warm, quiet, refracted by glass

## Source, license, audit

- Adapted in Muse on 2026-12-17. Sources: Paper Shaders
  `@paper-design/shaders` + `@paper-design/shaders-react`
  (https://github.com/paper-design/shaders, Apache-2.0, v0.0.84 / commit 0b37965
  at audit, zero runtime dependencies; mesh-gradient, grain-gradient,
  static-mesh-gradient, warp, water and ~25 more) and gradient-gl
  (https://github.com/metaory/gradient-gl, MIT, commit 7283d9b at audit:
  tiny seed-driven WebGL gradients, `gradientGL("c1.eba9", selector)`,
  one active program at a time, `program.destroy()` on unmount).
- Own-wording adaptation; no upstream code vendored here. At build time pin the
  exact package version, keep license notices, re-scan with SkillSpector
  (`--no-llm`) before first use in a new project. SkillSpector static scan
  at install, 2026-12-17: Paper `packages/` 5/100 LOW CAUTION (1 low
  supply-chain note on shaders-react package.json); gradient-gl repo 31/100
  MEDIUM CAUTION (19 findings: 1 high YARA match inside a docs social.png
  binary, 18 low supply-chain notes on example package.json files — none in
  the library module/shaders; use only the pinned library, never the examples
  or docs assets).
- Manual audit notes: Paper shaders are pure fragment shaders; the only
  `fetch` in the package reads blob image inputs the caller supplied
  (liquid-metal/gem-smoke), nothing phones home. gradient-gl is a single
  small module plus GLSL files; load it from the project's own bundle, not a
  floating CDN seed script, in anything shipped.

## Standing design rules (user's Humanistic Glass — non-negotiable)

- The gradient is a quiet colour field behind solid content, not the show.
  Low saturation, warm-leaning palette derived from warm porcelain (light) /
  obsidian (dark): e.g. porcelain, warm sand, muted clay, a whisper of burgundy
  or dark gold — never SaaS rainbow, never black-purple, never neon. If a
  screenshot reads "AI startup landing page", it is wrong; desaturate and slow it.
- Content surfaces stay solid and opaque above it; long text never sits
  directly on the animated field. The field earns its place at page edges,
  headers, empty states, login/hero surfaces — and as the backdrop that
  liquid-glass floating chrome refracts (pair with the liquid_glass_ui skill:
  gradient below, solid content, glass only on interaction overlays).
- One animated background per page. Never stack shader gradient + glass wall +
  animated logo; pick one WebGL-heavy element per view (two if one is tiny).
- Dark mode gets its own darker, lower-contrast palette, not an inverted copy;
  follow system theme by default, matching the rest of the surface.

## Choosing the implementation

- React projects (Linmiu web, Ivan Lab): `@paper-design/shaders-react`
  `MeshGradient` (colors up to 10 spots, `distortion`/`swirl` 0-1,
  `grainMixer`/`grainOverlay` for texture) or `GrainGradient` for a more
  editorial, print-like field. Vanilla: `@paper-design/shaders` mount API.
- Single-file page / Muse space / no build step: gradient-gl seed script
  (pin version) or a hand-written fragment shader inlined in the file;
  choose soft series (s/l/b) over contrast/noisy series (c/n) for this palette.
- Static contexts (print, PDF, OG image, reduced-motion): Paper
  `StaticMeshGradient` or a rendered still — same palette, no animation.

## Parameters (starting points, tune by eye)

- Speed slow: full drift cycle tens of seconds, not seconds. Paper `speed`
  ~0.1-0.25; gradient-gl seed speed digit low.
- `distortion` 0.3-0.6, `swirl` 0-0.2 (swirl reads playful; keep near zero for
  tool surfaces), grain overlay 0.05-0.15 to kill banding on porcelain tones.
- 3-5 colours maximum, neighbouring hues; one accent-tinted spot at most,
  at low alpha. Test both themes with real content over it before shipping.

## Fallbacks, accessibility, performance

- CSS fallback always underneath the canvas: layered radial-gradients in the
  same palette, so no-WebGL / JS-off / context-lost still looks intentional.
- `prefers-reduced-motion: reduce` → freeze on a still frame or the CSS
  fallback; never keep animating. `prefers-reduced-transparency` does not
  remove the background but content surfaces over it become fully solid.
- Pause when tab hidden or background scrolled out of view; cap
  devicePixelRatio at 1.5-2 for the background canvas (it is blurred colour,
  full retina is wasted fill rate); mobile/low-power/save-data → CSS fallback.
- Destroy on unmount (`program.destroy()` / shader mount dispose); leaked
  WebGL contexts are the usual failure — browsers cap ~8-16 per page, and the
  liquid-glass overlays need contexts too. Budget them together.
- Canvas is decorative: `aria-hidden="true"`, `pointer-events: none`,
  behind content (`z-index` below solid surfaces), never focusable.
