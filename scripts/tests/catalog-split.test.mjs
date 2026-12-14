import assert from 'node:assert/strict';
import { readFile, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { build } from 'vite';
import catalogPlugin from '../vite-catalog.js';

async function load(plugin, id, watch = () => {}) {
  const code = await plugin.load.call({ addWatchFile: watch }, plugin.resolveId(id));
  return (await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)).default;
}

test('metadata excludes prompts and both generated modules exactly reconstruct the catalog', async () => {
  const original = JSON.parse(await readFile(new URL('../../src/data/catalog.json', import.meta.url), 'utf8'));
  const plugin = catalogPlugin();
  const watched = [];
  const metadata = await load(plugin, 'virtual:catalog-metadata', path => watched.push(path));
  const prompts = await load(plugin, 'virtual:catalog-prompts', path => watched.push(path));
  assert.equal(metadata.length, 312);
  assert.ok(metadata.every(item => !Object.hasOwn(item, 'prompt')));
  assert.equal(Object.keys(prompts).length, original.length);
  assert.deepEqual(metadata.map(item => ({ ...item, prompt: prompts[item.id] })), original);
  assert.equal(watched.length, 2);
  assert.equal(watched[0], watched[1]);
  assert.ok(watched[0].endsWith('/src/data/catalog.json'));
  assert.equal(plugin.resolveId('./catalog.json'), undefined);
});

test('catalog edits refresh both virtual modules during development without a generated data copy', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'starlynk-catalog-'));
  const catalogPath = join(directory, 'catalog.json');
  try {
    const plugin = catalogPlugin({ catalogPath });
    await writeFile(catalogPath, JSON.stringify([{ id: 'demo', name: 'Before', prompt: 'old' }]));
    assert.equal((await load(plugin, 'virtual:catalog-prompts')).demo, 'old');
    await writeFile(catalogPath, JSON.stringify([{ id: 'demo', name: 'After', prompt: 'new' }]));
    assert.equal((await load(plugin, 'virtual:catalog-metadata'))[0].name, 'After');
    assert.equal((await load(plugin, 'virtual:catalog-prompts')).demo, 'new');
    const modules = ['virtual:catalog-metadata', 'virtual:catalog-prompts'].map(id => ({ id: plugin.resolveId(id) }));
    const server = { moduleGraph: { getModuleById: id => modules.find(module => module.id === id) } };
    assert.deepEqual(plugin.handleHotUpdate({ file: catalogPath, server }), modules);
    assert.equal(plugin.handleHotUpdate({ file: 'unrelated.json', server }), undefined);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('production homepage static imports exclude prompts and Babel; the lazy detail route includes both', async () => {
  const { output } = await build({ logLevel: 'silent', build: { write: false } });
  const chunks = new Map(output.filter(asset => asset.type === 'chunk').map(chunk => [chunk.fileName, chunk]));
  const entry = [...chunks.values()].find(chunk => chunk.isEntry);
  function staticModules(chunk, seen = new Set()) {
    if (seen.has(chunk.fileName)) return [];
    seen.add(chunk.fileName);
    return [...Object.keys(chunk.modules), ...chunk.imports.flatMap(name => staticModules(chunks.get(name), seen))];
  }
  const homepage = staticModules(entry);
  const isBabel = id => /\/node_modules\/@babel\/(parser|traverse)\//.test(id);
  assert.ok(homepage.includes('\0virtual:catalog-metadata'));
  assert.ok(!homepage.includes('\0virtual:catalog-prompts'));
  assert.ok(!homepage.some(isBabel));
  const detailChunk = chunks.get(entry.dynamicImports.find(name => name.includes('DetailPage-')));
  assert.ok(detailChunk, 'detail route must remain a dynamic import');
  const detail = staticModules(detailChunk);
  assert.ok(detail.includes('\0virtual:catalog-prompts'));
  assert.ok(detail.some(isBabel));
  assert.ok(!entry.code.includes('用 React + Tailwind 实现'));
});
