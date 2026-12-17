# SkillSpector — scan skills before installing

## Source and license

- Adapted in Muse on 2026-12-17 from NVIDIA/SkillSpector (https://github.com/NVIDIA/SkillSpector), Apache License 2.0, version 2.14.0 at audit time. Own-wording adaptation; upstream code is not copied into the skill directory.
- Intended isolated install: `~/workspace/tools/skillspector/` with its own Python 3.12/3.13 venv (local Python is 3.12.3; no uv on this machine, use `python3.12 -m venv`). Never install into system Python, never register its MCP server or agent extensions without the user's explicit approval.

## Standing rule

- Before installing any third-party skill, MCP server or agent plugin the user shares, scan it first and report the 0-100 risk score, severity and install recommendation (SAFE / CAUTION / DO_NOT_INSTALL) before proceeding. A scan is a filter, not a verdict: SAFE means nothing scored high, not proven safe. Keep the manual audit (source, license, impersonator check, scripts, network, config writes) alongside the scan.
- Static mode only by default: always pass `--no-llm`. The optional LLM semantic review sends skill file contents to a configured model provider; enable it only with the user's explicit approval for that scan, and never for skills containing private material.
- Scan inputs: local directory, single SKILL.md, zip, or Git repo URL. Prefer scanning a local copy already fetched for audit; scanning a URL downloads untrusted content (capped upstream at 100 MiB / 10,000 zip entries).
- The scanner never executes the scanned skill; it is defense-in-depth, not a sandbox, and cannot contain runtime behaviour after install. Static analysis misses text inside images, encrypted/compiled payloads and runtime-only behaviour; non-English content may be under-detected, so Chinese-language skills still need manual reading.

## Usage (once installed)

- `~/workspace/tools/skillspector/venv/bin/skillspector scan <path-or-url> --no-llm`
- Add `--format json --output <file>` or `--format markdown` when a report file is wanted for the record.
- Report to the user: risk score, top findings with rule categories (prompt injection, exfiltration, privilege escalation, supply chain, MCP tool poisoning, dangerous code), and the recommendation, in plain language. Findings in a skill we adapt rather than install verbatim should be neutralised in the adaptation and noted (as done previously for telemetry beacons and impersonator risks).

## Install status

- Installed 2026-12-17 after the user's explicit go-ahead: `skillspector==2.14.0` (pinned) in isolated venv `~/workspace/tools/skillspector/venv/` (Python 3.12.3). Command: `~/workspace/tools/skillspector/venv/bin/skillspector scan <path-or-url> --no-llm`. Verified: `--version` reports v2.14.0; static scan of `~/workspace/custom-skills/book_to_skill` scored 0/100, LOW, SAFE, no findings. No MCP server or extension registered.
