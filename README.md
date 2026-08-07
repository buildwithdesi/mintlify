# Vibe Audit documentation

Source for the [Vibe Audit](https://github.com/buildwithdesi/vibeaudit) documentation site, built on [Mintlify](https://mintlify.com) and published by Digital Alchemy.

Vibe Audit is a zero-config security scanner for AI-generated codebases. These docs cover the CLI, configuration, the 102 security rules, and the programmatic Node API.

## Repository layout

| Path | Contents |
| --- | --- |
| `docs.json` | Site config — theme, colors, navigation, contextual AI actions |
| `index.mdx` | Landing page |
| `introduction.mdx`, `quickstart.mdx`, `installation.mdx` | Get Started group |
| `usage/` | CLI reference, output formats, fix prompts, CI integration |
| `configuration/` | Config file, suppressing findings, GitHub scanning |
| `rules/` | Rule catalog — overview plus one page per category |
| `api/` | Programmatic Node API |
| `AGENTS.md` | Instructions for AI tools editing these docs |

Every page is MDX with YAML frontmatter. A page only appears in the sidebar if it is listed in the `navigation` block of `docs.json`.

## Local development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint):

```bash
npm i -g mint
```

From the repository root, where `docs.json` lives:

```bash
mint dev
```

The preview runs at `http://localhost:3000`.

Before opening a pull request, check for dead cross-references:

```bash
mint broken-links
```

## Publishing

The [Mintlify GitHub app](https://dashboard.mintlify.com/settings/organization/github-app) watches this repository. Merging to the default branch deploys to production automatically — there is no separate build or release step. Pull requests get a preview deployment.

## AI-assisted writing

Install Mintlify's documentation skill for Claude Code, Cursor, Windsurf, and other configured tools:

```bash
npx skills add https://mintlify.com/docs
```

It supplies component reference, writing standards, and workflow guidance. Project-specific conventions — terminology, style, what not to document — live in [`AGENTS.md`](./AGENTS.md).

## Troubleshooting

- **Dev server won't start** — run `mint update` to get the latest CLI.
- **Page 404s locally** — confirm you are running `mint dev` from the folder containing `docs.json`.
- **Page missing from the sidebar** — add it to the `navigation` block in `docs.json`.
- **Config change has no effect** — validate `docs.json` against its schema; unknown keys are rejected rather than ignored.
