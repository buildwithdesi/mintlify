# Digital Alchemy documentation

Source for the Digital Alchemy documentation hub, built on [Mintlify](https://mintlify.com). One site hosts docs for every product via a product switcher.

Current products:

- **[Vibe Audit](https://github.com/buildwithdesi/vibeaudit)** — zero-config security scanner for AI-generated JavaScript and TypeScript (`@jackdog668/vibeaudit`)
- **[Skills](https://github.com/buildwithdesi/skills)** — public agent skills, starting with `skill-map`
- **Studio** — how this hub is structured and how to add the next product

## Repository layout

| Path | Contents |
| --- | --- |
| `docs.json` | Site config — theme, colors, product switcher, navigation |
| `index.mdx` | Site landing (Vibe Audit home) |
| `introduction.mdx`, `quickstart.mdx`, `installation.mdx` | Vibe Audit — Get Started |
| `usage/` | Vibe Audit — CLI, output formats, fix prompts, CI |
| `configuration/` | Vibe Audit — config file, suppressing findings, GitHub scanning |
| `rules/` | Vibe Audit — rule catalog |
| `api/` | Vibe Audit — programmatic Node API |
| `skills/` | Skills product |
| `studio/` | Hub guide, navigation rules, and "add a product" |
| `_templates/product/` | Starter files for a new product (not live pages) |
| `scripts/check-navigation.mjs` | Fails if MDX is missing from `docs.json` |
| `AGENTS.md` | Instructions for AI tools editing these docs |

Every page is MDX with YAML frontmatter. A page only appears in the sidebar if it is listed in the `navigation` block of `docs.json`.

Keep Vibe Audit pages at these paths so live URLs (`/quickstart`, `/rules/overview`, and the rest) do not change. Put each new product in its own folder and register it under `navigation.products`. See [`studio/add-a-product.mdx`](./studio/add-a-product.mdx).

## Local development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint):

```bash
npm i -g mint
```

From the repository root, where `docs.json` lives:

```bash
mint dev
```

The preview runs at `http://localhost:3000`. Use the product switcher in the sidebar to move between Vibe Audit, Skills, and Studio.

Before opening a pull request, confirm every page is in the sidebar and links resolve:

```bash
node scripts/check-navigation.mjs
mint broken-links
```

## Publishing

The [Mintlify GitHub app](https://dashboard.mintlify.com/settings/organization/github-app) watches this repository. Merging to the default branch deploys to production automatically — there is no separate build or release step. Pull requests get a preview deployment.

## AI-assisted writing

Install Mintlify's documentation skill for Claude Code, Cursor, Windsurf, and other configured tools:

```bash
npx skills add https://mintlify.com/docs
```

It supplies component reference, writing standards, and workflow guidance. Project-specific conventions — products, terminology, style, what not to document — live in [`AGENTS.md`](./AGENTS.md).

## Troubleshooting

- **Dev server won't start** — run `mint update` to get the latest CLI.
- **Page 404s locally** — confirm you are running `mint dev` from the folder containing `docs.json`.
- **Page missing from the sidebar** — add it to the `navigation` block of `docs.json`. `node scripts/check-navigation.mjs` lists orphans.
- **Product missing from the switcher** — add a `products[]` object with `product`, `description`, `icon`, and `groups`.
- **Config change has no effect** — validate `docs.json` against its schema; unknown keys are rejected rather than ignored.
