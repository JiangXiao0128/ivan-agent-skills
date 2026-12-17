# Playwright CLI Testing

## Tool identity

- Source: microsoft/playwright-cli (https://github.com/microsoft/playwright-cli), license Apache-2.0. The npm package is `@playwright/cli`; the unscoped `playwright-cli` npm package is deprecated, do not install it.

- Installed version, pinned exact: `@playwright/cli@0.1.26` (0.x line, so never upgrade implicitly; a version bump is a deliberate, reviewed change). Verified 2026-12-17: `playwright-cli --version` prints `0.1.26` and `--help` lists the command set (open, goto, click, fill, snapshot, screenshot, tab-*, cookie-*, state-save/state-load, and more).

- Exact executable path: `~/workspace/tools/playwright-cli/node_modules/.bin/playwright-cli`, installed with an isolated npm prefix at `~/workspace/tools/playwright-cli/` (package.json pins `0.1.26` exact, with package-lock.json). It is not installed globally; do not add it to the global PATH or install it with `-g`.

- Requires Node 20+; the install machine runs Node v24.22.1. Browser binaries are not part of this install: if a run needs a browser download, that download happens only inside the project/test scope and is stated to the user first.

## Hard boundaries

- Use only a disposable test profile / test session. Never attach to, import, or reuse the user's logged-in browser state, cookies, or saved authentication (`state-load` with the user's state files is forbidden).

- Project-level use only: run it against the project under test (for example a local dev server or a staging/test page), not as a general-purpose browsing or scraping tool, and not to log in to the user's personal accounts.

- Treat `cookie-*` and `state-save` output as credential material: if a test legitimately creates session state, keep it inside the project test directory, never commit it, never paste it into chat, and delete it when the test is done (`delete-data`).

- Do not run any repository install/setup script for this tool and do not let it write hooks or instruction files into global agent configuration. Reinstall or upgrade only via the pinned npm prefix above.

## How to use it

- Start with `~/workspace/tools/playwright-cli/node_modules/.bin/playwright-cli --help` when unsure of a command; subcommand help beats guessing flags, especially on a 0.x tool whose CLI can change between minors.

- Prefer snapshot-driven interaction: `open <url>`, then `snapshot` to get element refs, then `click`/`fill`/`type` against those refs, and `screenshot` when visual evidence matters. Each step echoes the equivalent Playwright TypeScript, which can be saved into the project's test suite so the check is repeatable.

- Name sessions explicitly (`-s=<session>`) when running more than one flow, and always `close` the browser (and `delete-data` for throwaway sessions) at the end, including after a failure.

- Report results from actual output: the commands run, the snapshot/screenshot evidence, and any console or page errors seen. A flow that was not run is not "verified".

- If the binary is missing or errors on `--version`, say so plainly and stop; do not silently fall back to a global install or an unpinned `npx` fetch.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
