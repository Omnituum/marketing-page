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
 * Run: node scripts/check-claims.mjs [--root <site-root>]   (wired into `pnpm build`)
 * Self-test: node scripts/check-claims.selftest.mjs
 *
 * What a lint cannot establish: whether a sentence is TRUE. It matches known
 * bad phrasings, and a negation anywhere in the surrounding window forgives a
 * match only when it sits in the same sentence as the match, so an unrelated
 * "not" in a neighbouring sentence cannot hide a claim. Text inside images,
 * paraphrases and new kinds of claims are not caught. Evidence-based human
 * review of every public sentence stays mandatory.
 *
 * Prefer adding a NEGATION over an exemption, and never weaken a rule to make a
 * line pass. If the copy cannot be made true, the copy goes.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const rootArg = process.argv.indexOf('--root');
const ROOT = rootArg > 0 ? join(process.argv[rootArg + 1], '/') : new URL('..', import.meta.url).pathname;
// Everything that ships or is shown publicly: both pages, their source, public
// files, and the repository documents a visitor to the public repo reads.
const SCAN = ['src', 'index.html', 'security', 'public', 'README.md', 'SECURITY.md', 'package.json'];
const CONTEXT = 140; // characters of context shown in a report

/**
 * The statement around a match. It ends at sentence punctuation followed by
 * a space, a quote, a bracket or a tag, and at block-level closing tags, so a
 * period inside HTML or a string literal also counts. The span is capped at
 * 300 characters on each side.
 */
const STOP = /[.!?](?=[\s"'`<)\]]|$)|<\/(?:p|li|h[1-6]|td|th|dd|dt|div|section|caption|title)>|<br\s*\/?>/g;
function sentenceAround(flat, start, end) {
  const lo = Math.max(0, start - 300);
  const before = flat.slice(lo, start);
  const stops = [...before.matchAll(STOP)];
  const last = stops[stops.length - 1];
  const from = last ? lo + last.index + last[0].length : lo;
  const tail = flat.slice(end, end + 300);
  STOP.lastIndex = 0;
  const next = STOP.exec(tail);
  const to = next ? end + next.index + next[0].length : end + tail.length;
  return flat.slice(from, to);
}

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

  // ── Independent assurance and compliance ──────────────────────────────
  [/\b(independently (reviewed|validated|audited|verified|assessed)|third[- ]party (audit|review|assessment)|externally (reviewed|validated)|penetration[- ]tested|pen[- ]tested)\b/i,
    'no outside party has reviewed or validated Omnituum software', [/\bnot\b|\bno\b|\bpre-audit\b/i]],
  [/\b(certified|certification)\b/i, 'nothing is certified', [/\bnot\b|\bno\b/i]],
  [/\b(HIPAA|FedRAMP|PCI[- ]DSS|SOC ?2|ISO ?27001|GDPR|CMMC)\b/,
    'compliance-regime names invite an inference of compliance support', []],

  // ── Quantum and hybrid guarantees ─────────────────────────────────────
  [/\b(post-quantum secure|quantum[- ]secure|secure against (quantum|future)|protect(s|ed)? against quantum|future[- ]proof(ed)?)\b/i,
    'no warranty of resistance to future or quantum attack', [/\bnot\b|\bnever\b|\bno\b/i]],
  [/\b(if either (algorithm|key|secret)|either (algorithm|key|secret) (is broken|remains secure|stays secure)|always hybrid|all (omnituum |your )?data (is|stays|remains) (protected|secure))\b/i,
    'hybrid properties are format-specific; never generalize them', []],

  // ── Custody and production readiness ──────────────────────────────────
  [/\b(zero[- ]custody|non[- ]custodial|keys never leave|we never (see|hold|access|store) your keys)\b/i,
    'no custody guarantee is supported', []],
  [/\b(production[- ](ready|grade)|enterprise[- ]grade|battle[- ]tested|not experimental|proven in production)\b/i,
    'pre-audit software; no production-readiness claim', []],

  // ── Capabilities and commercial offers that are not approved ──────────
  [/\b(crypto[- ]?agility platform|cryptographically agile|automated (discovery|inventory|migration)|(discover|assess|migrate|monitor)\s*[·,/→>|-]+\s*(discover|assess|migrate|monitor)|we (will )?migrate)\b/i,
    'migration-platform capabilities are not available', []],
  [/\b(pilot (program|access|partner\w*)|free (trial|scan|assessment|consultation)|pricing|readiness assessment|book a (call|demo|meeting)|schedule a (call|demo|meeting)|request (access|a demo)|service[- ]level|SLA|guarantee[ds]?)\b|\$\s?\d|\bwithin \d+\s*(business )?(hours|days)\b|\b\d+[- ](hour|day) (acknowledg|response|fix)/i,
    'no commercial offer, price, pilot or service commitment is approved', []],

  // ── Privacy and email handling ────────────────────────────────────────
  [/\b(end[- ]to[- ]end|encrypted (email|e-mail|submission|inquir\w*)|securely (submitted|transmitted)|(we|omnituum) (will )?(never|do not|don't) (store|share|sell|retain|read)|delet(e|ed|es) (after|within)|retain(ed)? for \d|sets no cookies|no cookies|cookie[- ]free|zero[- ]knowledge)\b/i,
    'state only verified application behaviour; email handling is not defined', []],

  // ── Withheld or removed content ───────────────────────────────────────
  [/\bLoggie\b/, 'the Loggie integration statement is withheld pending its operator decision', []],
  [/from\s+['"]@omnituum\/|require\(\s*['"]@omnituum\/|\b(generateHybridIdentity|hybridEncrypt|hybridDecrypt\w*|getPublicKeys)\s*\(/,
    'executable examples are shown only once verified against the published package', []],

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
    else if (/\.(tsx?|html|md|txt|xml)$/.test(name)) out.push(p);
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
  // Code comments are not public copy; in prose, data and markdown files a
  // "//" is part of a URL, so only HTML comments are removed there.
  const raw = readFileSync(file, 'utf8');
  const stripped = /\.(tsx?|html)$/.test(file)
    ? stripComments(raw)
    : raw.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));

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
      const sentence = sentenceAround(flat, m.index, m.index + m[0].length);
      if (negations.some((n) => n.test(sentence))) continue;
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
