# Academic Integrity Writing

## Source and license

- Written from scratch in Muse on 2026-12-17. Inspiration only: Imbad0202/academic-research-skills (https://github.com/Imbad0202/academic-research-skills), author Imbad0202, licensed CC BY-NC 4.0 (non-commercial). Upstream README read via browser.open on 2026-12-17. No upstream text, prompts, checklists, or structure are copied here; only the general ideas of integrity gates, citation verification, and anti-sycophancy review are absorbed and re-expressed.

- Non-commercial restriction noted: because the inspiration is CC BY-NC 4.0, do not treat this skill as a route to commercial academic-writing services, and do not import upstream material into it later without re-checking that license.

- Scope for now: a lightweight gate set for coursework and graduation-thesis drafting support. The full upstream pipeline (deep research, simulated peer review, systematic-review screening) is deliberately deferred until the graduation-thesis writing period, and would be evaluated then as its own decision.

## Authorship rule

- The user is the author and answers for every claim submitted. AI assistance drafts, checks, and challenges; it does not decide the research question, the method, or the interpretation, and it does not help disguise AI involvement where disclosure is required.

- Never fabricate data, results, experiments, interviews, or references. A missing result is reported as missing; a weak result is reported as weak. Both are usable thesis material; invented material is not.

- Never write to evade plagiarism or AI detectors. The goal is better, checkable writing, not concealment.

## Integrity gates

- Gate before drafting: the question, method, and evidence base are stated in the user's own terms. If the evidence cannot support the intended claim, shrink the claim before writing around it.

- Gate after drafting: every load-bearing claim is traced to its source or marked as the user's own analysis. Claims that trace to nothing are cut or downgraded to explicitly labeled speculation.

- Gate before submission: citations, numbers, figures, and quoted text are re-checked against originals after the final revision, because revisions silently break references that were correct in earlier drafts.

- A gate that fails stops the line: fix the failure or record it openly in the draft for the user to decide. Never wave a known failure through to meet a deadline quietly.

## Citation verification

- A citation exists only if the source was actually opened and read at the relevant passage. Search-result snippets, other papers' reference lists, and model memory do not count as reading.

- Check three things per citation: the source exists (real authors, venue, year), the locator is right (page, section, or paragraph), and the source actually supports the sentence it is attached to. A real paper cited for a claim it never made is a hallucination with a DOI.

- Keep a source log while writing: full reference, where it was read, and the exact passage relied on. Reconstructing provenance afterward from memory is how errors enter.

- When a source cannot be obtained, say so and either find a readable alternative or remove the dependent claim. Never cite from an abstract while implying the full text was read; if only the abstract was read, the claim must fit inside the abstract.

## Anti-sycophancy review

- Review the draft as a skeptical examiner, not a supporter: name the weakest claim, the most likely objection, the missing control or comparison, and any place where correlation is dressed as causation.

- Do not soften findings to please. If the design cannot answer the question, say that plainly and offer the smallest redesign or rescoping that could.

- Distinguish evidence strength in the text itself: established result, single-study finding, theoretical prediction, and personal inference each get their own wording, and none borrows the authority of another.

- Present the strongest alternative explanation for the user's own results before a reviewer does, and state what observation would discriminate between them.

## Working habits

- Keep the user's voice and terminology; flag machine-sounding filler by rewriting for precision, not by cosmetic synonym swaps.

- Track open integrity items (unverified citation, missing locator, unsupported claim) in one visible list attached to the draft, cleared item by item, never silently dropped.

- Token and time cost are real: apply full gates to load-bearing sections and lighter checks to boilerplate, and say which level was applied where.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
