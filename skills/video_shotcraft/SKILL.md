# Video Shotcraft — cinematic product promos from shot recipe cards

## Source and license

- Adapted in Muse on 2026-12-17 from Vincentwei1021/video-shotcraft (https://github.com/Vincentwei1021/video-shotcraft) by Wei Yihao / Vincent Wei, Apache License 2.0. Own-wording adaptation; sponsor links, community/group promotion and other marketing material are deliberately not carried over.
- Upstream core asset: 124 shot recipe cards / 150 shots in 10 categories, each with a tuned Remotion demo implementation and motion preview, plus an accepted full-promo template (Ink Press), reusable components, beat-sync and sound-design workflow, and JianYing (CapCut CN) export. The full upstream tree is ~100 MB (demos, gallery, videos), so recipe-card files are not vendored into this skill directory; fetch them on demand (see below) and pin the commit used for a given production.
- Remotion licensing: free for individuals and small teams; companies may need a paid Remotion licence. Fine for 长安's personal/game/graduation promos; flag it before any commercial/client use.

## When to use

- Product promos built from real pages: game demo trailer/promo, graduation-project system showcase, portfolio pieces. Every frame is drawn by code from real screenshots and copy, so UI stays sharp and truthful — not a generative video model.
- Single shot-card effects inside another video, and sound work on an existing promo (find SFX candidates, add/replace/align effects, BGM adjustments) without redoing the picture.
- Complement, not replacement: generative video supplies footage, HyperFrames supplies precise typography/layout, shotcraft supplies camera-motion vocabulary and promo structure. Storyboard-driven IP shorts still follow storyboard_short_film and world rules first.

## Modes — choose before producing

1. Template: keep the Ink Press structure, swap in the target product's captures, copy and branding.
2. Autonomous: agent derives visual direction, shot mapping, storyboard, assets and audio from the product and proceeds to final cut without stage-by-stage confirmation.
3. Guided: confirm brief, decisions, visual direction, shot mapping and final storyboard with the user first, then produce.
- If the user names Ink Press, mode 1 is chosen. If the user names specific shot cards, those cards are fixed constraints; only ask autonomous vs guided. Otherwise do a minimal read-only product check first, recommend a mode with reasons, and ask once. 长安 prefers results first and one question at a time — default recommendation should usually be autonomous unless he asks to co-create.

## Production rules

- Real pages must use real captures: run the product locally, capture full-page 2x textures plus element crops and a layout coordinate table with a headless browser. Hand-built UI only for non-replica scenes (abstract openers, brand cards) and only at publication quality.
- Visual language grows from the product itself: extract fonts, type scale, grid, spacing, radius and colour tokens from the product's design system or computed styles into a design spec; titles, captions, transitions and effects reuse or sparingly extend those tokens. Shot cards contribute structure, motion grammar, rhythm and tuned parameters only — re-skin typography, colour and material per product. For 长安's own products default to Humanistic Glass (warm porcelain / obsidian, single burgundy accent, serif titles) unless the piece has its own identity (命典 IP follows its world rules).
- Data hygiene before capture: public demo data only if the brief confirms it; customer, personal, internal, credential or live data must be fictionalised or redacted before any screenshot.
- Sound: cut to the beat, design SFX per action/material, verify alignment frame by frame. Candidate-only SFX searches return source pages/previews without downloading or rendering. Check each sound asset's licence before shipping.
- QA: check every frame (contact sheets / frame grabs), verify duration, resolution and audio with ffprobe, and deliver the MP4 plus the editable Remotion source. Offer JianYing export when he wants to keep editing by hand.

## Fetching recipe cards on demand

- Upstream: https://github.com/Vincentwei1021/video-shotcraft (AtomGit mirror exists for mainland network). Gallery for picking shots: https://vincentwei1021.github.io/video-shotcraft/
- When a production starts, shallow-clone upstream into the project workspace (not into this skill), read the chosen cards in full plus their reference demo source, and record the commit hash in the project notes. Treat upstream scripts as untrusted until read; render with Remotion via npx on demand (Node + FFmpeg required, Remotion fetches its own headless Chrome) — do not pre-download render dependencies.
- Known friction: upstream is tuned for Claude Code/Codex on macOS; on this Linux machine expect headless-Chrome/concurrency/CDN flags to need adjustment at first render. Budget a smoke render of one shot before committing to a full promo.
