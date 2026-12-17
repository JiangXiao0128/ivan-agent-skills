# Firecrawl — web pages to Markdown, with terms discipline

## Source, license, audit
- Upstream: firecrawl/firecrawl, server AGPL-3.0, SDKs MIT.
  Own-wording guidance only; nothing vendored, no account created,
  no API key stored by this skill.
- Self-hosting the full stack (API + Playwright + Redis + RabbitMQ +
  Postgres) is heavy and its quickstart ships without auth; treat
  any self-host as trusted-network only, never internet-exposed.
  Cloud use sends target URLs (and page content) to Firecrawl —
  never send private, logged-in, or personal-data pages there.

## When it earns its place
Daily-news/research pages that browser text-fetch mangles:
JS-rendered articles, documentation sites, structured extraction
(price/spec tables) for 日报, skill research, 毕设 references.
Plain static pages: use the normal fetch first; Firecrawl is the
second tool, not the default.

## Rules
1. Public pages only. No login walls, no paywall circumvention, no
   scraping behind accounts （抖音/小红书/B站 logged-in content stays
   on the share-link/manual route). Respect robots.txt and site
   terms; a tool being able to fetch is not permission.
2. One page before a crawl. `scrape` first; `crawl`/`map` only with
   an explicit limit, depth, and include/exclude paths, and a
   stated reason. Bulk crawling a site for 日报 is never justified.
3. Rate and volume stay human-scale. No parallel hammering, no
   retry storms; a 429/block is a stop, not a puzzle.
4. Output is evidence, not truth: keep source URL + fetch date with
   every Markdown file, verify numbers/dates against the page, and
   quote sparingly (copyright). Extracted JSON gets spot-checked
   against the rendered page before it enters any report.
5. Cost discipline: cloud credits are metered. Batch research
   questions first, cache results in the workspace, do not re-scrape
   the same page in the same task.
6. Keys, if 小帆 later approves an account, live in the secure
   credential flow only — never in skill files, scripts, or chat.

## Verdict recorded 2026-12-17
Worth having as a research tool; not worth self-hosting pre-exam.
Start (post-exam, with approval) on cloud free tier for public
pages, or skip entirely if browser fetch keeps sufficing.
