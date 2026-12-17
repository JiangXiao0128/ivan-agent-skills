# Graphify Code Graph

## Tool identity

- Source: Graphify-Labs/graphify (https://github.com/Graphify-Labs/graphify), license Apache-2.0. The PyPI package name is `graphifyy` with a double y; the single-y `graphify` package on PyPI is an unrelated package and must never be installed. Verified 2026-12-17 from the installed package metadata: Repository URL is github.com/Graphify-Labs/graphify and License-Expression is Apache-2.0.

- Installed version, pinned exact: `graphifyy==0.9.130` in an isolated venv at `~/workspace/tools/graphify/.venv/`. Exact executable path: `~/workspace/tools/graphify/.venv/bin/graphify` (`graphify --version` prints `graphify 0.9.130`). A sibling `graphify-mcp` binary exists in the same venv; it is not wired up and needs its own review before any use.

- Smoke-verified 2026-12-17 on a self-made two-file Python sample: `extract --code-only` produced `graphify-out/graph.json` with 6 nodes, 9 edges, 2 communities, all writes stayed inside the sample directory, and `explain "Greeter"` returned the node with source file/line and its EXTRACTED connections.

## Hard boundaries: code-only, no LLM, no hooks

- Always build with `--code-only`: `~/workspace/tools/graphify/.venv/bin/graphify extract <path> --code-only`. This indexes code via local tree-sitter AST parsing and skips doc/paper/image files. Never run a plain `extract` on a mixed folder: semantic extraction auto-detects an LLM backend from whatever API keys are in the environment and would send file contents to that backend.

- Never pass `--backend`, `--model`, or `--mode deep`, and never run `label` or `cluster-only` with community naming: those call an LLM backend. Community labels stay as placeholders; that is acceptable. For extra safety on sensitive code, unset LLM API key variables (OPENAI_API_KEY, ANTHROPIC_API_KEY, GEMINI_API_KEY, GOOGLE_API_KEY, DEEPSEEK_API_KEY, GRAPHIFY_API_KEY, and similar) in the command environment so no backend can be auto-detected.

- Disable the query log on every invocation: prefix commands with `GRAPHIFY_QUERY_LOG_DISABLE=1`. In 0.9.130 the query log is opt-in (GRAPHIFY_QUERY_LOG_ENABLE=1 or GRAPHIFY_QUERY_LOG=<path>), and the DISABLE variable forces it off and wins over the others; never set the enable variables.

- Never run `graphify install`, any `<platform> install` subcommand (claude, codex, cursor, gemini, aider, copilot, and the rest), `hook install`, or `global add`. Those write hooks, instruction files, or skill copies into global agent configuration or `~/.graphify/`, which is out of scope. This skill is the only integration surface.

- Never use `add <url>`, `clone <github-url>`, `--postgres`, `--google-workspace`, or export pushes (`export neo4j --push`, `export falkordb --push`): they fetch remote content or send graph data out. Local files in, local graph out.

## Handling graph output

- Treat `graphify-out/graph.json` (and the whole `graphify-out/` directory: analysis, manifest, AST cache) as source-code-level sensitive: it contains symbol names, file paths, line numbers, and call structure of the indexed code. Keep it inside the project, do not commit it to a public repo, do not upload or paste it wholesale into external services, and delete it when the analysis is done if the project does not want it kept.

- Edges carry a confidence label. EXTRACTED edges come straight from the AST; INFERRED edges are heuristic guesses (the smoke sample produced one: `main() -> .run() calls INFERRED`). Before relying on an INFERRED edge for any conclusion, open the cited source file and line and verify it in the actual code. The same applies to `query`/`path`/`affected` answers that traverse INFERRED edges: say which hops are inferred.

- The graph only sees what tree-sitter parses: binary assets, engine scene/blueprint files, generated code that is not on disk, and dynamic dispatch are absent or approximate. Absence of an edge is not proof of absence of a dependency.

## How to use it

- Build or refresh: `GRAPHIFY_QUERY_LOG_DISABLE=1 ~/workspace/tools/graphify/.venv/bin/graphify extract <path> --code-only`. Output lands in `<path>/graphify-out/graph.json` unless `--out DIR` redirects it (then `<DIR>/graphify-out/`). `update <path>` re-extracts code files into an existing graph without an LLM and is also acceptable.

- Query locally against the built graph, always with the log disabled and an explicit `--graph <path>/graphify-out/graph.json` when not running inside the project: `explain "X"`, `path "A" "B"`, `affected "X"`, `query "<question>"`, plus the cheap lookups `def NAME`, `callers NAME`, `callees NAME`, `chain FROM TO`, `importers FILE`, `outline FILE`, `god-nodes`, and `cycles`. These read graph.json only.

- Run `graphify --help` before using an unfamiliar subcommand; this tool moves fast (0.9.x with frequent releases), so flags from memory may not match 0.9.130. Upgrading is a deliberate, reviewed change to the pinned version in the venv, never an implicit `pip install -U`.

- Report findings with the source file and line the graph cites, and distinguish EXTRACTED from INFERRED evidence. If the build fails or produces an empty graph, report the exact error instead of describing the codebase from the graph anyway.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
