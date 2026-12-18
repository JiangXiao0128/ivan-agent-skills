# Frontend Design

- Source: adapted from `frontend-design` in anthropics/skills (https://github.com/anthropics/skills, path `skills/frontend-design/SKILL.md`), by Anthropic, licensed Apache-2.0 (per-folder LICENSE.txt). Upstream is pure instruction text with no scripts.

- Adaptation note: combined with the user's standing preferences: structures that can be seen whole, elegant with breathing room rather than merely complete, and IP or iTaror aesthetics that must never be averaged into an industry-standard look.

## Boundary first: the settled aesthetic governs personal surfaces

- For any of the user's own surfaces — spaces, Linmiu, graduation project, public or IP pages, dashboards, tools — read `personal_aesthetic` before designing. It is the grilled, settled record (2026-12-18): P1 Humanistic Glass is the main body governing interaction and carrying most of the design (glass for the interaction layer, serif for the content layer, warm porcelain Light / obsidian Dark following the system, solid content surfaces, progressive disclosure); P2 personal taste补入 only as small elements (砼核 cold vast background in Dark only, baroque gold/silver corners, interaction borders, 暗纹 and serif titles/dividers, **wine-red Light accent and Klein-blue Dark accent**, liquid glass on floating chrome, velvet background board, liquid-metal/iridescent panels such as the taskbar, Y2K low-poly accents, no crack motif, uniform medium intensity, configurable with restrained defaults, ornament density settled by screenshot).
- Token values come from `humanistic_glass_design_md`; floating material from `liquid_glass_ui`. This skill's job inside that boundary is composition, hierarchy, subject grounding and anti-template judgement — not re-deciding palette, accent, type roles or material boundary. An "aesthetic risk" may only be spent on axes the settled record leaves open; it never overrides P1, never re-enables superseded candidates (dusk violet accent, ink green, gold as a second accent), and never dilutes P2 per scene or inflates it into a costume.
- If a brief genuinely conflicts with the settled record, name the conflict and follow the record unless the user explicitly re-grills the decision. Do not average the two into a compromise nobody chose.

## Start from the subject, not the template

- Approach the work as the design lead at a studio known for giving every client a distinct visual identity. The client has already rejected anything cliché or templated, so make deliberate, opinionated choices about palette, typography and layout that are specific to this brief, and take an aesthetic risk when it is justified — on the user's own surfaces, only within the `personal_aesthetic` boundary above: distinctiveness comes from subject, composition and P2 small elements, not from breaking the settled school.

- Ground every choice in the subject matter. If the brief does not identify the product, audience and primary job, propose one concrete version of each and confirm before designing. The subject's industry, materials and vernacular are where distinctive choices come from.

- Use what is already known about the user's preferences and project as a hint, not a cage. For IP and iTaror work, the world's own rules win: Impervia is European steam-gothic with Latin ecclesiastical weight, the eastern continent stays separate, and no design choice may import elements across that partition or flatten the setting into a generic game-site look.

- Where the brief pins down a visual direction, follow it exactly, including when it asks for a look listed below as a default. Freedom is only spent where the brief leaves an axis open.

- When the brief points to a written record for the details, read that record before building or restyling anything. The record governs the detail, so a spec tossed off in passing does not override it, is not recorded as the standing aesthetic, and is not applied across many surfaces until the record or the user confirms it is settled. When the two differ, name the difference and follow the record instead of averaging them into a compromise look nobody chose.

## Plan before building

- Work in two passes. First write a short design plan: a compact token system of 4-6 named hex colors, the typefaces and their roles, a layout concept in one-sentence prose with rough wireframes and alignment guidance, and the principles that make this page unlike any other. On the user's own surfaces the token system is not invented per page: start from `personal_aesthetic` + `humanistic_glass_design_md` (wine red by day, Klein blue by night, ornament gold/silver at edges) and state only what this surface genuinely adds.

- Then review the plan against the brief before writing code. If any part reads like the generic default for any similar page rather than a choice for this brief, revise that part and say what changed and why. Only build after the plan's uniqueness is confirmed.

- Design for breathing room as a first-class requirement: generous spacing, a hierarchy readable at a glance, and uniform depth across sections with gaps marked as undecided rather than filled with filler. Completeness without air is a failed design for this user.

## Restructure collections by job, not by tidiness

- Inventory the existing surfaces and what job each one does before merging, splitting or restyling a set of spaces, dashboards or trackers. Read the current structure instead of assuming fewer surfaces is better.

- Merge only when it improves manageability and readability for the user. Keep surfaces with distinct jobs separate, even when one combined surface would look tidier or be easier to maintain.

- After a merge, verify the combined surface holds everything the old ones held, then remove or archive the superseded surface once the user confirms. Never leave the merged-away surface standing beside its replacement without saying so and asking.

- Redistribute content by job when splitting an over-merged surface. Check each item lands in the surface whose job it matches, and report anything that fits nowhere instead of forcing it in.

## Refuse the AI template face

- Check the plan against the looks AI-generated design currently clusters around, and treat each as a default to justify or replace: warm cream background with high-contrast serif and terracotta accent (note: the user's settled warm-porcelain + serif + wine-red school superficially resembles this cluster but is a grilled written record, not a template default — do not "fix" it into novelty; the anti-template work there is composition, density and P2 detail, and Dark mode's Klein blue breaks the cluster outright); near-black background with a single acid-green or vermilion accent; broadsheet layout with hairline rules, zero radius and dense columns; the SaaS card kit of identical rounded cards with one radius, one soft grey shadow and decorative gradient washes; and template chrome such as tracked-out all-caps eyebrows above every heading, middle-dot meta strings, em-dash labels, tinted near-black standing in for black, monospace for small data labels, and arrows appended to every link.

- Open with the most characteristic thing in the subject's world, in its most appropriate form: a headline, an image, an animation, a live demo or an interactive moment. A big number with a small label, supporting stats and a gradient accent is the default hero; use it only when it is truly the best option.

- Let typography carry the personality. Use one family or two clearly distinct ones, chosen deliberately rather than by habit, with a clear type scale and intentional weights, widths and spacing. Keep line lengths under about 80 characters, give serif body text slightly more line-height, and avoid accenting a single word in a headline, all-caps labels, and typographic labels that add nothing.

- Treat visual structure as information. Outlines, borders, numbering, dividers and labels must encode something real; numbered markers belong only to genuine sequences such as a stepped process or timeline.

- Use non-user-triggered motion sparingly and deliberately: one orchestrated moment beats scattered fade-and-slide entrances on every section. Motion that answers a person's action is welcome when it shows what changed.

## Build, then critique

- Spend boldness in one place. Let one element be the memorable thing, keep everything around it quiet and disciplined, and cut any decoration that does not serve the brief. On personal surfaces that one place is normally a P2 small element (baroque corner/border, 暗纹 reveal, iridescent taskbar panel, low-poly accent) inside a quiet P1 skeleton, with density settled by screenshot.

- Build to a quality floor without announcing it: responsive down to mobile, visible keyboard focus, reduced motion respected, accessible contrast, harmonious palettes. Watch CSS selector specificity so padding and margin rules do not silently cancel each other.

- Critique the work as it is built, taking screenshots to review where the environment supports it, and remove one accessory before calling it done. Keep a short note of what was tried so later passes build on it instead of repeating it.

- When an existing design system or component library is in play, use it as material to shape, not as the direction itself; a lookup table of industry patterns must not override the subject's own identity.

## Write interface copy as design

- Name things by what users understand, not by how the system is built. A user manages notifications, not webhook configuration.

- Use active voice and exact verbs: a control says what happens when it is used, such as "Save changes" rather than "Submit", and an action keeps the same name through the whole flow so the button and its confirmation match.

- Treat failure and emptiness as moments for direction, not mood. Explain what went wrong and how to fix it, in the interface's voice, without apologizing or going vague.

- Keep copy conversational: plain verbs, sentence case, no filler, tone matched to the brand and audience, every element doing exactly one job. Placeholder content must be real enough that the design can be judged; templated copy makes a design feel templated.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Keep the settled design tokens in one written record the user owns, and restyle from that record instead of from memory of the last surface.

- Screenshot the current surfaces side by side before restructuring, so job separation and readability are judged on what the user actually sees.
