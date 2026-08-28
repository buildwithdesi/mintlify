#!/usr/bin/env node
/**
 * Keep the docs hub organized: every MDX page must be in docs.json
 * navigation (or an explicit allowlist), and every navigation path must
 * exist on disk.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS_JSON = path.join(ROOT, "docs.json");

/** Homepage is served at `/` and is not listed in the product switcher. */
const ALLOWLIST = new Set(["index"]);

const SKIP_DIRS = new Set([
  ".git",
  ".github",
  ".mintlify",
  "node_modules",
  "drafts",
  "_templates",
  "scripts",
]);

function collectPagePaths(node, acc) {
  if (node == null) {
    return;
  }
  if (typeof node === "string") {
    acc.push(node.replace(/^\//, "").replace(/\.mdx?$/, ""));
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) {
      collectPagePaths(item, acc);
    }
    return;
  }
  if (typeof node !== "object") {
    return;
  }
  if (typeof node.page === "string") {
    acc.push(node.page.replace(/^\//, "").replace(/\.mdx?$/, ""));
  }
  for (const key of [
    "pages",
    "groups",
    "tabs",
    "anchors",
    "dropdowns",
    "products",
    "menu",
    "languages",
    "versions",
  ]) {
    if (key in node) {
      collectPagePaths(node[key], acc);
    }
  }
}

function walkMdx(dir, relBase, acc) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) {
      continue;
    }
    const abs = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) {
        continue;
      }
      walkMdx(abs, rel, acc);
      continue;
    }
    if (entry.name.endsWith(".draft.mdx")) {
      continue;
    }
    if (entry.name.endsWith(".mdx")) {
      acc.push(rel.replace(/\.mdx$/, ""));
    }
  }
}

function fileExistsForPage(pagePath) {
  const mdx = path.join(ROOT, `${pagePath}.mdx`);
  const md = path.join(ROOT, `${pagePath}.md`);
  return fs.existsSync(mdx) || fs.existsSync(md);
}

const docs = JSON.parse(fs.readFileSync(DOCS_JSON, "utf8"));
const navPages = [];
collectPagePaths(docs.navigation, navPages);

const seen = new Map();
const duplicates = [];
for (const page of navPages) {
  if (seen.has(page)) {
    duplicates.push(page);
  } else {
    seen.set(page, true);
  }
}

const uniqueNav = [...seen.keys()];
const missingFiles = uniqueNav.filter((page) => !fileExistsForPage(page));

const diskPages = [];
walkMdx(ROOT, "", diskPages);

const orphans = diskPages.filter(
  (page) => !ALLOWLIST.has(page) && !seen.has(page)
);

let failed = false;

function report(title, items) {
  if (items.length === 0) {
    return;
  }
  failed = true;
  console.error(`\n${title}`);
  for (const item of items) {
    console.error(`  - ${item}`);
  }
}

if (duplicates.length) {
  report(
    "Duplicate navigation paths (list each page once):",
    [...new Set(duplicates)]
  );
}
if (missingFiles.length) {
  report(
    "Navigation paths with no matching .mdx / .md file:",
    missingFiles
  );
}
if (orphans.length) {
  report(
    "MDX pages not listed in docs.json navigation (add them to a product group, or move drafts to drafts/):",
    orphans
  );
}

if (failed) {
  process.exit(1);
}

console.log(
  `Navigation check passed: ${uniqueNav.length} listed pages, ${diskPages.length} MDX files on disk.`
);
