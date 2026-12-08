// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { test, expect } from '@playwright/test';

test('live knobs flow through format selection, disclosure, usage and clipboard on desktop and mobile', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', { value: async text => { window.__copiedText = text; } });
  });
  await page.goto('/component/btn-01');
  const formats = page.getByRole('group', { name: '导出格式' });
  await expect(formats.getByRole('button', { name: 'JSX', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-prop="children"] input').fill('多格式当前文案');
  await page.getByRole('button', { name: '组件源码' }).click();
  for (const [format, ext, marker, badge] of [
    ['JSX', 'jsx', 'export default function MorningPress', 'JSX'],
    ['TSX', 'tsx', 'export interface MorningPressProps', 'TSX'],
    ['HTML+CSS', 'html', '<!doctype html>', 'HTML'],
  ]) {
    await formats.getByRole('button', { name: format, exact: true }).click();
    await expect(page.locator('.source-content')).toContainText(marker);
    await expect(page.locator('.source-content')).toContainText('多格式当前文案');
    await expect(page.locator('.content-tabs span')).toHaveText(badge);
    await expect(page.locator('.install-steps')).toContainText(`btn-01.${ext}`);
    await expect(page.locator('.install-snippet')).toContainText(`./btn-01.${ext}`);
    await page.getByRole('button', { name: '复制源码', exact: true }).click();
    await expect(page.getByRole('button', { name: `${badge} 已复制`, exact: true })).toBeVisible();
    const copied = await page.evaluate(() => window.__copiedText);
    expect(copied).toBe(await page.locator('.source-content').textContent());
    expect(copied).toContain('MIT License');
    if (ext === 'html') {
      await expect(page.locator('.install-guide')).toContainText('静态');
      const preview = await page.context().newPage();
      await preview.setContent(copied);
      await expect(preview.getByRole('button', { name: '多格式当前文案' })).toBeVisible();
      expect(await preview.locator('button').evaluate(el => getComputedStyle(el).borderRadius)).toBe('9999px');
      await preview.close();
    }
  }
  await expect(page.locator('.install-steps')).toContainText('浏览器直接打开');
  await page.getByRole('button', { name: '复制提示词', exact: true }).click();
  const prompt = await page.evaluate(() => window.__copiedText);
  expect(prompt).toContain('【当前参数】');
  expect(prompt).toContain('多格式当前文案');
  expect(prompt).toContain('./btn-01.jsx');

  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator('.copy-actions').scrollIntoViewIfNeeded();
  const bounds = await page.locator('.copy-actions').boundingBox();
  for (const button of await page.locator('.copy-actions button').all()) {
    const box = await button.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(bounds.x - 1);
    expect(box.x + box.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
  }
  await page.screenshot({ path: testInfo.outputPath('export-formats-mobile.png') });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('link', { name: '返回组件库' }).click();
  await page.goto('/component/int-01');
  await expect(formats.getByRole('button', { name: 'JSX', exact: true })).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test('HTML clipboard fallback reveals the selected payload when clipboard is denied', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', { value: async () => { throw new Error('denied'); } });
  });
  await page.goto('/component/int-01');
  await expect(page.locator('[data-prop="defaultChecked"] input')).toBeEnabled();
  await page.locator('[data-prop="defaultChecked"] input').check();
  await page.getByRole('button', { name: 'HTML+CSS', exact: true }).click();
  await page.getByRole('button', { name: '复制源码', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('手动复制');
  await expect(page.locator('.source-content')).toContainText('<!doctype html>');
  await expect(page.locator('.source-content')).toContainText('aria-checked="true"');
  await expect(page.locator('.source-content')).toContainText('已开启');
});
