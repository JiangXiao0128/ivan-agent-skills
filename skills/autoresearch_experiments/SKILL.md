# Autoresearch Experiments

## Source, license and audit

- Upstream: https://github.com/karpathy/autoresearch — MIT License
  (stated in README; repo ships no separate LICENSE file).
- Commit reviewed: `228791f` (shallow clone, README read as plain
  text only; no code executed, nothing downloaded).
- SkillSpector static scan (`--no-llm`, whole repo) 2026-12-17:
  **69/100 HIGH, DO NOT INSTALL** — self-modification and chaining
  findings describe the intended agent-edits-training-code loop;
  pickle/torch.load and unbounded-resource findings are real if run
  as-is. Nothing upstream is installed or run; guidance only.
- Manual verdict: tiny, legible design — three files,
  one metric. The one dangerous line upstream is the suggestion to
  run the agent with "all permissions disabled". That part is
  explicitly rejected below; an overnight unattended agent with
  full shell access is how a laptop gets wiped or a key leaks.
- NOT adopted: upstream code, the disable-permissions workflow,
  curl-pipe-shell installer steps, H100-scale defaults.
- Sync to GitHub ivan-agent-skills: pending.

## The idea worth keeping

Give an agent a small but real training setup and let it iterate
autonomously: edit one file, train for a fixed short budget, check
one metric, keep or discard, repeat, and leave a log to read in the
morning. The human's job shifts from editing training code to
writing the instruction file ("programming the program") that
defines the search space, the rules, and what counts as progress.

Three-file discipline:
- `prepare.py` — data prep + evaluation. Frozen. The agent never
  touches it, so the metric can't be gamed by moving the goalposts.
- `train.py` — model, optimizer, loop. The single file the agent
  edits; every experiment is a reviewable diff of one file.
- `program.md` — human-written agent instructions: objective,
  allowed changes, budget, stopping rules, logging format.

Fixed wall-clock budget per run (upstream: 5 minutes) makes runs
comparable regardless of what changed — model size, batch, arch.
One scalar metric (upstream: validation bits-per-byte, lower is
better, vocab-independent) decides keep/discard. No vibes.

## 小帆's compute reality (plan around it, don't pretend H100)

- RTX 3060 laptop, 6GB VRAM: upstream defaults will not fit.
  Scale down hard: depth ~4 instead of 8, seq len ~256, vocab
  2048–4096 (or byte-level 256), total batch ~2^14 tokens,
  window pattern plain "L", smaller eval set. Prefer a narrow,
  low-entropy dataset (TinyStories-style) so a tiny model can
  actually show signal in minutes.
- Kaggle: GPU quota exists on paper (T4 x2, ~30h/week) but phone/
  identity verification is pending and 小帆 parked it until after
  the exam. Kaggle sessions also cap runtime and idle out — an
  "overnight" loop there means checkpointing the experiment ledger
  and resuming, not one continuous run. Verify quota actually
  works with one manual 5-minute run before designing around it.
- Either way: first milestone is ONE manual run end-to-end that
  小帆 watches. Only then an agent loop, first for 1 hour attended,
  only later overnight.

## Guardrails for the loop

- Never disable agent permissions. The loop runs in a dedicated
  folder/repo copy with no credentials, no SSH keys, no access to
  Linmiu/IP/private repos. Network off during training runs except
  the one-time dataset download 小帆 approves.
- The agent may edit only the designated train file (and its own
  log). Any edit to data/eval/metric code invalidates the run —
  discard and flag, don't "fix" silently.
- Every experiment appends to a ledger: timestamp, diff summary,
  hypothesis, metric, keep/discard, wall time. The ledger is the
  deliverable; a better model without a ledger is an anecdote.
- Hard caps: total runs, total wall time, disk for checkpoints
  (keep best + last only). Thermal reality on a laptop: overnight
  full-GPU in a dorm room needs ventilation and a temperature
  cutoff; a throttled 3060 makes run times incomparable anyway.
- Keep/discard threshold: improvement must beat run-to-run noise.
  Re-run the incumbent once when a "win" is within noise before
  building on it.
- Stop conditions written in program.md before starting: budget
  exhausted, metric plateaued N runs, repeated OOM/crash class,
  or 小帆 says stop. The agent does not extend its own budget.

## Writing program.md (the actual skill)

State: objective in one sentence; the metric and direction; what
may change (arch, hyperparams, optimizer) and what may not (data,
eval, budget); search strategy (one change at a time early,
combine proven wins later); logging format; when to stop and
summarise. Iterate on program.md between nights based on where
the agent wasted runs — that iteration is the research skill
being practised, and it transfers directly to Linmiu agent design
and to 毕设 experiment discipline.

## Timing

Exam 2026-12-19/20 first, then boss demo, then 毕设. This is a
post-exam curiosity project with a strict timebox (e.g. one
evening setup + one overnight run), not a new mainline. If it
starts eating demo/毕设 hours, park it — the ledger keeps.
