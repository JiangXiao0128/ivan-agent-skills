# Accessibility Web（摘取适配版）

## Source, license, sync status

- Adapted on 2026-12-17 from Community-Access/accessibility-agents (https://github.com/Community-Access/accessibility-agents), MIT License, Copyright (c) 2026 Taylor Arndt, upstream commit a538edc at audit time. Only the web subset's method is excerpted and rewritten in this adaptation's own words: wcag-guide, contrast-master, keyboard-navigator, aria-specialist, modal-specialist, forms-specialist. Upstream SKILL.md files were not copied; the other ~107 upstream skills are not installed.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: the six excerpted upstream skills each scored 8/100 LOW / SAFE (one medium "agent snooping" note each, from their agent-metadata files, which are not carried over). Upstream `web-accessibility-wizard` scored 55/100 HIGH / DO NOT INSTALL, so its text is not used; the audit flow below is written from the low-scoring subset plus standard WCAG practice.
- Deliberately excluded, never use: the upstream GLOW MCP tools (they send the named file to an external service at letitglow.app — no file or page content leaves the machine for an accessibility check), the upstream edit-gate hook (it blocks edits until a review is dispatched — review here is invoked by judgment, not enforced by a hook), upstream scripts, MCP server, and plugin config. Nothing here runs automatically.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown，不含任何单一 agent 宿主的专有工具名；宿主格式不同时适配外壳、不改规则。

## Target and scope

- Conformance target: **WCAG 2.2 AA**. AAA items are noted only when cheap (e.g. stronger contrast for body text); do not chase AAA at the cost of the design system.
- Applies to web surfaces: Muse spaces, Linmiu frontend, project sites, demo web pages. Native/desktop UI is out of scope.
- Pairs with the Humanistic Glass design record: accessibility findings never silently override it — when a fix would change a token or material, name the conflict and let the user decide.

## Audit flow (evidence, not vibes)

1. **Automated pass first, locally.** Run axe-core (or the browser's built-in accessibility audit) against the local page in both themes. Automated tools catch roughly a third of issues; a clean axe run is a floor, not a pass.
2. **Keyboard walk.** Tab through the whole surface: order follows visual order, every interactive element reachable, no trap except an intentional modal trap, focus always visible, Esc closes overlays, skip link or landmarks bypass repeated blocks.
3. **Contrast measurement.** Measure actual rendered pairs (text on its real background, including glass over its real backdrop) in light and dark themes. Numbers, not impressions.
4. **Semantics read.** Headings form an outline, landmarks present, images have alt or are marked decorative, form fields have programmatic labels, dynamic updates announce via live regions where they matter.
5. **Report by severity** with element, criterion, measured value, and fix. Blocking = keyboard-unreachable, invisible focus, contrast failure on body text, unlabeled control. Everything else graded below that.

## Contrast rules (both themes, always)

- Normal text ≥ 4.5:1; large text (≥24px, or ≥18.5px bold) ≥ 3:1 (WCAG 1.4.3).
- Non-text essentials — icons that carry meaning, input borders, focus indicators, chart series that must be told apart — ≥ 3:1 against adjacent colors (1.4.11).
- Color never carries meaning alone (1.4.1): status, deltas, and chart series also differ by label, shape, position, or sign.
- Check **both** themes on every change. A pair that passes on warm porcelain light often fails on obsidian dark, especially muted/secondary text and the single accent color.
- Disabled states are exempt from contrast minimums but must still be perceivable as present-but-inactive; do not fade them into invisibility.

## Glass-material failure points

Glass is where this design system breaks accessibility first. Check specifically:

- **Text over glass over a moving/colored backdrop**: contrast varies with what scrolls beneath. Measure against the worst plausible backdrop, or give the glass enough opacity / a solid scrim behind text. If it cannot pass at worst case, the text moves to a solid surface — glass is for floating interaction chrome, not content.
- **Blur is not contrast.** Backdrop blur softens detail but does not guarantee a luminance gap; measure the composited result.
- **Focus ring on glass**: a ring that passes on solid surfaces can vanish on translucent ones. Focus indicator needs its own ≥3:1 against both the glass and what is behind it; a double ring (light + dark edge) survives both themes.
- **Hover-only affordances** on glass toolbars: anything revealed on hover must also appear on focus and be reachable by touch.
- **Reduced transparency**: honor `prefers-reduced-transparency` where supported by falling back to a solid surface; honor `prefers-reduced-motion` for glass entrance/exit animation.

## Keyboard and focus

- Focus visible at all times (2.4.7), and not obscured by sticky headers, floating toolbars, or glass overlays (2.4.11, new in 2.2): when an element receives focus, scroll/offset so it is not hidden under chrome.
- Target size ≥ 24×24 CSS px minimum (2.5.8, AA in 2.2); aim ≥ 40px for primary touch targets. Dense data rows may use spacing to satisfy the criterion — verify, don't assume.
- Tab order = reading order; positive `tabindex` is a smell. Roving tabindex only inside composite widgets (tabs, menus, grids) with arrow-key support.
- Modals/drawers/popovers: focus moves in on open, is trapped while open, Esc dismisses, focus returns to the invoking element on close. Background content inert while a true modal is open.
- No keyboard trap anywhere else; embedded frames and canvas widgets must let Tab pass through.
- Shortcuts: single-character shortcuts must be disableable or remappable, and never fire while typing in a field (2.1.4).

## Semantics and ARIA discipline

- First rule: native HTML element with the right semantics beats any ARIA. `<button>`, `<a href>`, `<label>`, `<nav>`, heading levels in order.
- Never add roles that contradict the element, never put `aria-hidden` on focusable content, never use `role="presentation"` to hide structure that assistive tech needs.
- Custom widgets (tabs, accordion, switch, combobox) follow the established ARIA Authoring Practices pattern completely — roles, states, and keyboard behavior together; a half-pattern is worse than a simpler native control.
- Names: every control has an accessible name matching its visible label (2.5.3 label-in-name, so voice control works). Icon-only buttons get a text name, not just a tooltip.
- Dynamic content: toasts, async results, and validation summaries announce politely (`aria-live="polite"`); errors that block submission are assertive and move focus to a summary or first error.

## Forms

- Visible label tied programmatically to each field; placeholder is never the label.
- Errors identified in text, tied to the field (`aria-describedby`), with a suggestion for fixing where one exists (3.3.1, 3.3.3). Never error-by-color alone.
- Autocomplete attributes on name/email/address/payment fields (1.3.5); input purpose is machine-readable.
- No redundant re-entry of information already given in the same process (3.3.7, new in 2.2); no cognitive-function test (puzzle CAPTCHA, memorized code retype) without an alternative (3.3.8).
- Help text associated before the field in reading order, not only as a hover tooltip.

## Reporting

- Findings ordered blocking → should-fix → nit, each with: element/location, WCAG criterion, measured evidence (ratio, tab sequence, axe rule id), theme affected, and the smallest fix.
- State what was actually checked (axe version, themes, keyboard walk done or not) and what was not. "No blocking findings" is a result worth stating with its evidence.
- Fixes that change design tokens or materials are proposed, not applied silently; the design record wins ties until the user says otherwise.
