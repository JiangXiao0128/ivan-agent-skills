# Human Steps Wizard

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/wizard), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 26/100 MEDIUM CAUTION — the credential-access finding is real for the upstream design, whose bundled template script captures secrets and writes them to .env / CI secrets. That script is NOT copied or run here; this adaptation inverts that part (see the red line below), which is the mitigation. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Steps only a human can take: provisioning infrastructure, creating accounts or credentials, clicking through an unfamiliar third-party dashboard, a one-off migration or cutover. If the agent can do it itself, it should — this skill is only for where a human is genuinely in the loop. Account creation, identity verification, and payment steps are always the human's.

## Credential red line (non-negotiable, overrides upstream)

- **Credentials never land on disk through this skill**: no writing secrets into `.env`, config files, scripts, notes, tickets, or chat; no echoing, logging, or summarising secret values back.
- New passwords and API keys are created and stored by the user through the approved secure path (Secure Vault capture page, the provider's own console, or a connected connector's setup flow). The wizard may say *where* a value is created and *where it should be stored by name* (e.g. "save it in the vault as X"), never capture the value itself.
- One-time codes follow the protected verification-code flow only; a wizard script must never prompt for, read, or transmit them.
- If a procedure genuinely requires a secret in an environment file or CI secret store, the human pastes it there themselves in their own terminal/console; the wizard shows the exact variable name and destination, then verifies presence (name exists, non-empty) without reading the value.
- Any generated script contains placeholders and instructions only — no secret values, no hidden-input capture of secrets, no uploading of values anywhere.

## Process

1. **Scope the procedure.** Read the repo/context first, do not ask cold: existing env examples, README, compose/framework config, CI workflow references to secrets/variables (each referenced name is a value the procedure must produce). For a migration: current state, target state, irreversible actions between. Present the ordered stage list and what each stage produces; let the user add, drop, or reorder. Done when every stage is named and, for each captured value, you know where the human gets it, where it belongs (by name/destination), and whether it is secret.
2. **Map each stage's journey** precisely: which URL to open, what to click, where a value is shown, which named destination it fills. Where the current UI or exact command is not actually known, say so and check official docs or ask — never invent steps that may not exist.
3. **Choose the form.** Default is a staged checklist in chat or a Markdown file: one focused stage at a time, progress visible (stage n of N), a confirmation gate before anything irreversible, and a closing summary. An interactive script is optional and only when the user wants a repeatable setup path; if generated, it is written fresh for this procedure (no upstream template), contains no secret capture (red line above), opens URLs and pauses for confirmation, and is syntax-checked before handoff. Ephemeral by default; commit only when the user wants it to live in the repo, linked from the README.
4. **Verify and hand off.** Statically trace: every scoped value is accounted for and lands at its named destination; every CI secret/variable name matches its reference exactly. Never run the procedure end-to-end yourself — it blocks on human input and human-only actions. Tell the user exactly how to run it and what "done" looks like; verify afterwards by observable state (service responds, name present, check passes), not by asking for secret values.

## Stage design rules

- One focused task per stage; nothing the human needs should scroll away.
- Open the page before asking for anything from it; say exactly what to look for.
- Confirmation gate before every irreversible action, naming what cannot be undone.
- A stage that can be skipped says so, and what skipping costs.
- Failure branches: what the common error looks like and what to do, rather than a dead end.

## Red lines

- The credential red line above, without exception for convenience.
- Never ask the user to paste a secret into chat "just to check it".
- Destructive or permission-changing steps inside a wizard still follow `gstack_review_guard` confirmation discipline.
