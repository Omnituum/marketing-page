#!/usr/bin/env node
/**
 * Negative controls for scripts/check-publication.mjs, run against disposable
 * synthetic git repositories under the system temp directory. Nothing is
 * committed in this repository. Node standard library and git only.
 *
 *   node scripts/check-publication.selftest.mjs
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const checker = join(dirname(fileURLToPath(import.meta.url)), 'check-publication.mjs');
// Synthetic identity and an isolated git configuration.
const env = {
  ...process.env,
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_AUTHOR_NAME: 'selftest', GIT_AUTHOR_EMAIL: 'selftest@example.test',
  GIT_COMMITTER_NAME: 'selftest', GIT_COMMITTER_EMAIL: 'selftest@example.test',
};
// Identifiers are assembled at run time so this file does not itself match.
const ID = { prog: ['OMNI', 'WEB', 'REF', '01'].join('-'), finding: ['G', '03'].join('-'), h: ['H', '14'].join('-') };

function repo() {
  const dir = mkdtempSync(join(tmpdir(), 'pubcheck-selftest-'));
  const g = (...a) => execFileSync('git', ['-C', dir, ...a], { env, encoding: 'utf8' });
  g('init', '-q', '-b', 'main');
  const w = (p, s) => {
    mkdirSync(dirname(join(dir, p)), { recursive: true });
    writeFileSync(join(dir, p), s);
  };
  const commit = (msg) => g('commit', '-q', '--allow-empty', '-m', msg);
  w('README.md', 'public readme\n');
  w('src/app.ts', 'export const x = 1;\n');
  g('add', '-A');
  commit('base');
  g('update-ref', 'refs/remotes/origin/main', 'HEAD');
  return { dir, g, w, commit };
}

const results = [];
function scenario(name, expect, build, args = []) {
  const r = repo();
  try {
    build(r);
    const out = spawnSync(process.execPath, [checker, ...args], { cwd: r.dir, env, encoding: 'utf8' });
    const got = out.status === 0 ? 'ALLOW' : 'BLOCK';
    const lines = (out.stderr + out.stdout).trim().split('\n');
    results.push({ name, expect, got, ok: got === expect, why: lines[0].slice(0, 150), all: lines });
  } finally {
    rmSync(r.dir, { recursive: true, force: true });
  }
}

scenario('clean outgoing commit (positive)', 'ALLOW', ({ w, g, commit }) => { w('src/app.ts', 'export const x = 2;\n'); g('add', '-A'); commit('update app'); });
scenario('sensitive file added, then deleted in a later commit', 'BLOCK', ({ w, g, commit }) => {
  w('.agent/reviews/r.md', 'review\n'); g('add', '-f', '-A'); commit('add notes');
  g('rm', '-q', '-r', '.agent'); commit('remove notes');
});
scenario('sensitive file renamed to a permitted path', 'BLOCK', ({ w, g, commit, dir }) => {
  w('.agent/x.md', 'plain text\n'); g('add', '-f', '-A'); commit('add');
  mkdirSync(join(dir, 'docs')); g('mv', '.agent/x.md', 'docs/x.md'); commit('move');
});
scenario('internal identifier in a commit message', 'BLOCK', ({ w, g, commit }) => { w('src/b.ts', 'export {};\n'); g('add', '-A'); commit(`fix per ${ID.prog}`); });
scenario('internal identifier in a newly added file', 'BLOCK', ({ w, g, commit }) => { w('src/new.ts', `// see ${ID.finding}\n`); g('add', '-A'); commit('add file'); });
scenario('internal identifier added to a modified file', 'BLOCK', ({ w, g, commit }) => { w('src/app.ts', `export const x = 1; // ${ID.h}\n`); g('add', '-A'); commit('edit'); });
scenario('internal identifier added then removed inside the range', 'BLOCK', ({ w, g, commit }) => {
  w('src/app.ts', `export const x = 1; // ${ID.prog}\n`); g('add', '-A'); commit('edit');
  w('src/app.ts', 'export const x = 1;\n'); g('add', '-A'); commit('revert edit');
});
scenario('sensitive untracked file staged (not committed)', 'BLOCK', ({ w, g }) => { w('.agent/y.md', 'x\n'); g('add', '-f', '.agent/y.md'); });
scenario('root-level CLAUDE.md committed', 'BLOCK', ({ w, g, commit }) => { w('CLAUDE.md', 'tooling\n'); g('add', '-A'); commit('add tooling'); });
scenario('.env.local committed', 'BLOCK', ({ w, g, commit }) => { w('.env.local', 'A=1\n'); g('add', '-f', '-A'); commit('env'); });
scenario('.env.example committed, clean content', 'ALLOW', ({ w, g, commit }) => { w('.env.example', 'VITE_INTAKE_ENDPOINT=\n'); g('add', '-A'); commit('example env'); });
scenario('.env.example committed, internal identifier inside', 'BLOCK', ({ w, g, commit }) => { w('.env.example', `# ${ID.prog}\nA=\n`); g('add', '-A'); commit('example env'); });
scenario('session file under .claude/session committed', 'BLOCK', ({ w, g, commit }) => { w('.claude/session/consultation.md', 'x\n'); g('add', '-f', '-A'); commit('session'); });
scenario('invalid comparison base (fail closed)', 'BLOCK', () => {}, ['--base', 'refs/remotes/origin/does-not-exist']);
scenario('empty outgoing range (reported, allowed)', 'ALLOW', () => {});
scenario('merge commit in the outgoing range (fail closed)', 'BLOCK', ({ w, g, commit }) => {
  g('checkout', '-q', '-b', 'side'); w('src/side.ts', 'export {};\n'); g('add', '-A'); commit('side work');
  g('checkout', '-q', 'main'); w('src/main2.ts', 'export {};\n'); g('add', '-A'); commit('main work');
  g('merge', '-q', '--no-ff', '-m', 'merge side', 'side');
});
scenario('sensitive file hidden behind a merge', 'BLOCK', ({ w, g, commit }) => {
  g('checkout', '-q', '-b', 'side'); w('.agent/z.md', 'x\n'); g('add', '-f', '-A'); commit('side');
  g('rm', '-q', '-r', '--cached', '.agent'); commit('side cleanup');
  g('checkout', '-q', 'main'); g('merge', '-q', '--no-ff', '-m', 'merge side', 'side');
});

let bad = 0;
for (const r of results) {
  if (!r.ok) bad++;
  const empty = r.name.startsWith('empty') ? ` [${r.all.find((l) => l.includes('empty')) || 'no explicit empty-range line'}]` : '';
  console.log(`${r.ok ? 'ok  ' : 'BAD '} expect ${r.expect.padEnd(5)} got ${r.got.padEnd(5)}  ${r.name}  — ${r.why}${empty}`);
}
const emptyReported = results.find((r) => r.name.startsWith('empty'))?.all.some((l) => /range .* is empty/.test(l));
if (!emptyReported) { bad++; console.log('BAD  the empty range was not reported explicitly'); }
console.log(`check-publication selftest: ${results.length - bad}/${results.length} scenarios behaved as expected`);
process.exit(bad ? 1 : 0);
