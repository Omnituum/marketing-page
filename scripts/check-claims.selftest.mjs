#!/usr/bin/env node
/**
 * Positive and negative controls for scripts/check-claims.mjs. Every mutation
 * happens in a disposable copy under the system temp directory, never in this
 * repository. Node standard library only.
 *
 *   node scripts/check-claims.selftest.mjs
 */
import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');
const COPY = ['src', 'index.html', 'security', 'public', 'README.md', 'SECURITY.md', 'package.json'];
const results = [];

function freshCopy() {
  const dir = mkdtempSync(join(tmpdir(), 'check-claims-selftest-'));
  for (const p of COPY) if (existsSync(join(site, p))) cpSync(join(site, p), join(dir, p), { recursive: true });
  return dir;
}
const lint = (root) => spawnSync(process.execPath, [join(here, 'check-claims.mjs'), '--root', root], { encoding: 'utf8' });

/** Put a sentence where public copy lives: a string in a component, or a line in a document. */
const inComponent = (text) => (r) =>
  writeFileSync(join(r, 'src/components/SelftestCopy.tsx'), `export const copy = ${JSON.stringify(text)};\n`);
const inFile = (rel, text) => (r) => appendFileSync(join(r, rel), `\n${text}\n`);

function control(name, expect, mutate) {
  const root = freshCopy();
  try {
    mutate(root);
    const r = lint(root);
    const got = r.status === 0 ? 'PASS' : 'FAIL';
    const why = (r.stderr.split('\n').find((l) => l.includes('↳')) || r.stdout.trim()).trim().slice(0, 120);
    results.push({ name, expect, got, ok: got === expect, why });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

// Positive control: the accepted copy passes.
control('unmodified copy', 'PASS', () => {});

// Negative controls, one per category (component, page HTML, documents).
const N = [
  ['FIPS validation', inComponent('Our library is FIPS-validated.')],
  ['FIPS certification', inComponent('A FIPS certified implementation.')],
  ['independent audit', inComponent('The library has been independently audited.')],
  ['third-party review', inFile('README.md', 'A third-party audit covered the library.')],
  ['certification', inComponent('Omnituum is certified for regulated workloads.')],
  ['compliance regime', inComponent('Supports HIPAA workloads.')],
  ['quantum-safe guarantee', inComponent('Quantum-safe encryption for every file.')],
  ['post-quantum secure', inFile('security/index.html', '<p>Post-quantum secure device pairing.</p>')],
  ['future-proof', inComponent('Future-proof your security today.')],
  ['universal hybrid guarantee', inComponent('If either algorithm is broken, your data stays protected.')],
  ['always hybrid', inComponent('Submissions are always hybrid encrypted.')],
  ['custody claim', inComponent('Zero custody: keys never leave your device.')],
  ['production readiness', inComponent('A production-ready PQC SDK.')],
  ['enterprise grade', inFile('README.md', 'Enterprise-grade cryptography.')],
  ['battle-tested', inComponent('Battle-tested primitives.')],
  ['migration platform lifecycle', inComponent('Discover · Assess · Migrate · Monitor')],
  ['crypto-agility platform', inComponent('A crypto-agility platform for your estate.')],
  ['automated discovery', inComponent('Automated discovery of every key.')],
  ['commercial offer: pilot', inComponent('Join our pilot program.')],
  ['commercial offer: assessment', inComponent('Book a call about a readiness assessment.')],
  ['commercial offer: price', inComponent('Starting at $4,900.')],
  ['service commitment: response time', inFile('SECURITY.md', 'We respond within 2 business days.')],
  ['service commitment: SLA', inComponent('Backed by an SLA.')],
  ['service commitment: 72-hour acknowledgement', inFile('SECURITY.md', 'Expect a 72-hour acknowledgement.')],
  ['privacy: end-to-end', inComponent('Your message is encrypted end-to-end.')],
  ['privacy: encrypted email', inComponent('Send us encrypted email.')],
  ['privacy: retention promise', inComponent('We never store your messages.')],
  ['privacy: cookies', inFile('index.html', '<p>This site sets no cookies.</p>')],
  ['privacy: zero-knowledge', inComponent('A zero-knowledge intake.')],
  ['Loggie integration reintroduced', inComponent('Used in the Loggie app.')],
  ['executable example: import', inComponent("import { hybridEncrypt } from '@omnituum/pqc-shared';")],
  ['executable example: call', inComponent('const envelope = await hybridEncrypt(message, keys);')],
  ['retired short name', inComponent('Omni keeps your data safe.')],
  ['NIST approved', inComponent('NIST-approved algorithms.')],
  ['regulatory deadline', inComponent('You must migrate by 2030.')],
  ['public text file', inFile('public/robots.txt', '# Production-ready since day one')],
];
for (const [name, m] of N) control(name, 'FAIL', m);
control('missing not-FIPS-validated disclaimer', 'FAIL', (r) => {
  const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
  for (const f of walk(r)) {
    if (!/\.(tsx?|html|md|txt|xml|json)$/.test(f)) continue;
    writeFileSync(f, readFileSync(f, 'utf8').replace(/not\s+FIPS-validated/gi, 'pending review'));
  }
});

// Masking controls: a negation in a neighbouring sentence must not forgive a claim.
const M = [
  ['masked FIPS validation', inComponent('This is not the only option. Our library is FIPS-validated.')],
  ['masked audit claim', inComponent('No setup is needed. The library has been independently audited.')],
  ['masked certification', inComponent('We do not track you. Omnituum is certified for regulated workloads.')],
  ['masked quantum guarantee', inComponent('There is no lock-in. Post-quantum secure messaging for every team.')],
  ['masked across a page boundary sentence', inFile('security/index.html', '<p>Not every team needs this.</p><p>A FIPS certified implementation.</p>')],
];
for (const [name, m] of M) control(name, 'FAIL', m);

// Allowed contexts: negated or limitation statements must still pass.
const P = [
  ['negated FIPS validation', inComponent('Omnituum is not FIPS-validated.')],
  ['negated audit', inComponent('No outside firm has audited it; the library is pre-audit.')],
  ['negated certification', inComponent('Not an auditor or a certification body.')],
  ['negated independent validation', inComponent('Implementing a standard does not establish that an implementation has been independently validated.')],
  ['negated quantum guarantee', inComponent('This is not a post-quantum secure channel.')],
  ['custody negation', inComponent('Not a key-custody service.')],
  ['production readiness as a limitation', inComponent('Publication on npm is not a statement of security review, production readiness or support.')],
];
for (const [name, m] of P) control(name, 'PASS', m);

let bad = 0;
for (const r of results) {
  if (!r.ok) bad++;
  console.log(`${r.ok ? 'ok  ' : 'BAD '} expect ${r.expect} got ${r.got}  ${r.name}  — ${r.why}`);
}
console.log(`check-claims selftest: ${results.length - bad}/${results.length} controls behaved as expected`);
process.exit(bad ? 1 : 0);
