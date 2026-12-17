# Systematic Debugging

## Source and license

- Adapted in Muse on 2026-12-17 from obra/superpowers (https://github.com/obra/superpowers), author Jesse Vincent (obra) and Prime Radiant, MIT License. Only two upstream skills are excerpted and merged here: systematic-debugging (described upstream as a 4-phase root cause process) and verification-before-completion (ensure it is actually fixed). Upstream README read via browser.open on 2026-12-17; the individual upstream SKILL.md files were not read verbatim, so phase wording below is this adaptation's own.

- Deliberately not installed: the upstream SessionStart hook, the using-superpowers bootstrap, mandatory triggering, telemetry, and the other upstream skills. This skill is invoked by relevance and judgment, never forced on every conversation, and it does not override ordinary chat or the user's pace.

## Principle

- Systematic over ad-hoc, evidence over claims. A fix you cannot explain is a coincidence you have not caught yet.

- No fix attempts before root cause work. Changing things until the symptom moves is how fake fixes are born.

## Phase 1: Reproduce and pin the symptom

- State the symptom precisely: exact error text, exact wrong behavior, environment, version, and the smallest steps that reproduce it. If it cannot be reproduced, say so and collect evidence instead of patching blind.

- Record what changed recently: code, config, assets, data, dependencies, machine, or account state. Most regressions have a birthday.

- In UE demo work, pin which map, build, and launch path show the symptom; editor play, standalone, and packaged build are three different environments, and a symptom in one proves nothing about the others.

- In terminal work, capture the exact command, working directory, exit code, and full stderr. A paraphrased error is a different error.

## Phase 2: Trace to root cause

- Follow the chain backward from symptom to cause: where does the bad value, state, or timing first appear? Check each boundary (input, transform, storage, output) instead of staring at the final failure point.

- Form one hypothesis at a time, stated so it can be falsified: if X is the cause, then changing or observing Y must show Z. Test the cheapest falsifier first.

- Compare against a working reference: a known-good commit, map, config, or machine. Diff behavior before diffing code.

- Watch for condition-based timing bugs: race conditions, load order, async completion, and intermittent failures that vanish under a debugger or a retry. Intermittent means timing or state, not magic.

- Defense in depth comes after root cause: add guards at the layer that failed, not sprinkled everywhere to mask the symptom.

## Phase 3: Fix minimally

- Make the smallest change that addresses the identified cause. One change per test cycle; bundled changes destroy attribution.

- If three fix attempts fail, stop and question the architecture or the hypothesis itself instead of attempting a fourth variation. Escalate with the evidence gathered.

- Never delete or rewrite working code as a debugging shortcut, and never silence an error, ensure, or assertion to make the symptom disappear. A suppressed ensure in a UE build is a bug with the alarm unplugged.

## Phase 4: Verification before completion

- Before saying fixed, done, or passing, run the verification that would have caught the original symptom, in the environment where it occurred, and read the actual output. Exit codes and full logs, not vibes.

- Re-run the original reproduction steps exactly. Then run the neighboring checks the change could plausibly break (related tests, adjacent flows, the packaged build if the demo is what ships).

- Distinguish verified, partially verified, and unverified in the report. If verification could not run (no build, no device, no access), say what remains unproven instead of rounding up to done.

- A terminal command that printed no error is not proof the artifact is correct; check the artifact itself (file exists, content sane, process actually listening, package actually contains the map).

- If the fix required a workaround, label it a workaround, name the real cause it bypasses, and record what would retire it.

## Reporting

- Report in this order: symptom, root cause with evidence, change made, verification run and its result, remaining risk or unverified area.

- Never claim a test, build, or playtest happened when it did not. Unrun is unrun.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
