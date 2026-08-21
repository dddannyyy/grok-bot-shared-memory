#!/usr/bin/env node
// Validates the Grok skill definition and the repository's internal doc links.
// Self-contained: no network access required.

import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const checks = [];

function record(ok, message) {
  checks.push({ ok, message });
  if (!ok) errors.push(message);
}

// 1. SKILL.md must exist and expose valid YAML frontmatter with required fields.
const skillPath = resolve(repoRoot, "SKILL.md");
if (!existsSync(skillPath)) {
  record(false, "SKILL.md is missing");
} else {
  const raw = readFileSync(skillPath, "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    record(false, "SKILL.md is missing a YAML frontmatter block (--- ... ---)");
  } else {
    let front;
    try {
      front = yaml.load(match[1]);
    } catch (e) {
      record(false, `SKILL.md frontmatter is not valid YAML: ${e.message}`);
    }
    if (front && typeof front === "object") {
      for (const field of ["name", "description"]) {
        const value = front[field];
        record(
          typeof value === "string" && value.trim().length > 0,
          `SKILL.md frontmatter defines a non-empty "${field}"`,
        );
      }
    }
  }
}

// 2. Every relative markdown link/reference must point to a file that exists.
const markdownFiles = ["README.md", "SKILL.md"];
const linkPattern = /\[[^\]]*\]\(([^)]+)\)/g;
for (const file of markdownFiles) {
  const abs = resolve(repoRoot, file);
  if (!existsSync(abs)) continue;
  const content = readFileSync(abs, "utf8");
  for (const m of content.matchAll(linkPattern)) {
    const target = m[1].split("#")[0].trim();
    const isExternal = /^(https?:|mailto:)/i.test(target) || target === "";
    const isPlaceholder = target.startsWith("[") || target.toUpperCase().includes("YOUR ");
    if (isExternal || isPlaceholder) continue;
    const resolved = resolve(repoRoot, target);
    record(existsSync(resolved), `${file} link resolves to an existing file: ${target}`);
  }
}

// 3. Report inline code files referenced in README ("- `X` — ...") exist.
const readmePath = resolve(repoRoot, "README.md");
if (existsSync(readmePath)) {
  const readme = readFileSync(readmePath, "utf8");
  const filesSection = readme.match(/##\s*Files([\s\S]*?)(\n##\s|\n*$)/);
  if (filesSection) {
    const refPattern = /`([^`]+\.(?:md|mjs|js|json|jsonc))`/g;
    for (const m of filesSection[1].matchAll(refPattern)) {
      const ref = m[1];
      record(
        existsSync(resolve(repoRoot, ref)),
        `README "Files" section reference exists: ${ref}`,
      );
    }
  }
}

for (const { ok, message } of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${message}`);
}

if (errors.length > 0) {
  console.error(`\n${errors.length} validation error(s) found.`);
  process.exit(1);
}
console.log(`\nAll ${checks.length} skill/doc checks passed.`);
