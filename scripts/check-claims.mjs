#!/usr/bin/env node
/**
 * check-claims — the copy lint for omnituum.com.
 *
 * This file is a mechanical transcription of `CLAIM_GUARDRAILS.md`, which
 * opens: "Read this before writing any customer-facing sentence. Every other
 * document here is strategy and can be revised by argument. This one is a
 * compliance boundary."
 *
 * The distinction the guardrails exist to protect: FIPS 203 and 204 standardize
 * ALGORITHMS. FIPS validation certifies an IMPLEMENTATION, through the CMVP.
 * Implementing a standardized algorithm confers no validation status whatsoever,
 * and a buyer in healthcare, finance or federal contracting knows the
 * difference. The claim is the kind of thing that ends a procurement
 * conversation permanently — which is why it is worth a build gate.
 *
 * Run: node scripts/check-claims.mjs   (wired into `pnpm build`)
 *
 * Prefer adding a NEGATION over an exemption, and never weaken a rule to make a
 * line pass. If the copy cannot be made true, the copy goes.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SCAN = ['src', 'index.html', 'security'];
const CONTEXT = 140;

/** [pattern, why, negations] — a match is forgiven if a negation is nearby. */
const BANNED = [
  // ── §1 FIPS validation ────────────────────────────────────────────────
  [/\bFIPS[- ]?(certified|validated|compliant)\b/i,
    'Omnituum is not FIPS-validated. Write "implements the ML-KEM scheme standardized in FIPS 203".',
    [/\bnot\b|\bnever\b|\bno\b|\bisn't\b/i]],
  [/\bNIST[- ]?(approved|certified)\b/i,
    'NIST standardizes algorithms; it approves nothing here. Write "NIST-standardized".', []],
  [/\bCMVP[- ]?(validated|certified)\b/i, 'no CMVP validation exists', [/\bnot\b|\bno\b/i]],

  // ── §2 Warranty and liability ─────────────────────────────────────────
  [/\bquantum[- ]?(safe|proof)\b/i,
    'do not warrant "quantum-safe" or "quantum-proof" — write "post-quantum" or "quantum-resistant"',
    [/\bnot\b|\bnever\b|\bno\b/i]],
  [/\bunbreakable\b|\bunhackable\b|\bmilitary[- ]grade\b/i, 'unwarrantable security claim', []],

  // ── §3 Standards and regulatory claims ────────────────────────────────
  // Every regulatory date in the workspace is from secondary reporting and
  // unverified against NIST CMVP, the NSA CNSA 2.0 FAQ and eIDAS 2.0 (GTM-08).
  // None may reach a stranger until Sprint 3 verifies it against a primary source.
  [/\byou must (be )?migrat/i, 'do not tell a buyer a regulation requires them to migrate', []],
  [/\b(mandate[sd]?|required) by (20\d\d|the )/i, 'regulatory requirement claim needs a primary source', []],
  [/\bby (2030|2031|2027|2026)\b/i,
    'forward-looking regulatory date — must be attributed to a primary source (GTM-08)',
    [/\bdirects\b|\bexecutive order\b|\baccording to\b/i]],

  // ── §4 Capability claims: do not sell what does not exist ─────────────
  [/\bfree scan\b|\bscanner\b/i,
    'the migration scanner is unbuilt; offering a scan means the founder does it by hand',
    [/\bunbuilt\b|\bnot\b|\bhand\b/i]],
  [/\b(scan|scanner|inventory)\b[^.]{0,40}\bearly access\b/i,
    'the scanner is not a product, a beta, or available for early access until sprint 2 closes', []],
  // Performance numbers may only be quoted once measured (sprint 3).
  [/\b\d+(\.\d+)?\s*(x faster|% faster|ms overhead)\b/i, 'performance number must be measured, not estimated', []],
  [/\btypically\b\s+\d/i, 'no estimated performance figures', []],

  // ── Source availability. Six repositories are public: pqc-shared,
  //    marketing-page, pqc-demo, secure-intake-client, secure-intake-cloudflare
  //    and envelope-registry. pqc-web, pqc-db, pqc-ble, noise-kyber and
  //    pqc-vault are not. A blanket "open source" is false for most of the
  //    stack, and a reader who goes to check finds nothing.
  [/\bfully auditable\b/i, 'most packages are not public; scope the claim', []],
  [/\bopen source,? auditable\b/i, 'scope which packages are actually public', []],
  [/\ball (our |the )?(packages|code|repos)\b.{0,30}\bopen\b/i, 'not all packages are public', []],

  // ── Audit status ──────────────────────────────────────────────────────
  [/\b(externally |independently )?audited\b/i,
    'the library is pre-audit; no outside firm has reviewed it',
    [/\bpre-audit\b|\bnot\b|\bno\b|\bnever\b/i]],

  // ── Retired brand ─────────────────────────────────────────────────────
  [/(?<![A-Za-z-])Omni(?![A-Za-z-])/,
    '"Omni" is the retired short form — the brand is Omnituum', []],
];

function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/\/\/[^\n]*/g, (m) => ' '.repeat(m.length))
    .replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|html)$/.test(name)) out.push(p);
  }
  return out;
}

const files = [];
for (const target of SCAN) {
  const p = join(ROOT, target);
  try {
    if (statSync(p).isDirectory()) walk(p, files);
    else files.push(p);
  } catch {
    /* absent */
  }
}

let failures = 0;

for (const file of files) {
  const stripped = stripComments(readFileSync(file, 'utf8'));

  const lineStarts = [];
  let flat = '';
  stripped.split('\n').forEach((line, idx) => {
    lineStarts.push({ at: flat.length, line: idx + 1 });
    flat += line.replace(/\s+/g, ' ') + ' ';
  });
  const lineAt = (offset) => {
    let lo = 0;
    for (const e of lineStarts) {
      if (e.at <= offset) lo = e.line;
      else break;
    }
    return lo;
  };

  for (const [re, why, negations] of BANNED) {
    const global = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
    for (const m of flat.matchAll(global)) {
      const ctx = flat.slice(Math.max(0, m.index - CONTEXT), m.index + m[0].length + CONTEXT);
      if (negations.some((n) => n.test(ctx))) continue;
      failures++;
      console.error(
        `${relative(ROOT, file)}:${lineAt(m.index)}\n    …${ctx.trim().slice(0, 120)}…\n    ↳ ${why}\n`,
      );
    }
  }
}

/* The not-FIPS-validated disclaimer is blocking on every customer-facing
   asset (CLAIM_GUARDRAILS.md §1 and the pre-flight checklist). Its absence is
   as much a defect as a wrong claim. */
const allCopy = files.map((f) => readFileSync(f, 'utf8')).join('\n');
if (!/not\s+FIPS-validated/i.test(allCopy)) {
  failures++;
  console.error('MISSING DISCLAIMER\n    ↳ no "Not FIPS-validated" statement anywhere on the site\n');
}

if (failures) {
  console.error(
    `check-claims: ${failures} problem${failures === 1 ? '' : 's'}. CLAIM_GUARDRAILS.md is a compliance boundary, not a style guide.`,
  );
  process.exit(1);
}
console.log(`check-claims: ${files.length} files clean; not-FIPS-validated disclaimer present.`);
