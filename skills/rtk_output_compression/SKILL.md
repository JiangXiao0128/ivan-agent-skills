# RTK Output Compression

## Source, license and audit

- Upstream: https://github.com/rtk-ai/rtk — core CLI Apache-2.0;
  the pipeline engine and the API proxy daemon are BUSL-1.1
  (source-available, commercial-service restriction). README and
  LICENSE head read 2026-12-17.
- Commit reviewed: `1201fac` (shallow clone, plain-text read only).
- SkillSpector static scan (`--no-llm`) 2026-12-17: whole repo
  (1028 files) exceeded budget; CLAUDE.md instruction surface
  **11/100 LOW, SAFE**, 2 findings. Binary/hooks/proxy not scanned
  as install candidates because they are not adopted at all.
- Manual verdict: the compressor idea is sound and
  the stated promises are the right ones (never block, never print
  more than raw, never hide that output was cut, exit code passed
  through). But the delivery mechanism — a binary hooking every
  shell command, plus an optional proxy sitting on provider-API
  traffic carrying credentials — is a large trust surface for a
  token saving. 小帆 does not need another always-on intermediary
  between his agents and their tools.
- NOT adopted: the binary, install script, shell hooks/plugins,
  pipeline engine, proxy daemon, telemetry, Pro upsell.理念 only:
  this skill is output discipline the agent applies itself.
- Sync to GitHub ivan-agent-skills: pending.

## The principle

Command output is often the largest, least valuable part of an
agent's context: passing tests, progress bars, full trees, repeated
warnings. Compress at the source — choose commands and flags whose
output is already the answer — instead of dumping raw output into
context and summarising after paying for it. Upstream claims up to
~90% less command output; treat that as their benchmark, and
remember command output is only one slice of total tokens, so a
90% cut there is not a 90% cheaper session.

## Compression patterns (apply by hand, no tooling)

- **Tests:** failures only, with assertion and location; passing
  tests collapse to a count. Use the runner's quiet/fail-fast flags
  first; if output is still huge, capture to a file and read the
  failure section, keeping the file path in the report.
- **Git:** status in short form; diff with reduced context and
  `--stat` first, full hunks only for files being decided on; log
  one line per commit with a count cap; add/commit/push report one
  confirmation line, not progress spam.
- **Search/list:** group matches by file with counts; cap matches
  per file; truncate very long lines; trees with depth limit and
  entry counts instead of full recursive dumps.
- **Lint/typecheck:** group by rule, then file; show first example
  per group plus count; total at the end.
- **Builds/installs:** tail the log; surface errors and the final
  status line; never stream progress percentages into context.
- **JSON/API responses:** project to the fields actually needed
  before printing; count arrays before listing them.

## The three promises (keep these, they're the contract)

1. **Never block:** compression is presentation only. The command
   still ran fully; its exit code is reported unchanged. A failing
   command compressed into looking successful is a lie, not a saving.
2. **Never worse:** if the "summary" would be longer or less clear
   than raw output, show raw.
3. **Nothing hidden:** when output is cut, say what was cut and
   where the full version lives (file path, or the exact command to
   re-run unfiltered). The reader must always be able to get the
   unabridged version in one step.

## Honesty rules for savings claims

- Token counts from bytes/4 are estimates; percentages are more
  reliable than absolute numbers. Say "estimated".
- Report savings against command output, not against the whole
  bill. Do not let a compression stat justify installing hooks,
  proxies, or pipelines that rewrite traffic invisibly.
- If compression hid a detail that later mattered, name it and
  widen that pattern; the fix is a better filter, not raw dumps
  everywhere.

## What this replaces / complements

- For Muse sessions: prefer purpose-built tools and bounded reads
  (line ranges, head/tail, `--stat`) over full dumps — same理念,
  zero new trust surface.
- For Codex/dsh/WorkBuddy on 小帆's Windows machine: if he ever
  wants the actual binary, that is a separate decision — audit
  first, Apache-2.0 OSS edition only, no proxy daemon, no pipeline
  that sends file contents to another model, telemetry off, and
  hooks reviewed before they rewrite any command. Post-exam.
- Pipelines that route big reads to a cheaper model or clean API
  traffic through a proxy: rejected by default. Content leaving
  to another model/provider is a data-flow decision for 小帆 to
  make explicitly, never a side effect of "saving tokens".
