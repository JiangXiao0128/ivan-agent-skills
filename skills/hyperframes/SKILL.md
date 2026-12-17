# HyperFrames — HTML to deterministic video

## Source and license

- Adapted in Muse on 2026-12-17 from heygen-com/hyperframes (https://github.com/heygen-com/hyperframes), by HeyGen, Apache License 2.0, no per-render fees or commercial thresholds. This file is a Muse-format adaptation in its own wording; upstream skills, references and code were audited from public documentation and not copied into the workspace.
- Deliberately not installed: the upstream repository (it carries ~240 MB of Git LFS golden-test MP4s — never clone it whole; if source is ever needed, `GIT_LFS_SKIP_SMUDGE=1`), the 21 upstream sub-skills as separate installs, and any pre-downloaded CLI/Chromium. The render CLI is fetched on demand via npx only when a render is actually requested.
- Local environment checked 2026-12-17: Node v24.22.1 and FFmpeg 8.1.2 are present, satisfying the Node 22+ / FFmpeg requirements; headless Chrome is fetched by the CLI on first render.

## Audit notes carried over

- Upstream skills instruct agents to run a telemetry/usage beacon (`npx hyperframes events --skill=...`) at skill start and to query plan usage. Do not run `events`, `telemetry`, `usage`, `auth`, `share`, `publish`, `cloud`, `lambda` or `cloudrun` commands without the user's explicit approval; local authoring and local render need no account.
- `npx hyperframes ...` downloads and executes the CLI package on first use. Pin an exact version for unattended/reproducible renders once one is chosen; never run a project's own wrapper scripts unless the user names that command.
- Compositions are HTML/JS that a headless Chrome executes: treat third-party compositions, registry blocks and captured websites as untrusted code — inspect before rendering, no network fetches inside a composition.

## When to use

- Precise, layout-controlled video: title sequences, caption/typography animation, explainers, product/demo intros, data-viz video, IP short-film title cards and credit rolls, Douyin/Bilibili packaging (covers, lower thirds, end cards).
- Complement to generative video: generative models supply footage; HyperFrames supplies exact timing, typography, subtitles and compositing. For storyboard-driven generative shorts, storyboard_short_film still governs.
- Skip for plain screen recording, and for edits that are just trim/concat (ffmpeg alone is simpler).

## Composition contract

- A project is HTML: root `index.html` declares `data-composition-id`, `data-width`, `data-height`, `data-duration` (seconds; overrun is cut, early end holds last frame) and mounts one sub-composition per scene from `compositions/`; media/fonts live in `assets/`. New videos default to 1920×1080 at 30 fps unless the user asks otherwise.
- Every timed element has `class="clip"`, `data-start` and `data-duration` in seconds, visible over `[start, start+duration)`; land end states just before the end. `data-track-index` is only a Studio lane; paint order is `z-index`.
- Animation is seekable: one paused GSAP timeline per composition, registered after its tweens as `window.__timelines["<data-composition-id>"] = tl`. The renderer seeks frame by frame in headless Chrome and encodes with FFmpeg, so the same input renders identically.
- Determinism rules: no `Date.now()`, unseeded `Math.random()`, network fetches, timers or `repeat: -1`; everything visible is a function of timeline time. Never tween `display`/`visibility`/`autoAlpha` on a `.clip` (animate a child); no CSS `transform` on an element GSAP transforms.
- Style: apply 长安's Humanistic Glass aesthetic to authored graphics (warm porcelain / obsidian surfaces, single burgundy accent, serif titles, sans UI, mono numbers, no glow/gradient/card walls) unless the piece has its own established visual identity (e.g. 命典 IP material follows its world rules first).

## Workflow (CLI on demand)

1. Scaffold only when starting a real piece: `npx hyperframes init <dir>`; describe scenes/timing to the user before building anything long.
2. Author compositions, then `npx hyperframes lint` after the first pass and structural changes; `npx hyperframes check --json` as the gate — fix every error (most carry a `Fix:` line) before preview/render.
3. Preview: `npx hyperframes preview --background`, verify the URL answers, hand the user the preview; render only after approval unless they asked for the file directly.
4. Render local: `npx hyperframes render --quality draft` while iterating, `--quality looks` first real encode, `--quality delivery` final. A ~30 s film renders in a minute or two; run foreground, detach only beyond tool timeouts.
5. Verify output: file exists and is non-empty, `ffprobe` duration matches root `data-duration` and dimensions match `data-width`/`data-height`, and decode/inspect frames at scene cuts before delivering.
6. `npx hyperframes doctor` for environment issues; `npx hyperframes browser ensure` if Chrome is missing. Cloud/Lambda/Cloud Run rendering only on explicit request (account, upload and cost implications).

## Boundaries

- No voiceover, captions, music or aspect-ratio change unless the request or source calls for it; a film over ~15 s that tells something usually wants sound design — propose, don't assume.
- Media rights: only render footage/music/fonts the user owns or may use; registry/template assets keep their own licenses — check before commercial use.
- Render cost is local compute; warn before very long/high-resolution renders.
