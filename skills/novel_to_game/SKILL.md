# Novel To Game

- Source: adapted in own wording from zenstory-ai/novel-to-game (MIT), SkillSpector 12/100. Five upstream skills condensed to one; no engine switch without telling user.
- 待同步 GitHub 真源（ivan-agent-skills），Codex/dsh/WorkBuddy 兼容；上游原文/脚本未抄未跑。

## Method
- SOURCE_BIBLE first: plot, conflicts, relations, world rules, red lines, each with chapter/file citation; invented = marked new
- Compare 2-3 gameplay options against source conflict; reject reskin that drops core conflict
- Freeze concept/world-level/art docs before code; build to frozen docs, changes logged
- Lock platform/engine/budget in brief; if local tool missing, say so, never silently downgrade to web
- Peripheral experience checklist: map, quest guide, growth feedback - do/simplify/skip with reason, first minute described
- Acceptance: blind new-player session (no source read) + full playthrough verification report

## Available connectors
- Use muse.skill_search for related skills; no connector required.
