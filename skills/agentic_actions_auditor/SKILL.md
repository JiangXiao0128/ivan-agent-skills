# Agentic Actions Auditor

## Source and license

- Adapted in Muse on 2026-12-17 from trailofbits/skills (https://github.com/trailofbits/skills), author Trail of Bits, specifically its agentic-actions-auditor plugin, which audits GitHub Actions workflows for AI agent security vulnerabilities. Upstream repository and plugin pages read via browser.open on 2026-12-17.

- License: Creative Commons Attribution-ShareAlike 4.0 International (CC-BY-SA-4.0). Share-alike applies: adaptations of this material must be shared under the same license with attribution to Trail of Bits. Keep this notice with the skill, and do not relicense derivatives of it under incompatible terms.

- Positioning: a collected, study-first checklist. It becomes an active gate when the user's own automation (Linmiu or otherwise) starts running agents in CI or on triggers; until then it is the threat model to design against, not a ceremony to run on every repo.

## Threat model

- The core danger: attacker-controlled input reaching an AI agent that runs with elevated permissions in CI. Pull request titles, branch names, issue bodies, comments, commit messages, file contents, and environment values are all attacker-writable on public repos.

- Audit question for every workflow: trace each untrusted input to every agent prompt, tool call, and shell step, and ask what the agent could be talked into doing with the tokens and permissions present in that job.

- Read workflow YAML as data flow, not as configuration trivia. The vulnerability is usually the path, not any single line.

## Checklist: injection paths

- Direct expression injection: untrusted event fields interpolated straight into agent prompt fields. Flag every such interpolation and require the value to be treated as data, quoted and bounded, never as instruction.

- Environment-variable intermediary: attacker data flowing through `env:` blocks into prompts with no visible expression at the prompt site. The absence of an obvious interpolation is exactly why this path gets missed; trace env assignments end to end.

- CLI data fetch: prompts or steps that instruct the agent to fetch attacker-controlled content at runtime (for example via `gh` commands reading issues, PRs, or comments), importing the payload after static review has passed.

- Error-log injection: CI error output or build logs fed back into agent prompts, where a crafted failure message carries the payload.

- Subshell expansion: restricted tool allowlists that still permit command substitution through seemingly harmless commands, letting an injected string execute despite the restriction.

## Checklist: trigger and permission shape

- Dangerous trigger plus checkout: `pull_request_target` (or equivalent privileged triggers) combined with checking out and running PR head code. Privileged context must never execute untrusted code.

- Evaluation of agent output: agent responses flowing into `eval`, `exec`, or unquoted command substitution in later steps. Agent output is untrusted input to the shell, full stop.

- Dangerous sandbox configuration: full-access modes, unrestricted shell wildcards, or yolo-style flags that disable the agent's own safety protections inside CI.

- Wildcard allowlists: trigger or user allowlists set to "anyone", letting any account invoke the agent with the job's permissions.

- Token scope: jobs holding write tokens, secrets, or cloud credentials beyond what the agent task needs. Least privilege per job, read-only by default, secrets absent from jobs that process untrusted input.

## Reporting and remediation

- Produce a structured findings report: per finding, the workflow and line, the untrusted source, the path to the agent or shell, the permissions at stake, severity, and a concrete remediation.

- Remediations follow the path: separate untrusted-input handling from privileged jobs, pass data through files with explicit data-only framing, pin actions, drop write permissions, remove wildcard triggers, and never execute agent output.

- State coverage honestly: which workflows were audited, which agent integrations were present (for example Claude Code Action, Gemini CLI, Codex, or inference actions), and what was out of scope. An audit that cannot name its scope proves nothing.

- Re-audit on change: adding an agent step, a new trigger, or a broader token to an existing workflow reopens the whole checklist for that workflow, not just the diff.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
