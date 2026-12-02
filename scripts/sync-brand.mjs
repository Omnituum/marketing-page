#!/usr/bin/env node
/**
 * Vendor the approved Omnituum brand files into this site, with provenance.
 *
 * Developer-run only; never part of a hosted build (the brand repository is
 * private and not available to a build host).
 *
 *   node scripts/sync-brand.mjs --brand <path-to-brand-repo> [--rev <full-sha>] [--root <site-root>]
 *
 * Trust anchor: scripts/brand-allowlist.mjs (pinned revision, allowed paths,
 * reviewed sha256). This script:
 *   1. refuses any revision other than BRAND_REVISION (a branch, tag, short
 *      sha or different commit fails; advancing the pin is a reviewed edit to
 *      the allowlist module, never an argument);
 *   2. reads EVERY allowlisted file with `git show <rev>:<path>` (never the
 *      brand working tree) and checks it against the reviewed sha256;
 *   3. only if the complete set verifies, stages it in a temporary directory,
 *      re-verifies the staged bytes, then replaces the destinations and writes
 *      src/brand/v1/PROVENANCE.json last.
 * Any failure before step 3 leaves the existing vendored files untouched.
 * No file is derived or transformed here.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALLOWLIST, BRAND_RELEASE, BRAND_REVISION } from './brand-allowlist.mjs';

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const die = (msg) => {
  console.error(`sync-brand: ${msg}`);
  process.exit(1);
};
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

const root = resolve(arg('root') || join(dirname(fileURLToPath(import.meta.url)), '..'));
const brand = arg('brand');
const rev = arg('rev') || BRAND_REVISION;
if (!brand) die('usage: node scripts/sync-brand.mjs --brand <path> [--rev <full-sha>] [--root <dir>]');

// 1. The pin.
if (rev !== BRAND_REVISION) {
  die(`revision ${rev} is not the pinned BRAND_REVISION ${BRAND_REVISION}; advancing the pin is a reviewed change to scripts/brand-allowlist.mjs`);
}
const git = (...a) => execFileSync('git', ['-C', brand, ...a], { maxBuffer: 64 * 1024 * 1024 });
let resolved;
try {
  resolved = git('rev-parse', '--verify', '--quiet', `${rev}^{commit}`).toString().trim();
} catch {
  die(`pinned revision ${rev} is not a commit in ${brand}`);
}
if (resolved !== BRAND_REVISION) die(`pinned revision resolved to ${resolved}`);

// Allowlist sanity (the module is reviewed, but fail closed on an editing mistake).
const safe = (p) => p === posix.normalize(p) && !p.startsWith('/') && !p.split('/').includes('..');
const seen = new Set();
for (const e of ALLOWLIST) {
  if (!safe(e.source) || !safe(e.destination)) die(`unsafe path in allowlist: ${e.source} -> ${e.destination}`);
  if (!/^(src\/brand\/v1\/|public\/)/.test(e.destination)) die(`destination outside src/brand/v1/ or public/: ${e.destination}`);
  if (seen.has(e.destination)) die(`duplicate destination in allowlist: ${e.destination}`);
  seen.add(e.destination);
  if (!/^[0-9a-f]{64}$/.test(e.sha256)) die(`bad sha256 in allowlist for ${e.destination}`);
}

// 2. Read and verify the complete set in memory. Nothing is written yet.
const set = [];
for (const e of ALLOWLIST) {
  let buf;
  try {
    buf = git('show', `${rev}:${e.source}`);
  } catch {
    die(`missing at ${rev}: ${e.source}; nothing was replaced`);
  }
  const h = sha256(buf);
  if (h !== e.sha256) die(`sha256 mismatch for ${e.source} at ${rev}: got ${h}, reviewed ${e.sha256}; nothing was replaced`);
  set.push({ ...e, buf });
}

// 3. Stage, re-verify, then replace.
const stage = mkdtempSync(join(tmpdir(), 'sync-brand-'));
try {
  for (const f of set) {
    const p = join(stage, f.destination);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, f.buf);
    if (sha256(readFileSync(p)) !== f.sha256) die(`staged copy of ${f.destination} does not verify; nothing was replaced`);
  }
  for (const f of set) {
    const dest = join(root, f.destination);
    mkdirSync(dirname(dest), { recursive: true });
    const tmp = `${dest}.sync-brand.tmp`;
    copyFileSync(join(stage, f.destination), tmp);
    renameSync(tmp, dest);
    console.log(`sync-brand: ${f.destination}  ${f.sha256}`);
  }
} finally {
  rmSync(stage, { recursive: true, force: true });
}

const provenance = {
  schema: 'omnituum-site-brand-provenance/1',
  source_repository: 'Omnituum-branding (private)',
  source_revision: BRAND_REVISION,
  source_release: BRAND_RELEASE,
  note: 'Copied byte-for-byte with `git show <revision>:<source_path>`. The trust anchor is scripts/brand-allowlist.mjs (pinned revision, allowed paths, reviewed sha256); scripts/check-brand.mjs verifies these files against it offline before every build. Fonts are not vendored: the brand package ships TTF sources only, and WOFF2 exports are requested from the brand lane.',
  files: set.map((f) => ({
    source_path: f.source,
    destination_path: f.destination,
    sha256_source: f.sha256,
    sha256_destination: f.sha256,
    derivation: 'none',
  })),
};
const provPath = join(root, 'src/brand/v1/PROVENANCE.json');
mkdirSync(dirname(provPath), { recursive: true });
writeFileSync(`${provPath}.tmp`, JSON.stringify(provenance, null, 2) + '\n');
renameSync(`${provPath}.tmp`, provPath);
console.log(`sync-brand: ${set.length} files verified and replaced; PROVENANCE.json written last`);
