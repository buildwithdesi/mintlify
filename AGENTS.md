# Documentation project instructions

## About this project

- This is the Digital Alchemy documentation hub, built on [Mintlify](https://mintlify.com). The GitHub repo is [buildwithdesi/mintlify](https://github.com/buildwithdesi/mintlify)
- One Mintlify site hosts multiple products via the product switcher in `docs.json`
- Current products: **Vibe Audit**, **Skills**, **Studio**
- [Vibe Audit](https://github.com/buildwithdesi/vibeaudit) is a zero-config security scanner for AI-generated ("vibe-coded") JavaScript and TypeScript codebases, distributed as `@jackdog668/vibeaudit`
- [Skills](https://github.com/buildwithdesi/skills) is the public catalog of Digital Alchemy agent skills
- **Studio** explains this hub and how to add the next product
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json` — it is schema-validated and rejects unknown keys, so verify key names against `https://mintlify.com/docs.json` rather than guessing
- A page appears in the sidebar only if it is listed in the `navigation` block of `docs.json`
- Run `node scripts/check-navigation.mjs` after adding or moving MDX. It fails on pages missing from navigation, listed paths with no file, and duplicate paths. CI runs the same check.
- Merging to the default branch deploys to production automatically
- Use the Mintlify MCP server, `https://mcp.mintlify.com`, to edit content and settings via MCP
- Use the Mintlify docs MCP server, `https://www.mintlify.com/docs/mcp`, to query information about using Mintlify via MCP

## Products and folders

- Keep **Vibe Audit** pages at their current root-relative paths (`introduction.mdx`, `usage/`, `rules/`, `api/`, `configuration/`). Do not nest them under `vibe-audit/` — that would change live URLs
- Put each new product in its own folder (`skills/`, `studio/`, then `your-product/`)
- To add a product: copy `_templates/product/` to a new folder, write MDX pages, then add a `products[]` object in `docs.json`. See `studio/add-a-product.mdx` and `studio/navigation.mdx`
- Cross-product links use the page path (`/skills/overview`, `/quickstart`). Do not invent URL prefixes that are not file paths

## Terminology

Use this vocabulary only on **Vibe Audit** pages (`introduction.mdx`, `quickstart.mdx`, `installation.mdx`, `usage/`, `configuration/`, `rules/`, `api/`):

- The product is **Vibe Audit** (two words, both capitalized). The command is `vibeaudit`, lowercase and unspaced, always in code formatting.
- Say **finding**, never "issue", "error", "alert", or "problem". A scan produces findings.
- Say **rule** for a single check and **category** for a group of rules. Reference rules by their ID: `exposed-secrets`, `missing-auth`.
- Say **scan** for the action and **report** for the output. "Audit" is acceptable as a noun for the whole operation, not as a synonym for report.
- Severity labels are **CRIT**, **WARN**, and **INFO** — uppercase, exactly these three.
- Say **security grade** for the A–F letter grade, not "score" — "score" refers only to CVSS.
- Write **CVSS v3.1**, **CWE ID**, and **OWASP Top 10 (2021)** in those exact forms.
- Say **target** for the scan argument — a local directory path, or a GitHub repository as `owner/repo` or a full URL.
- The config file is `.vibe-audit.json`. Fix prompts are written to `VIBE-AUDIT-FIXES.md`.
- **SCA** means software composition analysis; expand it on first use per page.
- Say **AI coding tool** for the Claude Code / Cursor / Lovable / Replit category, not "AI IDE" or "copilot".

On **Skills** pages, the catalog is **Skills**. Name individual skills by their folder ID in code formatting: `skill-map`. Do not document skills that are not yet public in [buildwithdesi/skills](https://github.com/buildwithdesi/skills).

On **Studio** pages, this repository is the **docs hub**. Say **product** for a switcher entry and **page** for an MDX file.

## Style preferences

- Use active voice and second person ("you")
- Keep sentences concise — one idea per sentence
- Use sentence case for headings
- Use **US English** spelling: "summarizing", "prioritize", "analyze", "behavior". The existing pages are inconsistent here; correct British spellings when you touch a page.
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, flags, and rule IDs
- Show flags in their long form first, with the short alias after: `--format, -f`
- Every command example must be runnable as written — prefer `npx @jackdog668/vibeaudit` over a bare `vibeaudit` unless the page is specifically about a global install
- Give every page a frontmatter `title`, `sidebarTitle`, and `description`. The `title` carries the SEO weight and may be longer; `sidebarTitle` should be two or three words.
- Use `<ParamField>` for flags and options, `<Steps>` for ordered procedures, and `<CardGroup>` for navigation hubs

## Content boundaries

- Never include real secrets, API keys, tokens, or live endpoints in examples. Use obvious placeholders like `sk-example-not-a-real-key`.
- Vulnerability examples should show the shape of the flaw and its fix. Do not write working exploit payloads.
- Do not document unreleased rules, unshipped flags, or internal roadmap plans.
- Do not reference internal infrastructure, private repositories, dashboards, or team processes.
- The rule and category counts (102 rules, 17 categories) appear across several Vibe Audit pages. If a count changes, update every occurrence rather than editing one page.
- Do not claim compliance certification. Vibe Audit maps findings to CWE, CVSS, and OWASP; it does not certify a codebase as compliant with any standard.
