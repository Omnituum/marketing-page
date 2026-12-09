#!/usr/bin/env node
/**
 * check-contact-function — behavioural check for functions/api/contact.ts.
 *
 * Bundles the Pages Function with the repo's own esbuild (no new packages)
 * and exercises every response path with stubbed env, KV and fetch. No
 * request leaves this process: the Resend API is replaced by a stub, and a
 * test fails if the function ever calls fetch when it must not.
 *
 * Run: node scripts/check-contact-function.mjs
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT_DIR = join(ROOT, 'node_modules', '.tmp');
const OUT = join(OUT_DIR, 'contact-function.check.mjs');

// esbuild is vite's own dependency, so resolve it through vite: under pnpm it
// has no top-level symlink and no .bin shim here.
const requireFromVite = createRequire(
  createRequire(join(ROOT, 'package.json')).resolve('vite/package.json'),
);
const esbuildBin = join(dirname(requireFromVite.resolve('esbuild/package.json')), 'bin', 'esbuild');

mkdirSync(OUT_DIR, { recursive: true });
execFileSync(
  esbuildBin,
  [join(ROOT, 'functions', 'api', 'contact.ts'), '--bundle', '--format=esm', '--platform=neutral', `--outfile=${OUT}`],
  { stdio: 'inherit' },
);

const { onRequestPost, onRequestOptions } = await import(pathToFileURL(OUT).href);

/** In-memory KV stub recording puts. */
function kvStub(initial = {}) {
  const store = new Map(Object.entries(initial));
  const puts = [];
  return {
    store,
    puts,
    async get(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async put(key, value, options) {
      puts.push({ key, value, options });
      store.set(key, value);
    },
  };
}

/** fetch stub: records calls, answers with the given status. */
function fetchStub(status = 200) {
  const calls = [];
  const fn = async (url, init) => {
    calls.push({ url, init });
    return new Response('{}', { status });
  };
  return { calls, fn };
}

const DELIVERY = {
  RESEND_API_KEY: 'stub-key-never-real',
  CONTACT_TO_EMAIL: 'inbox@example.com',
  CONTACT_FROM_EMAIL: 'forms@example.com',
};

function post(body, { headers = {}, env = {} } = {}) {
  const request = new Request('https://site.example/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return onRequestPost({ request, env });
}

let failures = 0;
async function check(name, fn) {
  try {
    await fn();
    console.log(`  ok  ${name}`);
  } catch (err) {
    failures++;
    console.error(`FAIL  ${name}: ${err.message}`);
  }
}
function expect(cond, msg) {
  if (!cond) throw new Error(msg);
}

// Platform note: the per-IP rate limit keys on the cf-connecting-ip header,
// which Cloudflare always sets in production. Outside Cloudflare (no header)
// the function would deliver without a rate limit; this deployment never runs
// outside Cloudflare Pages, and the fail-closed 503 on missing INTAKE_RATE /
// INTAKE_IP_SALT still holds everywhere.

const realFetch = globalThis.fetch;

await check('403 when the origin is not allowed', async () => {
  const res = await post(
    { email: 'a@b.co', note: '' },
    { headers: { origin: 'https://evil.example' }, env: { ALLOWED_ORIGINS: 'https://site.example' } },
  );
  expect(res.status === 403, `status ${res.status}`);
});

await check('413 when Content-Length exceeds the cap', async () => {
  const res = await post({ email: 'a@b.co' }, { headers: { 'content-length': String(64 * 1024) } });
  expect(res.status === 413, `status ${res.status}`);
});

await check('413 when the read body exceeds the cap', async () => {
  const res = await post(JSON.stringify({ email: 'a@b.co', note: 'x'.repeat(40 * 1024) }));
  expect(res.status === 413, `status ${res.status}`);
});

await check('413 from the raw-body cap alone, before JSON.parse (bulk outside note)', async () => {
  // The oversize payload is NOT valid JSON and carries its bulk outside the
  // note field, so only the read-then-check on the raw text can refuse it:
  // an implementation that parsed first (or only capped the note) would
  // answer 400 or 201 here, not 413.
  const res = await post('{"email":"a@b.co","padding":"' + 'x'.repeat(40 * 1024));
  expect(res.status === 413, `status ${res.status}`);
});

await check('400 on invalid JSON', async () => {
  const res = await post('{not json');
  expect(res.status === 400, `status ${res.status}`);
});

await check('400 on a malformed email', async () => {
  const res = await post({ email: 'not-an-email', note: '' });
  expect(res.status === 400, `status ${res.status}`);
});

await check('413 when the note exceeds its cap', async () => {
  const res = await post({ email: 'a@b.co', note: 'x'.repeat(10_001) });
  expect(res.status === 413, `status ${res.status}`);
});

await check('201 on a honeypot hit, with no delivery attempt', async () => {
  const f = fetchStub(200);
  globalThis.fetch = f.fn;
  try {
    const kv = kvStub();
    const res = await post(
      { email: 'a@b.co', note: '', hp: 'bot' },
      { env: { ...DELIVERY, INTAKE_RATE: kv, INTAKE_IP_SALT: 's' } },
    );
    expect(res.status === 201, `status ${res.status}`);
    expect(f.calls.length === 0, 'fetch was called');
    expect(kv.puts.length === 0, 'KV was written');
  } finally {
    globalThis.fetch = realFetch;
  }
});

await check('503 fail-closed when the rate limit is not configured', async () => {
  const f = fetchStub(200);
  globalThis.fetch = f.fn;
  try {
    const res = await post({ email: 'a@b.co', note: 'hi' }, { env: { ...DELIVERY } });
    expect(res.status === 503, `status ${res.status}`);
    expect(f.calls.length === 0, 'fetch was called despite missing rate limit');
  } finally {
    globalThis.fetch = realFetch;
  }
});

await check('429 when the per-IP counter is at the cap', async () => {
  const f = fetchStub(200);
  globalThis.fetch = f.fn;
  try {
    const kv = kvStub();
    const env = { ...DELIVERY, INTAKE_RATE: kv, INTAKE_IP_SALT: 's' };
    // Prime the counter: find the hashed key by submitting once.
    let res = await post({ email: 'a@b.co', note: '' }, { headers: { 'cf-connecting-ip': '1.2.3.4' }, env });
    expect(res.status === 201, `first submit status ${res.status}`);
    const key = kv.puts[0].key;
    expect(/^rl:contact:[0-9a-f]{64}$/.test(key), `unexpected KV key shape ${key}`);
    expect(kv.puts[0].options?.expirationTtl === 600, 'counter is not TTLd to 600 s');
    kv.store.set(key, '5');
    res = await post({ email: 'a@b.co', note: '' }, { headers: { 'cf-connecting-ip': '1.2.3.4' }, env });
    expect(res.status === 429, `status ${res.status}`);
    expect(f.calls.length === 1, 'fetch was called for the rate-limited submit');
  } finally {
    globalThis.fetch = realFetch;
  }
});

await check('503 fail-closed when delivery is not configured', async () => {
  const f = fetchStub(200);
  globalThis.fetch = f.fn;
  try {
    const kv = kvStub();
    const res = await post(
      { email: 'a@b.co', note: '' },
      { env: { INTAKE_RATE: kv, INTAKE_IP_SALT: 's' } },
    );
    expect(res.status === 503, `status ${res.status}`);
    expect(f.calls.length === 0, 'fetch was called without delivery config');
  } finally {
    globalThis.fetch = realFetch;
  }
});

await check('502 when the provider refuses, logging no submission contents', async () => {
  const f = fetchStub(500);
  globalThis.fetch = f.fn;
  const logged = [];
  const realError = console.error;
  console.error = (...a) => logged.push(a.join(' '));
  try {
    const kv = kvStub();
    const res = await post(
      { email: 'person@example.org', note: 'private note' },
      { env: { ...DELIVERY, INTAKE_RATE: kv, INTAKE_IP_SALT: 's' } },
    );
    expect(res.status === 502, `status ${res.status}`);
    const log = logged.join('\n');
    expect(log.includes('status=500'), 'provider status not logged');
    expect(!log.includes('person@example.org') && !log.includes('private note'), 'submission contents were logged');
  } finally {
    globalThis.fetch = realFetch;
    console.error = realError;
  }
});

await check('201 on success, delivering exactly one email via the stub', async () => {
  const f = fetchStub(200);
  globalThis.fetch = f.fn;
  try {
    const kv = kvStub();
    const res = await post(
      { email: 'a@b.co', note: 'hello' },
      { headers: { 'cf-connecting-ip': '1.2.3.4' }, env: { ...DELIVERY, INTAKE_RATE: kv, INTAKE_IP_SALT: 's' } },
    );
    expect(res.status === 201, `status ${res.status}`);
    expect(f.calls.length === 1, `fetch called ${f.calls.length} times`);
    expect(f.calls[0].url === 'https://api.resend.com/emails', `url ${f.calls[0].url}`);
    const sent = JSON.parse(f.calls[0].init.body);
    expect(sent.from === DELIVERY.CONTACT_FROM_EMAIL, 'wrong sender');
    expect(sent.to[0] === DELIVERY.CONTACT_TO_EMAIL, 'wrong recipient');
    expect(sent.reply_to === 'a@b.co', 'wrong reply-to');
    expect(sent.text.includes('hello'), 'note missing from delivery');
  } finally {
    globalThis.fetch = realFetch;
  }
});

await check('OPTIONS answers 204 same-origin and 403 for a disallowed origin', async () => {
  const mk = (origin) =>
    onRequestOptions({
      request: new Request('https://site.example/api/contact', { method: 'OPTIONS', headers: origin ? { origin } : {} }),
      env: { ALLOWED_ORIGINS: 'https://site.example' },
    });
  expect((await mk(null)).status === 204, 'no-origin preflight refused');
  expect((await mk('https://evil.example')).status === 403, 'disallowed origin preflight allowed');
});

if (failures) {
  console.error(`check-contact-function: ${failures} failure${failures === 1 ? '' : 's'}.`);
  process.exit(1);
}
console.log('check-contact-function: all paths behave as specified; no network request left the process.');
