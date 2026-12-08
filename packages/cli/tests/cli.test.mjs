// MIT · Copyright (c) 2026 StarLynk · 本站原创
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, writeFile, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveTarget } from '../src/resolve.js';
import { MIT_LICENSE, withMitLicense } from '../src/license.js';

const bin = fileURLToPath(new URL('../bin/starlynk.js', import.meta.url));
const library = fileURLToPath(new URL('../../../src/library/', import.meta.url));

async function tempDir(t) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'starlynk-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

function cli(args, options = {}) {
  const env = { ...process.env };
  delete env.STARLYNK_LIBRARY;
  return spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', env, ...options });
}

test('exact id resolves and dry run creates no output, even outside the repo', async t => {
  const cwd = await tempDir(t);
  assert.deepEqual(await resolveTarget('btn-01', library), ['btn-01']);
  const result = cli(['add', 'btn-01', '--dry-run'], { cwd });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Matched 1 component/);
  assert.match(result.stdout, /WOULD COPY btn-01\.jsx/);
  assert.deepEqual(await readdir(cwd), []);
});

test('prefix and Chinese category each resolve all 50 buttons', async t => {
  const cwd = await tempDir(t);
  const ids = await resolveTarget('btn', library);
  assert.equal(ids.length, 50);
  assert.deepEqual(await resolveTarget('按钮', library), ids);
  for (const target of ['btn', '按钮']) {
    const result = cli(['add', target, '--dry-run', '-o', 'components'], { cwd });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.match(/^WOULD COPY /gm)?.length, 50);
  }
  assert.deepEqual(await readdir(cwd), []);
});

test('copy preserves JSX exactly after the full MIT license block', async t => {
  const out = await tempDir(t);
  const result = cli(['add', 'btn-01', '--out', out]);
  assert.equal(result.status, 0, result.stderr);
  const source = await readFile(path.join(library, 'btn-01.jsx'), 'utf8');
  const copied = await readFile(path.join(out, 'btn-01.jsx'), 'utf8');
  assert.ok(copied.startsWith(`/*\n${MIT_LICENSE}\n*/`));
  assert.match(copied, /Copyright \(c\) 2026 StarLynk/);
  assert.match(copied, /本站原创/);
  assert.match(copied, /export default function/);
  assert.ok(copied.endsWith(source));
  assert.equal(withMitLicense(copied), copied, 'full license is not duplicated');
  assert.equal(MIT_LICENSE, (await readFile(new URL('../../../LICENSE', import.meta.url), 'utf8')).trim());
});

test('existing files are skipped; dry-run --force preserves them; --force overwrites', async t => {
  const out = await tempDir(t);
  const destination = path.join(out, 'btn-01.jsx');
  await writeFile(destination, 'user edits');
  const skipped = cli(['add', 'btn-01', '-o', out]);
  assert.equal(skipped.status, 0, skipped.stderr);
  assert.match(skipped.stdout, /SKIP /);
  assert.match(skipped.stdout, /Copied 0; skipped 1/);
  assert.equal(await readFile(destination, 'utf8'), 'user edits');
  const dryRun = cli(['add', 'btn-01', '-o', out, '--force', '--dry-run']);
  assert.equal(dryRun.status, 0, dryRun.stderr);
  assert.match(dryRun.stdout, /WOULD COPY /);
  assert.equal(await readFile(destination, 'utf8'), 'user edits');
  const forced = cli(['add', 'btn-01', '-o', out, '--force']);
  assert.equal(forced.status, 0, forced.stderr);
  assert.match(await readFile(destination, 'utf8'), /export default function/);
});

test('unknown id exits non-zero with a clear stderr and writes nothing', async t => {
  const cwd = await tempDir(t);
  const result = cli(['add', 'btn-999'], { cwd });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown target: btn-999/);
  assert.deepEqual(await readdir(cwd), []);
});

test('STARLYNK_LIBRARY overrides the repo library and needs no catalog', async t => {
  const cwd = await tempDir(t);
  await writeFile(path.join(cwd, 'btn-99.jsx'), 'export default function Fixture() { return null; }\n');
  const result = cli(['add', 'btn-99', '-o', 'output'], {
    cwd, env: { ...process.env, STARLYNK_LIBRARY: '.' },
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(await readFile(path.join(cwd, 'output/btn-99.jsx'), 'utf8'), /MIT License/);
  const list = cli(['list'], { cwd, env: { ...process.env, STARLYNK_LIBRARY: cwd } });
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /btn\t按钮\t1/);
  assert.match(list.stdout, /btn-99/);
  const missing = cli(['add', 'btn-01'], {
    cwd, env: { ...process.env, STARLYNK_LIBRARY: path.join(cwd, 'missing') },
  });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Library not found/);
});

test('help requires no library, list includes catalog names, malformed commands fail', () => {
  for (const args of [['--help'], ['add', '--help']]) {
    const result = cli(args, { env: { ...process.env, STARLYNK_LIBRARY: '/does-not-exist' } });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /--dry-run/);
    assert.match(result.stdout, /--force/);
  }
  const list = cli(['list']);
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /btn\t按钮\t50/);
  assert.match(list.stdout, /btn-01\t晨光按压/);
  for (const args of [['add'], ['add', 'btn-01', '--out'], ['add', 'btn-01', '--wat'], ['add', 'btn', 'txt'], ['oops']]) {
    const result = cli(args);
    assert.equal(result.status, 1);
    assert.ok(result.stderr.startsWith('starlynk: '));
  }
});
