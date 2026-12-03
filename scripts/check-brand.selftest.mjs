#!/usr/bin/env node
/**
 * Negative controls for scripts/check-brand.mjs and scripts/sync-brand.mjs.
 * Node standard library and git only; every mutation happens in a disposable
 * copy under the system temp directory, never in this repository.
 *
 *   node scripts/check-brand.selftest.mjs [--brand <path-to-brand-repo>]
 *
 * With --brand, sync-brand is also exercised against a disposable clone of the
 * brand repository (the original is only read).
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BRAND_REVISION } from './brand-allowlist.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');
const node = process.execPath;
const results = [];
const sha256 = (b) => createHash('sha256').update(b).digest('hex');

function freshCopy() {
  const dir = mkdtempSync(join(tmpdir(), 'check-brand-selftest-'));
  for (const p of ['src', 'public', 'index.html', 'security', 'tailwind.config.js']) cpSync(join(site, p), join(dir, p), { recursive: true });
  return dir;
}
const check = (root) => spawnSync(node, [join(here, 'check-brand.mjs'), '--root', root], { encoding: 'utf8' });
const prov = (root) => JSON.parse(readFileSync(join(root, 'src/brand/v1/PROVENANCE.json'), 'utf8'));
const writeProv = (root, p) => writeFileSync(join(root, 'src/brand/v1/PROVENANCE.json'), JSON.stringify(p, null, 2));

function control(name, expect, mutate) {
  const root = freshCopy();
  try {
    mutate(root);
    const r = check(root);
    const got = r.status === 0 ? 'PASS' : 'FAIL';
    const reason = (r.stderr.split('\n').find((l) => l.startsWith('check-brand:')) || r.stdout.trim()).slice(0, 160);
    results.push({ name, expect, got, ok: got === expect, reason });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

// Positive control.
control('unmodified copy', 'PASS', () => {});
// Required negative controls (brand provenance review).
control('modify a vendored asset', 'FAIL', (r) => writeFileSync(join(r, 'src/brand/v1/styles/tokens.css'), readFileSync(join(r, 'src/brand/v1/styles/tokens.css'), 'utf8') + '\n/* x */\n'));
control('modify an asset AND its manifest hashes together', 'FAIL', (r) => {
  const f = join(r, 'public/favicon.svg');
  writeFileSync(f, readFileSync(f, 'utf8').replace('<svg', '<svg data-x="1"'));
  const h = sha256(readFileSync(f));
  const p = prov(r);
  for (const e of p.files) if (e.destination_path === 'public/favicon.svg') { e.sha256_source = h; e.sha256_destination = h; }
  writeProv(r, p);
});
control('remove a required asset (file)', 'FAIL', (r) => unlinkSync(join(r, 'public/favicon-32.png')));
control('remove a required asset (file and manifest entry)', 'FAIL', (r) => {
  unlinkSync(join(r, 'public/favicon-32.png'));
  const p = prov(r);
  p.files = p.files.filter((e) => e.destination_path !== 'public/favicon-32.png');
  writeProv(r, p);
});
control('introduce an unapproved asset under src/brand', 'FAIL', (r) => writeFileSync(join(r, 'src/brand/v1/logo/extra.svg'), '<svg/>'));
control('introduce an unapproved brand-named asset in public', 'FAIL', (r) => writeFileSync(join(r, 'public/omnituum-extra.png'), 'x'));
control('change the canonical revision', 'FAIL', (r) => {
  const p = prov(r);
  p.source_revision = '04f8eb965b6943b9b43831b0cc1d145eae48fd30';
  writeProv(r, p);
});
control('introduce an unapproved destination (listed in manifest)', 'FAIL', (r) => {
  writeFileSync(join(r, 'src/brand/v1/logo/extra.svg'), '<svg/>');
  const h = sha256(readFileSync(join(r, 'src/brand/v1/logo/extra.svg')));
  const p = prov(r);
  p.files.push({ source_path: 'brand/logo/v1/omnituum-mark-master.svg', destination_path: 'src/brand/v1/logo/extra.svg', sha256_source: h, sha256_destination: h, derivation: 'none' });
  writeProv(r, p);
});
control('duplicate a manifest destination', 'FAIL', (r) => {
  const p = prov(r);
  p.files.push({ ...p.files[0] });
  writeProv(r, p);
});
control('introduce an unsupported derivation', 'FAIL', (r) => {
  const p = prov(r);
  p.files[0].derivation = 'woff2-compress';
  writeProv(r, p);
});
control('path traversal in a manifest destination', 'FAIL', (r) => {
  const p = prov(r);
  p.files[0].destination_path = 'src/brand/v1/../../index.html';
  writeProv(r, p);
});

control('introduce an unlisted font under public/fonts', 'FAIL', (r) => writeFileSync(join(r, 'public/fonts/inter/Inter-700.woff2'), 'x'));
control('modify a vendored font', 'FAIL', (r) => { const f = join(r, 'public/fonts/inter/Inter-400.woff2'); writeFileSync(f, Buffer.concat([readFileSync(f), Buffer.from([0])])); });
control('remove a font licence', 'FAIL', (r) => unlinkSync(join(r, 'public/fonts/inter/OFL.txt')));
control('security page not on the light theme', 'FAIL', (r) => {
  const f = join(r, 'security/index.html');
  writeFileSync(f, readFileSync(f, 'utf8').replace('data-theme="light"', 'data-theme="dark"'));
});
control('security page missing', 'FAIL', (r) => unlinkSync(join(r, 'security/index.html')));
control('home page not on the dark theme', 'FAIL', (r) => {
  const f = join(r, 'index.html');
  writeFileSync(f, readFileSync(f, 'utf8').replace('data-theme="dark"', 'data-theme="light"'));
});
control('raw colour in the security page', 'FAIL', (r) => {
  const f = join(r, 'security/index.html');
  writeFileSync(f, readFileSync(f, 'utf8').replace('</head>', '<style>body{color:#123456}</style></head>'));
});

// sync-brand controls (optional; need the brand repository, read only).
const bi = process.argv.indexOf('--brand');
if (bi > 0) {
  const brand = process.argv[bi + 1];
  const sync = (args, root) => spawnSync(node, [join(here, 'sync-brand.mjs'), '--root', root, ...args], { encoding: 'utf8' });
  const snapshot = (root) => sha256(Buffer.concat(['src/brand/v1/PROVENANCE.json', 'src/brand/v1/styles/tokens.css', 'public/favicon.ico'].map((p) => readFileSync(join(root, p)))));
  const syncControl = (name, expect, args, prep) => {
    const root = freshCopy();
    try {
      const before = snapshot(root);
      const b = prep ? prep() : brand;
      const r = sync([...args.map((a) => (a === '$BRAND' ? b : a))], root);
      const got = r.status === 0 ? 'PASS' : 'FAIL';
      const untouched = snapshot(root) === before;
      const after = got === 'PASS' ? check(root).status === 0 : untouched;
      const reason = (r.stderr.trim().split('\n').pop() || r.stdout.trim().split('\n').pop() || '').slice(0, 160);
      results.push({ name, expect, got, ok: got === expect && after, reason: `${reason}${got === 'FAIL' ? ` | vendored files untouched: ${untouched}` : ' | check-brand after sync: ' + after}` });
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  };
  syncControl('sync at the pinned revision (positive)', 'PASS', ['--brand', '$BRAND']);
  syncControl('sync with a branch name', 'FAIL', ['--brand', '$BRAND', '--rev', 'main']);
  syncControl('sync with a different commit', 'FAIL', ['--brand', '$BRAND', '--rev', '04f8eb965b6943b9b43831b0cc1d145eae48fd30']);
  syncControl('sync with a short sha of the pin', 'FAIL', ['--brand', '$BRAND', '--rev', BRAND_REVISION.slice(0, 7)]);
  // Content substitution at the pinned revision: a disposable clone in which
  // `git replace` swaps the tokens.css blob. Nothing may be replaced.
  let clone;
  syncControl('sync where one blob is substituted at the pin', 'FAIL', ['--brand', '$BRAND'], () => {
    clone = mkdtempSync(join(tmpdir(), 'brand-clone-'));
    execFileSync('git', ['clone', '-q', '--no-local', '--no-checkout', brand, clone]);
    const orig = execFileSync('git', ['-C', clone, 'rev-parse', `${BRAND_REVISION}:design-system/styles/tokens.css`]).toString().trim();
    const fake = execFileSync('git', ['-C', clone, 'hash-object', '-w', '--stdin'], { input: '/* substituted */\n' }).toString().trim();
    execFileSync('git', ['-C', clone, 'replace', orig, fake]);
    return clone;
  });
  if (clone && existsSync(clone)) rmSync(clone, { recursive: true, force: true });
}

let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? 'ok  ' : 'BAD '} expect ${r.expect.padEnd(4)} got ${r.got.padEnd(4)}  ${r.name}  — ${r.reason}`);
}
console.log(`check-brand selftest: ${results.length - failed}/${results.length} controls behaved as expected`);
process.exit(failed ? 1 : 0);
