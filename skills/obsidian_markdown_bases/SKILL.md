# Obsidian Markdown and Bases

- Source: adapted from `obsidian-markdown` and `obsidian-bases` in obsidianmd/obsidian-skills (https://github.com/obsidianmd/obsidian-skills, paths `plugins/obsidian/skills/obsidian-markdown/SKILL.md` and `plugins/obsidian/skills/obsidian-bases/SKILL.md`), by the Obsidian team (Steph Ango, kepano), licensed MIT.
- Adaptation note: only the two pure-text format skills were taken. The upstream skills that drive external tools (obsidian-cli, obsidian-headless, defuddle, knap) and json-canvas were excluded; nothing here runs a CLI or touches a vault except by writing plain text files the user asked for.

## Scope and workflow

- Obsidian Flavored Markdown extends CommonMark and GFM with wikilinks, embeds, callouts, properties, comments and other syntax. Standard Markdown is assumed knowledge; this skill covers only the Obsidian-specific extensions plus Bases.
- Create a note in order: add frontmatter properties, write content in standard Markdown plus Obsidian syntax, link related notes with wikilinks, embed content where needed, add callouts for highlighted information, then verify it renders correctly.
- Follow the vault's own settings when writing files directly. Read the configuration folder (`.obsidian` unless changed) without editing it; a missing file or key means the default. Check whether internal links are wikilinks or Markdown links, the new-link format, where attachments and new notes go, and the template and daily-note folders and formats.
- Keep data in the user's hands: notes and `.base` files are open-format plain text, suitable for a local vault holding Life Archive material or IP worldbuilding, versioned with git if the user wants. Never move vault content to a cloud service as a side effect of formatting it.

## Wikilinks and embeds

- Link notes inside the vault with `[[Note Name]]`, display text with `[[Note Name|Display Text]]`, a heading with `[[Note Name#Heading]]`, a block with `[[Note Name#^block-id]]`, and a same-note heading with `[[#Heading]]`. Use standard Markdown links for external URLs, unless the vault is configured for Markdown internal links.
- Inside Markdown tables, escape the alias pipe as `[[Note\|Alias]]` so it is not parsed as a cell delimiter, and leave a blank line above a table that follows a paragraph.
- Remember links resolve by file name, not by the `aliases` property: a bare `[[Alias]]` stays unresolved, so write `[[Note|Alias]]` to show an alias.
- Define a block ID by appending `^block-id` to a paragraph; for lists and quotes, put the block ID on a separate line after the block.
- Embed by prefixing a wikilink with `!`: `![[Note Name]]` for a full note, `![[Note Name#Heading]]` for a section, `![[image.png]]` or `![[image.png|300]]` for an image with optional width, and `![[document.pdf#page=3]]` for a PDF page.

## Callouts, properties, tags and formatting

- Write callouts as a blockquote starting with `> [!type]`, optionally with a custom title after the type, and foldable with `-` for collapsed by default or `+` for expanded. Common types: note, tip, warning, info, example, quote, bug, danger, success, failure, question, abstract and todo.
- Put properties in YAML frontmatter at the top of the file: title, date, tags as a list, aliases, cssclasses and any project fields such as status. Default properties are `tags` for searchable labels, `aliases` for link suggestions, and `cssclasses` for styling.
- Use inline tags as `#tag` or nested `#nested/tag`. Tags may contain letters, numbers, underscores, hyphens and slashes but must include at least one non-numerical character; a space ends the tag. Tags can also live in frontmatter.
- Hide text from reading view with `%%comment%%` inline or a `%%` block. Highlight with `==text==`.
- Use LaTeX math inline as `$...$` and in blocks with `$$`, Mermaid diagrams in fenced `mermaid` blocks (link nodes to notes with `class NodeName internal-link;`), and footnotes as `[^1]` with a matching definition, or inline with `^[text]`.

## Bases: database views over notes

- A `.base` file is valid YAML describing a database-like view over vault notes. Build one in order: create the file, define scope with `filters`, add computed `formulas`, configure one or more `views`, validate the YAML and every referenced property and formula, then open it in Obsidian to confirm it renders. If it does not open as a base at all, check that Bases is enabled under Settings, Core plugins.
- Write global `filters` as a single expression string or a recursive object with exactly one key, `and`, `or` or `not`, nesting as needed; view-level filters follow the same rules. Filter by tag, folder, property or date, for example `'status == "active"'` or `file.hasTag("archived")`, using the usual comparison and logic operators.
- Define formula properties in the top-level `formulas` section as quoted expressions, and reference them as `formula.name`. Useful functions include `if()`, `date()`, `now()`, `today()`, `duration()`, `file()` and `link()`. Subtracting dates yields a Duration: access `.days`, `.hours` or another numeric field before applying number functions, since Duration itself does not support rounding or division.
- Know the three property kinds: note properties from frontmatter (`note.author` or bare `author`), file properties (`file.name`, `file.path`, `file.folder`, `file.ext`, `file.size`, `file.ctime`, `file.mtime`, `file.tags`, `file.links`, `file.backlinks`, `file.embeds`), and formula properties. In `order`, `filters`, `groupBy` and `sort` a note property may be bare or prefixed, but in the top-level `properties` section always write `note.author`, or Obsidian ignores the setting and shows the raw name as the column header.
- Configure views of type `table`, `cards`, `list`, `map` or `kanban`, each with a name, an `order` list of properties to display, optional `limit`, `groupBy` with direction, `groupOrder`, multi-property `sort` with uppercase `ASC` or `DESC` directions, view filters, and `summaries`. A sort entry with a lowercase direction or written as a string is silently ignored.
- Use built-in summaries such as Average, Min, Max, Sum, Range, Median, Stddev, Earliest, Latest, Checked, Unchecked, Empty, Filled and Unique, or define custom summary formulas over `values` in the top-level `summaries` section and map a displayed property to the custom name in the view. If a summary footer is empty, check the names match.
- Note the kanban constraints: it groups cards into columns by its `groupBy` property, dragging a card updates that property, and grouping by a formula or most file properties makes cards immovable. Map views need latitude and longitude properties plus the Maps community plugin.
- Mind YAML quoting: quote filter and formula expressions, especially strings containing special characters or inner quotes, and never reference `formula.X` without defining `X`. Most Bases errors are quoting errors or undefined references.

## Verification

- Re-read the finished note or `.base` file as plain text, parse the frontmatter or `.base` content as YAML, and confirm every wikilink target, embedded file, property and formula reference exists or is intentionally a placeholder the user approved.
- State plainly what could not be verified without opening Obsidian, such as final rendering, instead of claiming the view works.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
