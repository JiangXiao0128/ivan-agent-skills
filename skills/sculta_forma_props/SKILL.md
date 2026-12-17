# Sculta (formerly Forma) — agent-made hard-surface props for 命典 / UE

## Source, license, audit
- Upstream: wrong-nebula/sculta (renamed from forma 2026-12-07),
  GPL-3.0-or-later. Own-wording guidance only; no upstream code,
  SKILL.md text, or binary vendored. SkillSpector static scan
  (`--no-llm`) 2026-12-17 on upstream SKILL.md: 10/100 LOW SAFE.
  Full-repo scan not run (25MB, timed out); binary not executed.
- License boundary (not legal advice): running Sculta as a separate
  CLI/MCP tool to produce a GLB is a different case from linking its
  Rust crates/WASM into a distributed product. Do not embed it in the
  demo/毕设 binary or a shipped Linmiu build without re-checking GPL
  obligations. Output meshes are your work product; keep the tool
  external and replaceable.

## When to use
Hard-surface props, architecture pieces, mechanical objects for
命典/罪人之城: seals, lamps, keys, shrine furniture (Impervia
European steam-Gothic, no East-Continent elements), demo blockout
assets. Not for characters, sculpting, cloth, animation, or
material painting — those stay Blender/UE.

## Workflow
1. Brief first: silhouette, dimensions in metres, story function,
   which scene/level it serves. One prop per run.
2. Write a short declarative pipe expression; prefer semantic
   selectors over fragile face indices. Keep the script in the
   project repo next to the exported asset (recipe = source).
3. Strict/manifold check must pass: watertight, volume, bounding
   box reported. A failed check is a failed prop, not a warning.
4. Export GLB (metres, Y-up) + a preview render; eyeball the
   four-view image before importing. Check scale against a known
   UE reference (door 2.1m, character ~1.8m).
5. Import into a UE project copy first, never straight into the
   demo master. Fix pivot/UV/material slots in UE; Sculta PBR
   factors are starting points, not final materials.
6. Record provenance: script, tool version, date, where used.
   If the prop ships, the recipe lets you rebuild without the tool.

## Limits to state plainly
- Very young project (created 2026-12-02), fast releases, known
  boolean edge-case failures. Verify every mesh; do not batch-trust.
- No skeleton/animation/morphs survive GLB round-trip.
- STEP export is faceted/analytic mix; not a CAD replacement.
- Install only pinned releases, verify checksums, never
  `curl | sh` unreviewed, MCP server scoped with a root directory.
