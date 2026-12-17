# Study Pack Flashcards

## Source and license

- Adapted in Muse on 2026-12-17 from SYuan03/Skill-Anything (https://github.com/SYuan03/Skill-Anything), author SYuan03, MIT License. Upstream README read via browser.open on 2026-12-17; this file keeps the study-pack method in adapted form and includes none of its code or CLI.

- Upstream idea kept: any source material becomes an interactive learning package (study guide, quizzes, flashcards, spaced repetition), and since its v0.4.1 every generated question, flashcard, and exercise must carry a verbatim source quote that is verified against the supplied text, with unsupported items rejected.

## No external key rule

- Generation is done by Muse itself in-session. Never ask for, accept, store, or use an external LLM API key for this workflow, and never send study material to a third-party model endpoint to generate cards.

- Do not install or run the upstream CLI or its dependencies for this. If the user later wants the real tool, that is a separate, explicit decision with its own review.

## Inputs and coverage

- Work from material the user supplies or points to (notes, textbook chapters, PDFs, transcripts, past papers). State what was actually read; material that could not be opened is listed as uncovered, not silently skipped.

- Split long material by its own structure (chapters, headings, sections) and allocate questions per section, with a guaranteed minimum per section, so later chapters are not crowded out by the first pages. Report coverage per section with the pack.

- Scale counts to the evidence available: thin source, fewer cards. Never pad a pack with invented facts to hit a round number.

## The verbatim-quote rule

- Every quiz question, flashcard, and exercise carries a verbatim quote from the source that supports its answer, plus a locator (chapter, section, or page when known).

- Verify each quote against the source text before delivering. A quote that cannot be found verbatim means the item is rejected or rewritten until it can; paraphrase dressed as quotation is a defect.

- The answer must follow from the quoted passage. If answering requires knowledge outside the supplied material, either supply that passage or drop the item, and mark any deliberate beyond-source extension as such.

- Keep citations attached through every export format (Markdown pack, Anki-style TSV, printable list), so a card never travels without its evidence.

## Pack structure

- Default pack: a short structured study guide (outline, key concepts, glossary, cheat sheet, common traps), then quizzes with explanations, then flashcards, then a suggested review order. Trim sections the user does not need instead of producing all of them by rote.

- Mix question types to match the target exam: recall, discrimination between confusable concepts, scenario application, and error-spotting. For objective exams, mirror the real format (option count, stem style) when the user provides samples.

- Explanations explain why the right answer is right and why the tempting wrong answers are wrong, each tied back to the quoted passage.

## Serving the post-exam lines

- Primary uses: 广东事业单位, 教资, 软考初级, and 英语四级 preparation after the postgraduate exam, plus graduation-thesis background reading. Keep separate packs per exam line; do not merge syllabi.

- For vocabulary and formula-heavy material, prefer many small cards with exact source wording; for conceptual material, prefer fewer cards that force discrimination and application.

- Suggest spaced-repetition scheduling (for example Anki with FSRS) as the review engine and export cards in an import-ready form when asked, instead of inventing a bespoke review system. Track what was generated from which source version, so updated material regenerates only the affected sections.

## Quality gate before delivery

- Audit the finished pack: every item has a verified verbatim quote and locator, no duplicates, no malformed options, no missing answers or explanations, and section coverage matches the source structure.

- Report the audit result with the pack, including rejected items and uncovered sections. A pack that cannot show its evidence is a draft, and is labeled one.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
