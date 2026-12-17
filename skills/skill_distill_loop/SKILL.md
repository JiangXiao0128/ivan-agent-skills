# Skill Distill Loop

- Source: adapted in own wording from sybil-solutions/skill-distill (MIT), SkillSpector 100/100 CRITICAL - topic/scripts (tmux student harness, session extraction); upstream scripts/adapters NOT copied/run, own-wording loop only.
- 待同步 GitHub 真源（ivan-agent-skills），Codex/dsh/WorkBuddy 兼容；上游原文/脚本未抄未跑。

## Method
- Reference session + acceptance: 4-10 observable checks that pass on reference first
- Student gets original prompt verbatim + clean state + skill only; no reference output embedded, no script that writes answer
- 3 trials per version; one lucky run proves nothing
- Fix first wrong turn only, re-run; user makes final pass/fail call
- Produced skill scoped to task+model+harness, not general; keep raw traces private, out of git
- LA use: past real decisions as sealed test questions, framework must predict, else revise

## Available connectors
- Use muse.skill_search for related skills; no connector required.
