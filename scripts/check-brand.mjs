#!/usr/bin/env node
/**
 * Offline brand gate, run before every build.
 *
 *   node scripts/check-brand.mjs [--root <site-root>]
 *
 * 1. Provenance, against the reviewed trust anchor scripts/brand-allowlist.mjs
 *    (never against the manifest alone):
 *    - src/brand/v1/PROVENANCE.json names the pinned BRAND_REVISION;
 *    - its entries are exactly the allowlisted source -> destination pairs:
 *      none missing, none extra, no duplicates, no unsafe paths;
 *    - every derivation is in ALLOWED_DERIVATIONS ("none" only);
 *    - the manifest hashes AND the files on disk equal the reviewed sha256, so
 *      changing an asset together with its manifest entry still fails;
 *    - nothing else sits under src/brand/, and no unlisted brand-named file
 *      sits in public/.
 *    This establishes integrity relative to the reviewed provenance. It does
 *    not authenticate the brand repository; changes to the allowlist module
 *    must be reviewed.
 * 2. Tokens only: outside src/brand/, no raw colour values, no Tailwind palette
 *    colours, no legacy omni-* colours and no colour blends. Colour comes from
 *    the semantic --om-* roles through tailwind.config.js. The one exception is
 *    <meta name="theme-color">, which cannot read a custom property; its value
 *    must equal the Midnight primitive in the vendored tokens.css.
 * 3. Theme: static per page, with no theme switcher. index.html carries
 *    <html data-theme="dark">; security/index.html carries
 *    <html data-theme="light">. Nothing toggles a .dark class.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, posix, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALLOWED_DERIVATIONS, ALLOWLIST, BRAND_REVISION } from './brand-allowlist.mjs';

const rootArg = (() => {
  const i = process.argv.indexOf('--root');
  return i > 0 ? process.argv[i + 1] : undefined;
})();
const root = resolve(rootArg || join(dirname(fileURLToPath(import.meta.url)), '..'));
const rel = (p) => relative(root, p).split('\\').join('/');
const read = (p) => readFileSync(join(root, p));
const problems = [];
const fail = (msg) => problems.push(msg);

function walk(dir, out = []) {
  const abs = join(root, dir);
  if (!existsSync(abs)) return out;
  for (const name of readdirSync(abs)) {
    const p = join(abs, name);
    if (statSync(p).isDirectory()) walk(rel(p), out);
    else out.push(rel(p));
  }
  return out;
}

// ── 1. Provenance ────────────────────────────────────────────────────────────
const provPath = 'src/brand/v1/PROVENANCE.json';
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const safe = (p) => typeof p === 'string' && p === posix.normalize(p) && !p.startsWith('/') && !/^[A-Za-z]:/.test(p) && !p.split('/').includes('..');
const allowed = new Map(ALLOWLIST.map((e) => [e.destination, e]));
const listed = new Set();
if (!existsSync(join(root, provPath))) {
  fail(`${provPath} is missing`);
} else {
  let prov = {};
  try {
    prov = JSON.parse(read(provPath).toString());
  } catch {
    fail(`${provPath} is not valid JSON`);
  }
  if (prov.source_revision !== BRAND_REVISION) {
    fail(`PROVENANCE.json source_revision ${prov.source_revision} is not the pinned BRAND_REVISION ${BRAND_REVISION}`);
  }
  for (const f of Array.isArray(prov.files) ? prov.files : []) {
    const d = f.destination_path;
    if (!safe(d) || !safe(f.source_path)) {
      fail(`unsafe path in PROVENANCE.json: ${f.source_path} -> ${d}`);
      continue;
    }
    if (listed.has(d)) {
      fail(`duplicate destination in PROVENANCE.json: ${d}`);
      continue;
    }
    listed.add(d);
    const a = allowed.get(d);
    if (!a) {
      fail(`destination not in the reviewed allowlist: ${d}`);
      continue;
    }
    if (f.source_path !== a.source) fail(`source for ${d} is ${f.source_path}, allowlist says ${a.source}`);
    if (!ALLOWED_DERIVATIONS.includes(f.derivation)) fail(`unsupported derivation "${f.derivation}" for ${d}`);
    if (f.sha256_source !== a.sha256 || f.sha256_destination !== a.sha256) {
      fail(`manifest hash for ${d} differs from the reviewed sha256 ${a.sha256}`);
    }
    if (!existsSync(join(root, d))) {
      fail(`missing vendored file: ${d}`);
      continue;
    }
    const h = sha256(read(d));
    if (h !== a.sha256) fail(`file ${d} does not match the reviewed sha256 (${h})`);
  }
  for (const d of allowed.keys()) {
    if (!listed.has(d)) fail(`required asset missing from PROVENANCE.json: ${d}`);
  }
}
for (const p of walk('src/brand')) {
  if (p !== provPath && !listed.has(p)) fail(`unlisted file under src/brand/: ${p}`);
}
const brandNamed = /^(favicon|apple-touch-icon|android-chrome|omnituum|og-image|site\.webmanifest)|\.svg$/i;
for (const p of walk('public')) {
  const name = p.slice('public/'.length);
  if (brandNamed.test(name) && !listed.has(p)) fail(`brand-named file in public/ not in PROVENANCE.json: ${p}`);
  // Every file under public/fonts/ is a vendored brand asset (fonts and their licences).
  if (name.startsWith('fonts/') && !listed.has(p)) fail(`unlisted file under public/fonts/: ${p}`);
}

// ── 2. Tokens only ───────────────────────────────────────────────────────────
const midnight = (() => {
  const css = existsSync(join(root, 'src/brand/v1/styles/tokens.css')) ? read('src/brand/v1/styles/tokens.css').toString() : '';
  return (css.match(/--om-color-midnight:\s*(#[0-9A-Fa-f]{6})/) || [])[1];
})();

const scanned = [
  ...walk('src').filter((p) => !p.startsWith('src/brand/') && /\.(tsx?|css)$/.test(p)),
  'index.html',
  'security/index.html',
  'tailwind.config.js',
];
const pages = { 'index.html': 'dark', 'security/index.html': 'light' };
const palette = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black';
const rules = [
  [/#[0-9A-Fa-f]{3,8}\b/g, 'raw hex colour'],
  [/\b(rgba?|hsla?)\s*\(/g, 'raw colour function'],
  [new RegExp(`\\b(?:text|bg|border|from|via|to|ring|fill|stroke|outline|divide|placeholder|decoration|shadow|accent|caret)-(?:${palette})(?:-\\d{2,3})?\\b`, 'g'), 'Tailwind palette colour'],
  [/\bomni-(?:black|dark|violet|indigo|teal)\b/g, 'legacy omni-* colour'],
  [/gradient/gi, 'gradient (gradients belong to the logo mark only)'],
];
for (const p of scanned) {
  if (!existsSync(join(root, p))) continue;
  const lines = read(p).toString().split('\n');
  lines.forEach((line, i) => {
    for (const [re, what] of rules) {
      re.lastIndex = 0;
      for (const m of line.matchAll(re)) {
        const themeColor = p in pages && /<meta\s+name="theme-color"/.test(line) && what === 'raw hex colour';
        if (themeColor && midnight && m[0].toUpperCase() === midnight.toUpperCase()) continue;
        fail(`${p}:${i + 1}: ${what}: ${m[0]}`);
      }
    }
  });
}

// ── 3. Theme ─────────────────────────────────────────────────────────────────
for (const [page, theme] of Object.entries(pages)) {
  if (!existsSync(join(root, page))) {
    fail(`${page} is missing`);
    continue;
  }
  const html = read(page).toString();
  if (!new RegExp(`<html[^>]*\\sdata-theme="${theme}"`).test(html)) {
    fail(`${page}: <html> must carry data-theme="${theme}" statically`);
  }
}
for (const p of scanned) {
  if (!existsSync(join(root, p))) continue;
  const s = read(p).toString();
  if (/classList\.(add|toggle)\(\s*['"]dark['"]/.test(s)) fail(`${p}: toggles a .dark class; the theme is set by data-theme only`);
  if (p === 'tailwind.config.js' && /darkMode/.test(s)) fail('tailwind.config.js: darkMode must not be configured');
}

if (problems.length) {
  for (const m of problems) console.error(`check-brand: ${m}`);
  console.error(`check-brand: ${problems.length} problem${problems.length === 1 ? '' : 's'}.`);
  process.exit(1);
}
console.log(`check-brand: ${listed.size} vendored files verified; ${scanned.length} files token-clean; theme static.`);
