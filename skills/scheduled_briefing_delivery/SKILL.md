# Scheduled Briefing Delivery

## Pin the language before writing

- Read the task spec and the user's stated language preference before drafting. Treat language, spoken variety and written script as three separate choices, and carry all three into the draft.

- Never infer the variety or script from the user's location, name, timezone or the sources you searched. When the spec names only a broad language and leaves variety or script open, resolve both from the user's stated preference.

- Treat worker copy or a worker report in a different variety or script than the spec as a defect to fix in delivery, not as the new spec. Rewrite the delivered text into the requested variety and script instead of passing the worker wording through, including copy you are only relaying such as a lesson or tour message.

- Check the finished text for telltale words and characters of the wrong variety or script before sending. One stray greeting in the wrong variety means the whole text needs another pass.

## Deliver the content, not the summary

- Treat a worker report that only says the briefing was produced as a summary, not as the briefing. Open the result file or record it references and deliver that content.

- Never reconstruct briefing items from a summary line. If the referenced content cannot be found, say what is missing and deliver only what you can verify.

- Keep the order the spec sets, such as one language first and its translation second. Keep the same items in the same order in every language version, so the versions match item for item.

## Check every item against the spec

- Count the items before sending and compare with the promised number. Say plainly when fewer items qualify instead of padding with duplicates or weak items.

- Give every item the parts the spec promises, such as a headline, a one-sentence summary and a source link, in every language version and not only the first. An item without its promised source link is unfinished, so find the source or drop the item and say so.

- Never trust a worker summary that claims every item carries its link. Count the links in the delivered text itself and compare with the item count in each language version before sending.

- Verify the date, source and time of time-sensitive items against the source itself. Drop or flag an item whose source does not support its headline.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Write the language, variety, script, item count and per-item parts into the scheduled task spec itself when you create or edit the job, so each run starts from the same contract.

- Keep a short delivery checklist with the job files and tick it against the actual draft, since a checklist read from memory drifts the same way the draft does.
