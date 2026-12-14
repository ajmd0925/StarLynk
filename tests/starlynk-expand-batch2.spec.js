import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const ids = Array.from({ length: 28 }, (_, i) => `txt-${i + 21}`);
const entrances = [...ids.slice(0, 14), ...ids.slice(23)];
const items = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));

// Mount isolated cards to verify entrance boundaries independently of catalog order.
async function mountCards(page, entries = entrances) {
  await page.goto('/');
  await page.evaluate(async entries => {
    const transformed = await (await fetch('/src/components/catalog/ComponentCard.jsx')).text();
    const routerUrl = transformed.match(/from "([^"]*react-router-dom[^"]*)"/)[1];
    const query = new URL(routerUrl, location.href).search;
    const [{ default: React }, { default: ReactDOM }, { MemoryRouter }, { default: Card }, { catalog }, { ColorSchemeProvider }] = await Promise.all([
      import('/node_modules/.vite/deps/react.js' + query),
      import('/node_modules/.vite/deps/react-dom_client.js' + query),
      import(routerUrl),
      import('/src/components/catalog/ComponentCard.jsx'),
      import('/src/data/catalog.js'),
      import('/src/components/layout/ColorSchemeContext.jsx'),
    ]);
    const host = document.createElement('div');
    host.id = 'starlynk-batch2-fixture';
    host.style.cssText = 'position:relative;z-index:100;background:#30203f;padding:30px;';
    document.body.prepend(host);
    window.__batch2Root = ReactDOM.createRoot(host);
    window.__batch2Root.render(React.createElement(ColorSchemeProvider, null, React.createElement(MemoryRouter, null,
      React.createElement('div', null,
        React.createElement('div', { id: 'fixture-top', style: { height: 900 } }),
        ...entries.map(id => React.createElement('div', { key: id, style: { maxWidth: 360, marginBottom: 300 } }, React.createElement(Card, { item: catalog.find(item => item.id === id) }))),
        React.createElement('div', { style: { height: 1000 } }),
      ))));
  }, entries);
  await expect(page.locator('#starlynk-batch2-fixture .component-card')).toHaveCount(entries.length);
}

test('StarLynk 300 batch 2: exactly 28 original text files and entries, finite animations', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 360, height: 800 });
  fs.mkdirSync('.playwright/starlynk-batch2/previews', { recursive: true });
  for (const id of ids) {
    expect(items.filter(item => item.id === id)).toHaveLength(1);
    const item = items.find(item => item.id === id);
    expect(item.category).toBe('文字');
    expect(item.description).toContain('灵感来自交互类型：');
    const source = fs.readFileSync(`src/library/${id}.jsx`, 'utf8');
    expect(source.startsWith('// MIT · Copyright (c) 2026 StarLynk · 本站原创')).toBeTruthy();
    expect(source).not.toMatch(/\binfinite\b/);
    await page.goto(`/component/${id}`);
    await page.addStyleTag({ content: '.detail-stage{height:250px!important}.detail-stage-inner{width:100%!important;height:100%!important}.stage-note,.stage-coordinate{display:none!important}' });
    const root = page.locator(`.detail-stage .ui-${id}`);
    await expect(root).toBeVisible();
    await expect(page.locator('.detail-heading h1')).toHaveText(`${item.name}。`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id} page fits`).toBeTruthy();
    await expect.poll(() => root.evaluate(el => el.getAnimations({ subtree: true }).every(a => a.playState === 'finished')), { message: `${id} finite CSS settles` }).toBeTruthy();
    if (id === 'txt-29') await expect(root.locator('strong')).toHaveText('1,280');
    if (id === 'txt-30') await expect(root.locator('h2')).toHaveText('98.6°');
    if (id === 'txt-32') await expect(root.locator('strong')).toHaveText('+24');
    if (id === 'txt-33') await expect(root.locator('h2')).toHaveText('灵感已经接通');
    expect(await root.evaluate(el => {
      const stage = el.closest('.detail-stage').getBoundingClientRect();
      const b = el.firstElementChild.getBoundingClientRect();
      return b.left >= stage.left - 1 && b.right <= stage.right + 1 && b.top >= stage.top - 1 && b.bottom <= stage.bottom + 1;
    }), `${id} content fits a 250px stage`).toBeTruthy();
    const paints = [];
    for (const name of ['黑', '白']) {
      await page.getByRole('group', { name: '配色方案' }).getByRole('button', { name, exact: true }).click();
      paints.push(await root.evaluate(el => Array.from({ length: 6 }, (_, i) => getComputedStyle(el).getPropertyValue(`--color-${i + 1}`).trim()).join('|')));
    }
    expect(new Set(paints).size, `${id} two page schemes`).toBe(1);
    await page.getByRole('group', { name: '配色方案' }).getByRole('button', { name: '黑', exact: true }).click();
    await page.locator('.detail-stage').screenshot({ path: `.playwright/starlynk-batch2/previews/${id}.png` });
    await page.getByRole('button', { name: '浅色舞台', exact: true }).click();
    await expect(root).toBeVisible();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByRole('button', { name: '重新播放', exact: true }).click();
    expect(await root.evaluate(el => el.getAnimations({ subtree: true }).length), `${id} reduced motion`).toBe(0);
    if (id === 'txt-29') await expect(root.locator('strong')).toHaveText('1,280');
    if (id === 'txt-30') await expect(root.locator('h2')).toHaveText('98.6°');
    if (id === 'txt-32') await expect(root.locator('strong')).toHaveText('+24');
    if (id === 'txt-33') await expect(root.locator('h2')).toHaveText('灵感已经接通');
    if (['txt-31', 'txt-34'].includes(id)) expect(await root.locator('[data-sl-motion]').first().evaluate(el => getComputedStyle(el).transform)).not.toBe('none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
  expect(errors).toEqual([]);
});

test('StarLynk 300 batch 2: all 19 new entrance cards remount on replay and complete exit', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 800 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await mountCards(page);
  for (const id of entrances) {
    const card = page.locator(`#starlynk-batch2-fixture [data-component="${id}"]`);
    const root = card.locator(`.ui-${id}`);
    await card.scrollIntoViewIfNeeded();
    await expect(root).toBeVisible();
    await root.evaluate(el => { el.dataset.originalMount = 'yes'; });
    await card.getByRole('button', { name: '重放', exact: true }).click();
    await expect(root).not.toHaveAttribute('data-original-mount', 'yes');
    await root.evaluate(el => { el.dataset.beforeExit = 'yes'; });
    await page.locator('#fixture-top').scrollIntoViewIfNeeded();
    await expect(root).toHaveCount(0);
    await card.scrollIntoViewIfNeeded();
    await expect(root).toBeVisible();
    await expect(root).not.toHaveAttribute('data-before-exit', 'yes');
    expect(await root.evaluate(el => el.getAnimations({ subtree: true }).every(a => a.effect.getComputedTiming().iterations !== Infinity))).toBeTruthy();
  }
  await page.evaluate(() => window.__batch2Root.unmount());
  expect(errors).toEqual([]);
});

test('StarLynk 300 batch 2: hover treatments respond to keyboard focus; static types have no replay', async ({ page }) => {
  for (const id of ['txt-35', 'txt-36', 'txt-42', 'txt-43']) {
    await page.goto(`/component/${id}`);
    const root = page.locator(`.detail-stage .ui-${id}`);
    const target = root.locator('[tabindex="0"]').first();
    const subject = id === 'txt-43' ? target.locator(':scope > span').first() : root.locator('h2');
    const paint = () => subject.evaluate(el => {
      const s = getComputedStyle(el); return [s.transform, s.backgroundPosition, s.textShadow, s.backgroundColor].join('|');
    });
    const initial = await paint();
    await target.focus();
    await expect(target).toBeFocused();
    await expect.poll(paint).not.toBe(initial);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await root.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
  await mountCards(page, ids.slice(14, 23));
  expect(await page.locator('#starlynk-batch2-fixture .preview-replay').count()).toBe(0);
  await page.evaluate(() => window.__batch2Root.unmount());
});
