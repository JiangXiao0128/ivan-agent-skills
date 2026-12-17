# Apple HIG review — platform conventions as a checklist

## Source, license, audit
- Upstream: dickwu/apple-design-skill, MIT for the skill itself;
  the bundled HIG text belongs to Apple and is NOT vendored here.
  Own-wording checklist only; consult developer.apple.com HIG
  directly for exact rules. SkillSpector static scan (`--no-llm`)
  2026-12-17 on plugin skill: 0/100 LOW SAFE. Independent
  project, not
  affiliated with Apple.

## Use it for
Spaces and any iPhone-facing surface 小帆 uses daily, Linmiu
frontend, 毕设 UI: does it feel at home on the platform without
becoming a template? Humanistic Glass still governs identity;
HIG supplies convention and accessibility floors.

## Review lenses (own wording)
1. **Purpose/agency:** one clear job per view; user stays in
   control, destructive actions confirm and are reversible.
2. **Familiarity:** tab bar/toolbar/sheet/search/safe-area on
   mobile; sidebar/menu/settings conventions on desktop. Invented
   navigation needs a reason.
3. **Accessibility floor (blocking):** text scaling without
   truncation, contrast ratios measured, touch targets ≥44pt,
   screen-reader labels, reduced-motion/transparency honoured.
   Numbers checked via `accessibility_web`, not eyeballed.
4. **Light and dark both designed**, not inverted as an afterthought.
5. **Liquid glass discipline:** glass is the interaction layer
   (floating toolbars, sheets, menus), never the content layer —
   which is exactly the Humanistic Glass rule; cite both.
6. **Craft details:** alignment, optical spacing, state feedback
   on press, empty/loading/error states designed, not defaulted.

## Output form
Findings as before → rule → fix, severity-ordered, each fix in the
actual stack's terms (web/Tauri/React). No finding without the
convention it rests on; no convention quoted from memory when the
HIG page can be checked.
