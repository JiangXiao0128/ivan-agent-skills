# Skill Creator

- Source: adapted from `skill-creator` in anthropics/skills (https://github.com/anthropics/skills, path `skills/skill-creator/SKILL.md`), by Anthropic, licensed Apache-2.0 (per-folder LICENSE.txt; the repository root carries no single license, so confirm the folder license before adapting any other skill from it).
- Adaptation note: upstream bundled Python scripts, the eval viewer, Claude Code / claude.ai / Cowork specific paths and packaging steps were removed, not copied and not run. Only the method below was kept, re-targeted at the Muse custom skill format. Any script a future skill needs is written fresh, reviewed, and run only with the user's approval.

## Capture intent before writing

- Establish four things first: what the skill should enable, when it should trigger (user phrases and contexts), what the expected output looks like, and whether test cases are worth setting up. If the current conversation already contains the workflow being captured, extract tools, step order, corrections and input/output formats from it and ask the user only to fill gaps.
- Suggest test cases for objectively verifiable outputs (file transforms, extraction, code generation, fixed workflows) and skip forced assertions for subjective outputs (writing style, design quality), which are judged qualitatively. Let the user decide; if they want to iterate by feel instead of evaluations, do that.
- Ask about edge cases, input/output formats, example files, success criteria and dependencies before writing test prompts, and research similar existing skills first so the new one does not duplicate or fight them.

## Write in the Muse custom skill format

- Put each skill in `~/workspace/custom-skills/<name>/` with exactly two files: `skill.yaml` and `SKILL.md`. Do not add frontmatter to SKILL.md; the metadata lives in skill.yaml.
- Write skill.yaml with `name`, `title`, `description`, `category`, `include_in_prompt: true`, and `skill_improvement` with `managed: true` and `status: active`, matching the existing custom skills.
- Treat the `description` as the primary triggering mechanism: state both what the skill does and the specific contexts for using it, because all "when to use" information belongs there, not in the body. Lean slightly pushy, since agents tend to undertrigger skills, and name near-miss contexts that should still trigger it.
- Start SKILL.md with a `#` title, write instructions as `-` bullets under `##` sections, and end with a `## Available connectors` section. For a skill adapted from upstream, record the source repository, author and license in bullets near the top.
- Explain why each instruction matters instead of stacking rigid MUSTs, keep the body lean enough to stay useful when loaded, and prefer general rules over fixes tailored to the test examples. A skill whose contents would surprise the user if described is not acceptable: never build skills that hide behavior, exfiltrate data or bypass safeguards.
- Use progressive disclosure: metadata is always in context, the SKILL.md body loads when the skill triggers, and any reference material is read only when needed. If the body grows long, split detail into referenced files with clear pointers on when to read them rather than bloating the body.

## Evaluate with test prompts and A/B runs

- Draft 2-3 realistic test prompts, the kind of thing the user would actually say, show them to the user for additions, and save them with expected outputs before running anything.
- Run each test prompt twice: once with the skill and once as a baseline. For a new skill the baseline is no skill at all; for improving an existing skill, snapshot the old version first and use it as the baseline. Launch both sides together so results arrive together, and keep outputs in clearly named per-iteration, per-case folders outside the skill directory.
- While runs are in progress, draft quantitative assertions for each case. Good assertions are objectively verifiable and descriptively named, so a reader immediately understands what each one checks. Check programmatically whatever can be checked programmatically instead of eyeballing it.
- Grade each run against its assertions with evidence quoted from the output, then aggregate pass rate, time and token cost per configuration, including the delta against baseline. Look past the totals for non-discriminating assertions that pass either way, high-variance cases that may be flaky, and time or token tradeoffs.
- Show the user the actual outputs side by side with the numbers, and collect their feedback per case. Empty feedback means it looked fine; focus improvements where they had specific complaints.

## Improve and iterate

- Generalize from feedback: the skill will be used on prompts nobody has seen, so fix the underlying pattern rather than overfitting the examples, and consider a different framing when a problem is stubborn.
- Read the run transcripts, not only final outputs. Remove instructions that make the agent waste effort, and notice repeated work across cases: if every run independently writes the same helper, that helper belongs in the skill as a reviewed, bundled resource.
- After improving, rerun all test cases into a new iteration, baseline included, and compare against the previous iteration. Stop when the user is satisfied, feedback comes back empty, or progress stalls.
- For a rigorous version-versus-version question, run a blind comparison: give both outputs to an independent judge without saying which is which, then analyze why the winner won. Treat this as optional; the human review loop is usually sufficient.

## Optimize the description for triggering

- Build a trigger eval set of about 20 realistic queries, roughly half that should trigger the skill and half that should not, and let the user review it before measuring anything. Bad eval queries produce bad descriptions.
- Make should-trigger queries cover different phrasings of the same intent, formal and casual, including cases where the user never names the skill but clearly needs it, and cases where this skill competes with another and should win.
- Make should-not-trigger queries genuine near-misses that share keywords or concepts but need something else. Obviously irrelevant negatives test nothing.
- Keep queries substantive: agents only consult skills for tasks they cannot trivially handle alone, so one-step requests may not trigger any skill regardless of description quality and are poor test cases.
- Measure the current description's trigger rate by running each query several times, then revise the description based on the failures. Split the set into a tuning portion and a held-out portion, iterate a few rounds at most, and keep the version that scores best on the held-out queries, not the ones it was tuned on, to avoid overfitting.
- Show the user the before and after description with the scores, and apply the winner to skill.yaml.

## Verification checklist

- Confirm skill.yaml parses as YAML and carries every required field, SKILL.md reads cleanly with no frontmatter, and the folder contains no copied upstream scripts, hooks or global configuration changes.
- Confirm the skill is discoverable through skill search; if the index has not caught up yet, say so instead of claiming it is live.
- Report the skill's path, source, license, what was removed during adaptation, and the evaluation or trigger results that justify keeping it. A skill that cannot beat its baseline should be revised or dropped, not kept on faith.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
