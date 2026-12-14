import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { themeTokens, stageTokens, paletteTokens } from '../src/data/designTokens.js';

const catalog = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));
const css = fs.readFileSync('src/index.css', 'utf8');

test('design token values match the existing CSS and catalog counts', () => {
  const black = css.match(/:root\{([^}]+)\}/)[1];
  const white = css.match(/:root\[data-scheme="white"\]\{([^}]+)\}/)[1];
  const value = (source, name) => source.match(new RegExp(`${name}:([^;}]*)`))[1];
  for (const [name, darkValue, lightValue] of themeTokens) {
    expect(value(black, name)).toBe(darkValue);
    expect(value(white, name)).toBe(lightValue);
  }
  for (const [name, tokenValue] of stageTokens) expect(value(black, name)).toBe(tokenValue);
  paletteTokens.forEach((tokenValue, index) => expect(value(black, `--color-${index + 1}`)).toBe(tokenValue));
  expect(catalog.reduce((counts, item) => ({ ...counts, [item.category]: (counts[item.category] || 0) + 1 }), {}))
    .toEqual({ 按钮: 52, 文字: 49, 背景: 20, 卡片: 49, 加载: 46, 交互: 49, 组件: 47 });
});

for (const scheme of ['black', 'white']) {
  for (const width of [1440, 360]) {
    test(`design navigation, previews and layout: ${scheme} ${width}`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(value => { if (!localStorage.getItem('starlynk-color-scheme')) localStorage.setItem('starlynk-color-scheme', value); }, scheme);
      await page.goto('/design');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('让灵感，有章可循。');
      for (const title of ['设计 token', '用法规范', '组合案例']) {
        await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
      }
      const skip = page.getByRole('link', { name: '跳到主要内容' });
      await skip.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('main')).toBeFocused();
      await expect(page.locator('html')).toHaveAttribute('data-scheme', scheme);
      await expect(page.locator('.design-theme-table tbody tr')).toHaveCount(themeTokens.length);
      await expect(page.locator('.design-rule')).toHaveCount(7);
      for (const rule of await page.locator('.design-rule').all()) {
        const text = await rule.locator('.design-rule-meta>span').textContent();
        const category = text.split('/ ')[1];
        await expect(rule.locator('a')).toContainText(`${catalog.filter(item => item.category === category).length} 个`);
      }
      for (const link of await page.locator('.design-component-links a').all()) {
        const id = (await link.getAttribute('href')).split('/').at(-1);
        expect(catalog.some(item => item.id === id)).toBeTruthy();
        await expect(link).toContainText(catalog.find(item => item.id === id).name);
      }
      const settings = page.getByRole('group', { name: '设置页组合预览', exact: true });
      await settings.scrollIntoViewIfNeeded();
      const toggle = settings.getByRole('switch', { name: '灵感提醒' });
      await expect(toggle).toBeChecked();
      await toggle.focus();
      await page.keyboard.press('Space');
      await expect(toggle).not.toBeChecked();
      await settings.getByRole('radio', { name: '每周' }).focus();
      await page.keyboard.press('ArrowRight');
      await expect(settings.getByRole('radio', { name: '每月' })).toBeChecked();
      await settings.getByRole('button', { name: '保存偏好' }).click();
      await expect(settings.locator('.design-demo-status')).toContainText('提醒关闭');
      await settings.getByRole('button', { name: '恢复默认' }).click();
      await expect(toggle).toBeChecked();
      await expect(settings.getByRole('radio', { name: '每周' })).toBeChecked();
      const inbox = page.getByRole('group', { name: '通知列表组合预览', exact: true });
      await inbox.scrollIntoViewIfNeeded();
      await inbox.getByRole('button', { name: '显示通知' }).click();
      await expect(inbox.locator('.toast')).toHaveClass(/shown/);
      await inbox.getByRole('button', { name: '关闭通知' }).click();
      await expect(inbox.locator('.toast')).not.toHaveClass(/shown/);
      const hero = page.getByRole('group', { name: '带背景的首页区块预览', exact: true });
      await hero.scrollIntoViewIfNeeded();
      await expect(hero.locator('.ui-bg-02')).toBeAttached();
      await expect(hero.locator('.shimmer')).toHaveCSS('animation-name', 'none');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
      await hero.getByRole('button', { name: '开始探索' }).click();
      await expect(page).toHaveURL(/\/component\/bg-02$/);
      await expect(page.locator('.detail-heading h1')).toHaveText('网格呼吸。');
      await page.locator('.site-footer').getByRole('link', { name: '设计体系', exact: true }).click();
      await expect(page).toHaveURL(/\/design$/);
      await page.getByRole('button', { name: scheme === 'black' ? '白' : '黑', exact: true }).click();
      await expect(page.locator('html')).toHaveAttribute('data-scheme', scheme === 'black' ? 'white' : 'black');
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('data-scheme', scheme === 'black' ? 'white' : 'black');
      await page.getByRole('link', { name: '返回组件库', exact: true }).click();
      await expect(page.locator('.hero h1')).toHaveText('星光落于按键之上，');
      await expect(page.locator('.hero-subtitle')).toHaveText('链路承载每一次相逢。');
      await expect(page.getByRole('link', { name: '前往GitHub', exact: true })).toBeVisible();
      await expect(page.locator('.hero-bottom>span').first()).toHaveText('小组件，大灵感。');
      await expect(page.locator('.component-card')).toHaveCount(312);
      await page.locator('.site-footer').scrollIntoViewIfNeeded();
      await expect(page.locator('.design-footer-link')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
      expect(errors).toEqual([]);
    });
  }
}
