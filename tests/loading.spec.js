import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const catalog = JSON.parse(readFileSync(new URL('../src/data/catalog.json', import.meta.url), 'utf8'));
const detailModule = '**/src/pages/DetailPage.jsx*';
// The live prop console intentionally rewrites the API line to current values.
const promptBody = id => catalog.find(item => item.id === id).prompt.split('\n导出 API：')[0].trim();

test('homepage requests metadata only, then navigation loads detail code and the original prompt', async ({ page }) => {
  const requests = [];
  page.on('request', request => requests.push(decodeURIComponent(request.url())));
  await page.goto('/');
  await expect(page.locator('.component-card').first()).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(requests.some(url => url.includes('virtual:catalog-metadata'))).toBe(true);
  expect(requests.filter(url => /DetailPage|virtual:catalog-prompts|propConsole\.js|exportFormats\.js|@babel|catalog\.json/.test(url))).toEqual([]);
  expect(await page.locator('link[rel="modulepreload"]').evaluateAll(links => links.map(link => link.href))).toEqual([]);
  await page.locator('.card-caption').first().click();
  await expect(page.locator('.detail-heading h1')).toBeVisible();
  await page.getByRole('button', { name: '提示词', exact: true }).click();
  const id = new URL(page.url()).pathname.split('/').pop();
  await expect(page.locator('.source-content')).toContainText(promptBody(id));
  expect(requests.some(url => url.includes('virtual:catalog-prompts'))).toBe(true);
});

test('direct detail visits wait for prompts and keep the skip target available while loading', async ({ page }) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route(detailModule, async route => { await gate; await route.continue(); });
  try {
    await page.goto('/component/btn-01');
    await expect(page.getByRole('status').filter({ hasText: '正在准备组件' })).toBeVisible();
    await expect(page.getByRole('button', { name: '复制提示词', exact: true })).toHaveCount(0);
    await page.getByRole('link', { name: '跳到主要内容' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  } finally {
    release();
  }
  await page.getByRole('button', { name: '提示词', exact: true }).click();
  await expect(page.locator('.source-content')).toContainText(promptBody('btn-01'));
});

test('failed prompt requests show a recovery action and reload restores the detail page', async ({ page }) => {
  const promptModule = '**/*virtual*catalog-prompts*';
  await page.route(promptModule, route => route.abort('failed'));
  await page.goto('/component/btn-01');
  await expect(page.getByRole('alert')).toContainText('详情暂时无法加载');
  await expect(page.getByRole('button', { name: '复制提示词', exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: '返回组件库', exact: true })).toBeVisible();
  await page.unroute(promptModule);
  await page.getByRole('button', { name: '重新加载', exact: true }).click();
  await expect(page.locator('.detail-heading h1')).toContainText('晨光');
  await page.getByRole('button', { name: '提示词', exact: true }).click();
  await expect(page.locator('.source-content')).toContainText(promptBody('btn-01'));
});

test('search immediately after a category jump preserves the latest URL filters', async ({ page }) => {
  await page.goto('/?category=组件');
  await expect(page.locator('.component-card')).toHaveCount(47);
  await page.evaluate(() => {
    document.querySelector('.categories button').click();
    const input = document.querySelector('.site-search input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, '晨光按压');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await expect(page.locator('.component-card')).toHaveCount(1);
  await expect(page.locator('.card-caption h3')).toHaveText('晨光按压');
  expect(new URL(page.url()).searchParams.has('category')).toBe(false);
});
