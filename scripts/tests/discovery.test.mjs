import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createFavoritesStore, FAVORITES_KEY, parseFavorites, toggleFavorite } from '../../src/utils/favorites.js';
import { getRelatedItems } from '../../src/utils/related.js';
import { getTagCounts, filterCatalog, catalogTagUrl } from '../../src/utils/tags.js';
const catalog = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));

function storage(initial = null) {
  let value = initial;
  return { getItem(key) { assert.equal(key, FAVORITES_KEY); return value; }, setItem(key, next) { assert.equal(key, FAVORITES_KEY); value = next; } };
}

test('favorites normalize malformed storage and toggle without mutating input', () => {
  for (const input of [null, '{}', 'invalid', '"btn-01"']) assert.deepEqual(parseFavorites(input), []);
  assert.deepEqual(parseFavorites('["btn-01",2,null,"","btn-01","txt-04"]'), ['btn-01','txt-04']);
  const original = ['btn-01'];
  assert.deepEqual(toggleFavorite(original, 'txt-04'), ['btn-01','txt-04']);
  assert.deepEqual(toggleFavorite(original, 'btn-01'), []);
  assert.deepEqual(original, ['btn-01']);
});

test('favorites persist across stores, notify subscribers, and observe external clears', () => {
  const local = storage();
  const a = createFavoritesStore(() => local), b = createFavoritesStore(() => local);
  let changes = 0;
  const unsubscribe = a.subscribe(() => changes++);
  a.toggle('btn-01');
  assert.equal(changes, 1);
  assert.deepEqual(createFavoritesStore(() => local).getSnapshot(), ['btn-01']);
  b.toggle('txt-04'); // Read before write retains another tab's addition.
  a.refresh();
  assert.deepEqual(a.getSnapshot(), ['btn-01','txt-04']);
  const snapshot = a.getSnapshot(); a.refresh();
  assert.equal(a.getSnapshot(), snapshot); // useSyncExternalStore needs stable snapshots.
  local.setItem(FAVORITES_KEY, null); a.refresh();
  assert.deepEqual(a.getSnapshot(), []);
  unsubscribe(); a.toggle('cmp-03'); assert.equal(changes, 3);
});

test('unavailable or quota-limited storage falls back to working in-memory favorites', () => {
  for (const getStorage of [() => { throw Error('disabled'); }, () => ({ getItem: () => '["btn-01"]', setItem: () => { throw Error('quota'); } })]) {
    const store = createFavoritesStore(getStorage);
    store.toggle('txt-04'); assert.ok(store.getSnapshot().includes('txt-04'));
    store.toggle('cmp-03'); assert.ok(store.getSnapshot().includes('txt-04'));
    store.toggle('txt-04'); assert.ok(!store.getSnapshot().includes('txt-04'));
  }
});

test('tag counts deduplicate within an item; tag URLs preserve q, category and favorites', () => {
  assert.deepEqual(getTagCounts([{tags:['a','a','b']},{tags:['b']}]), [{tag:'b',count:2},{tag:'a',count:1}]);
  const url = new URL(catalogTagUrl('悬停 & 光晕', 'q=晨&category=按钮&favorites=1'), 'http://localhost');
  assert.equal(url.searchParams.get('tag'), '悬停 & 光晕');
  assert.equal(url.searchParams.get('q'), '晨');
  assert.equal(url.searchParams.get('category'), '按钮');
  assert.equal(url.searchParams.get('favorites'), '1');
  assert.equal(url.hash, '#catalog');
  assert.equal(new URL(catalogTagUrl('', url.searchParams), url).searchParams.has('tag'), false);
  assert.ok(getTagCounts(catalog).length > 400);
});

test('catalog applies exact tags, text, category and favorites as an intersection', () => {
  const options = {q:'BTN-', category:'按钮', tag:'悬停', favoritesOnly:true, favorites:['btn-01','txt-04','missing']};
  assert.deepEqual(filterCatalog(catalog,options).map(item=>item.id), ['btn-01']);
  assert.deepEqual(filterCatalog(catalog,{...options, tag:'不存在'}), []);
  assert.deepEqual(filterCatalog(catalog,{...options, favorites:[]}), []);
  assert.equal(filterCatalog(catalog).length, 312);
});

test('related ranking prioritizes shared tags over category, deduplicates tags, excludes self and breaks ties by id', () => {
  const item = {id:'self', category:'按钮', tags:['a','b']};
  const candidates = [item, {id:'z',category:'按钮',tags:['a']}, {id:'other',category:'文字',tags:['a','b','a']}, {id:'b',category:'按钮',tags:['a']}, {id:'a',category:'按钮',tags:['c']}, {id:'none',category:'文字',tags:['c']}];
  const related = getRelatedItems(item,candidates,6);
  assert.deepEqual(related.map(r=>r.item.id), ['other','b','z','a']);
  assert.deepEqual(related[0].sharedTags, ['a','b']);
  assert.deepEqual(getRelatedItems(item,[...candidates].reverse(),6),related);
  assert.deepEqual(getRelatedItems(item,candidates,0), []);
  const btn = catalog.find(i=>i.id==='btn-01');
  assert.ok(getRelatedItems(btn,catalog).every(r=>r.sharedTags.length));
  assert.notDeepEqual(getRelatedItems(btn,catalog).map(r=>r.item.id), ['btn-02','btn-03','btn-04']);
});
