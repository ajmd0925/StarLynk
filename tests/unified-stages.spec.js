import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const catalog = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));
const categories = ['按钮', '文字', '背景', '卡片', '加载', '交互', '组件'];
const stageColor = scheme => scheme === 'black' ? 'rgb(24, 24, 24)' : 'rgb(238, 242, 246)';
const switchScheme = (page, scheme) => page.getByRole('group', { name: '配色方案' })
  .getByRole('button', { name: scheme === 'black' ? '黑' : '白', exact: true }).click();

test('所有分类在黑白方案中统一舞台，背景保持透明', async ({ page }) => {
  await page.goto('/');
  for (const scheme of ['black', 'white']) {
    await switchScheme(page, scheme);
    for (const category of categories) {
      await page.getByRole('navigation', { name: '组件分类' }).getByRole('button', { name: category, exact: true }).click();
      await expect(page.locator('.component-card')).toHaveCount(catalog.filter(item => item.category === category).length);
      const stages = page.locator('.card-stage');
      expect(await stages.evaluateAll(elements => [...new Set(elements.map(el => getComputedStyle(el).backgroundColor))]))
        .toEqual([category === '背景' ? 'rgba(0, 0, 0, 0)' : stageColor(scheme)]);
      await expect(page.locator('.card-stage.stage-dark, .card-stage.stage-light')).toHaveCount(0);
      if (category === '背景') await expect(page.locator('.stage-background')).toHaveCount(20);
    }
  }
});

test('文字组件的 dark 参数即时跟随目录舞台', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?q=txt-02#catalog');
  const letters = page.locator('.ui-txt-02 .letters');
  await expect(letters).toHaveCSS('color', 'rgb(248, 238, 255)');
  await switchScheme(page, 'white');
  await expect(letters).toHaveCSS('color', 'rgb(72, 37, 109)');
  await expect(page.locator('.card-stage')).toHaveCSS('background-color', stageColor('white'));
  await switchScheme(page, 'black');
  await expect(letters).toHaveCSS('color', 'rgb(248, 238, 255)');
});

test('详情默认跟随方案，手动切换舞台及组件参数，换页后恢复默认', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const scheme of ['black', 'white']) {
    await page.goto('/');
    await switchScheme(page, scheme);
    for (const id of ['btn-01', 'btn-03', 'txt-02', 'card-01', 'load-01', 'int-01', 'cmp-01']) {
      await page.goto(`/component/${id}`);
      const stage = page.locator('.detail-stage');
      const defaultLabel = scheme === 'black' ? '深色舞台' : '浅色舞台';
      await expect(stage).toHaveClass(scheme === 'black' ? /stage-dark/ : /stage-light/);
      await expect(stage).toHaveCSS('background-color', stageColor(scheme));
      await expect(page.getByRole('button', { name: defaultLabel, exact: true })).toHaveAttribute('aria-pressed', 'true');
      await expect(stage).toHaveCSS('color', scheme === 'black' ? 'rgb(255, 255, 255)' : 'rgb(39, 49, 61)');
      const opposite = scheme === 'black' ? 'white' : 'black';
      await page.getByRole('button', { name: opposite === 'black' ? '深色舞台' : '浅色舞台', exact: true }).click();
      await expect(stage).toHaveCSS('background-color', stageColor(opposite));
      if (id === 'txt-02') await expect(page.locator('.letters')).toHaveCSS('color', opposite === 'black' ? 'rgb(248, 238, 255)' : 'rgb(72, 37, 109)');
      await page.reload();
      await expect(stage).toHaveCSS('background-color', stageColor(scheme));
    }
  }
  await page.goto('/component/txt-02');
  await page.getByRole('button', { name: '深色舞台', exact: true }).click();
  await switchScheme(page, 'black');
  await switchScheme(page, 'white');
  await expect(page.locator('.letters')).toHaveCSS('color', 'rgb(72, 37, 109)');
  await page.getByRole('button', { name: '深色舞台', exact: true }).click();
  await page.locator('.related-links a').first().click();
  await expect(page.locator('.detail-stage')).toHaveCSS('background-color', stageColor('white'));
});

test('背景详情在切换方案和舞台时保持透明全幅与原有色板', async ({ page }) => {
  await page.goto('/component/bg-01');
  for (const scheme of ['black', 'white']) {
    await switchScheme(page, scheme);
    for (const label of ['浅色舞台', '深色舞台']) {
      await page.getByRole('button', { name: label, exact: true }).click();
      await expect(page.locator('.detail-stage')).toHaveClass(/stage-background full-background/);
      await expect(page.locator('.detail-stage')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
      await expect(page.getByRole('group', { name: '背景配色' }).getByRole('button')).toHaveCount(6);
    }
  }
});
