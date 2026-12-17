# Workflow Loop Spec

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: in-progress/loop-me), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 7/100 LOW SAFE (an autonomous-decision pattern hit; text-only, no executable scripts). 
- **In-progress upstream**: this source lives in the upstream in-progress folder and may change or be dropped upstream; treat it as a working draft pattern, re-check upstream before relying on it heavily.
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

The user wants a recurring pattern in their life — career, week, morning, one repeated activity — turned into a workflow an agent (or a script, or nobody) can run. Output is workflow **specs**, produced through a stateful grilling session (`grill_interview` discipline: relentless, a round at a time, a recommended answer attached to each question). Create, edit, and delete specs as the grilling resolves things.

Division of labour: actually scheduling or running the workflow is separate, explicitly authorised work; this skill only specifies. A one-off task is not a loop. For the user's own recurring briefings/reminders, their stated language, timing, and bundling preferences govern the spec.

## The loop lens

Picturing a life as loops within loops reveals how predictable activities are, which is what makes them worth delegating. Use the lens actively: propose loops the user has not noticed, not only the one they named. A **workflow** is the spec of one loop made real; running it is the loop's instantiation. Specs live one per file (conventionally `workflows/*.md`) and are the source of truth; a companion notes file holds raw context — the user's world, tools, channels, and their own terminology. If the notes are empty or thin, interview about the world before specifying anything, sharpening fuzzy terms into canonical ones as they surface.

## Vocabulary (reach for it only when a workflow calls for it; mandate nothing structural)

A workflow needs no AI, no checkpoint, and no schedule unless the grilling shows it does.
- **Trigger**: what fires each run — an event (a new email, a new issue) or a schedule (every morning). Event triggers are usually the more efficient.
- **Checkpoint**: a human-in-the-loop point where the user verifies or decides. Some workflows have none and run autonomously; some use no AI at all.
- **Push right**: defer the checkpoint as far as it will go — maximal work before involving the human, so they are asked once, late, with everything prepared.
- **Brief**: what a checkpoint presents — a tight, decision-ready summary (what was produced, why, a link down to the asset), never the raw output. Speed of review is the point.

## Definition of done

A spec is done when an implementer could build the workflow without asking a single question: trigger, inputs and where they come from, steps and who/what performs each, checkpoint placement and the brief it presents, outputs and where they land, failure behaviour (what happens when an input is missing, a step errors, the human does not respond), and how the user stops or changes it. Grill until then; while a question remains, it is not done — mark open points explicitly rather than papering over them.

## Red lines

- Specifying is not authorising: no schedule, hook, or automation is created from a spec without the user's explicit go-ahead naming it.
- A checkpoint that exists for safety, money, health, or outward communication is never "pushed right" past the point where the human can still stop the consequence.
- Do not automate a loop whose manual version the user has not yet settled; specify the settled pattern, not the aspiration.
