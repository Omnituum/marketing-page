#!/usr/bin/env node
/**
 * Pre-publication check. Run before any push of this PUBLIC repository.
 *
 *   node scripts/check-publication.mjs [--base origin/main] [--worktree]
 *
 * --worktree also scans the files a commit of the working tree would add
 * (tracked and untracked, minus .gitignore), read from disk.
 *
 * Fails if internal material would be published:
 *   - a path under .agent/ or .claude/session/, or any .env* other than
 *     .env.example;
 *   - text matching internal programme or finding identifiers.
 *
 * Two scopes are checked:
 *   1. everything tracked now (git ls-files, contents of the index);
 *   2. EVERY commit in the outgoing range (git rev-list <base>..HEAD): each
 *      commit's file list and each commit's added lines. Checking only the net
 *      diff of the range would miss a file added and deleted again inside it.
 *
 * Fail-closed rules: an unresolvable base, or any merge commit in the range
 * (merge history is not inspected reliably), stops the check. Renames are
 * listed as a deletion plus an addition (--no-renames), so a sensitive path
 * renamed to a permitted one is still seen where it was introduced. An empty
 * outgoing range is reported explicitly.
 *
 * This is a defence-in-depth publication control, not a secret scanner and
 * not a substitute for release review. Binary files are checked by path only.
 *
 * This file, scripts/check-claims.mjs and scripts/check-publication.selftest.mjs
 * contain the patterns themselves and are exempt from the text scan only.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const base = (() => {
  const i = process.argv.indexOf('--base');
  return i > 0 ? process.argv[i + 1] : 'origin/main';
})();

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const problems = [];

const badPath = (p) =>
  /(^|\/)\.agent(\/|$)/.test(p) ||
  /(^|\/)\.claude\/session(\/|$)/.test(p) ||
  (/(^|\/)\.env(\.|$)/.test(p) && !/(^|\/)\.env\.example$/.test(p)) ||
  // Review-loop wiring created by the consult tool; internal, and committing it
  // needs an explicit operator decision.
  p === 'CLAUDE.md';

const TEXT_RULES = [
  [/\bOMNI-[0-9A-Z]+-/, 'internal programme identifier'],
  [/\bG-0?\d{1,2}[a-c]?\b/, 'finding identifier'],
  [/\bH-14\b/, 'finding identifier'],
  [/\bCONT:/, 'containment reference'],
  [/\bHFV:/, 'verification reference'],
  [/\b(?:REF|ED|BR04[A-Z])-\d{2}\b/, 'internal decision or referral identifier'],
];
const EXEMPT_TEXT = new Set(['scripts/check-publication.mjs', 'scripts/check-claims.mjs', 'scripts/check-publication.selftest.mjs']);

function scanText(where, path, text) {
  if (EXEMPT_TEXT.has(path)) return;
  text.split('\n').forEach((line, i) => {
    for (const [re, what] of TEXT_RULES) {
      const m = line.match(re);
      if (m) problems.push(`${where} ${path}:${i + 1}: ${what}: ${m[0]}`);
    }
  });
}

// 1. Tracked now.
for (const p of git('ls-files', '-z').split('\0').filter(Boolean)) {
  if (badPath(p)) problems.push(`tracked: forbidden path ${p}`);
  let blob;
  try {
    blob = git('show', `:${p}`);
  } catch {
    continue;
  }
  if (!blob.includes('\0')) scanText('tracked:', p, blob);
}

// 1b. The working tree, if asked: what `git add -A` would stage.
if (process.argv.includes('--worktree')) {
  for (const p of git('ls-files', '-z', '-co', '--exclude-standard').split('\0').filter(Boolean)) {
    if (badPath(p)) problems.push(`worktree: forbidden path ${p}`);
    let buf;
    try {
      buf = readFileSync(p);
    } catch {
      continue; // deleted in the working tree
    }
    if (!buf.includes(0)) scanText('worktree:', p, buf.toString('utf8'));
  }
}

// 2. Every outgoing commit.
let commits = [];
let rangeOk = false;
try {
  git('rev-parse', '--verify', '--quiet', `${base}^{commit}`);
  git('rev-parse', '--verify', '--quiet', 'HEAD^{commit}');
  commits = git('rev-list', `${base}..HEAD`).split('\n').filter(Boolean);
  rangeOk = true;
} catch {
  problems.push(`cannot resolve ${base}..HEAD (fail closed); fetch first or pass --base <commit>`);
}
if (rangeOk) {
  const merges = git('rev-list', '--merges', `${base}..HEAD`).split('\n').filter(Boolean);
  if (merges.length) {
    problems.push(`merge commit(s) in the outgoing range (fail closed; merge history is not inspected): ${merges.map((m) => m.slice(0, 12)).join(', ')}`);
    commits = [];
  }
  if (commits.length === 0 && !merges.length) console.log(`check-publication: outgoing range ${base}..HEAD is empty (0 commits).`);
}
for (const c of commits) {
  const short = c.slice(0, 12);
  for (const p of git('diff-tree', '--no-commit-id', '-r', '--root', '--no-renames', '--name-only', '-z', c).split('\0').filter(Boolean)) {
    if (badPath(p)) problems.push(`commit ${short}: forbidden path ${p}`);
  }
  const patch = git('show', '--format=', '--no-color', '--no-renames', '--unified=0', c);
  let file = '';
  for (const line of patch.split('\n')) {
    if (line.startsWith('+++ b/')) file = line.slice(6);
    else if (line.startsWith('+') && !line.startsWith('+++')) scanText(`commit ${short}:`, file, line.slice(1));
  }
  scanText(`commit ${short} message:`, '(message)', git('log', '-1', '--format=%B', c));
}

if (problems.length) {
  for (const m of problems) console.error(`check-publication: ${m}`);
  console.error(`check-publication: ${problems.length} problem${problems.length === 1 ? '' : 's'}. Do not push.`);
  process.exit(1);
}
console.log(`check-publication: tracked files and ${commits.length} outgoing commit${commits.length === 1 ? '' : 's'} clean.`);
