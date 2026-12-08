import { test, expect } from '@playwright/test';

const purple = ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'];
const green = ['#E0F2BF', '#B8DF8A', '#80BF9A', '#4A9B7D', '#286959', '#18483F'];

for (const id of ['bg-01', 'bg-07', 'bg-12']) {
  test(`${id} 详情配色同步预览、展开正文和剪贴板`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      Object.defineProperty(navigator.clipboard, 'writeText', {
        value: async text => { window.__copiedText = text; },
      });
    });
    await page.goto(`/component/${id}`);
    const picker = page.getByRole('group', { name: '背景配色', exact: true });
    const choose = label => picker.getByRole('button', { name: label, exact: true });
    const content = page.locator('.source-content');
    const stage = page.locator('.detail-stage-inner');
    const paint = () => stage.evaluate(el => [el, ...el.querySelectorAll('*')].map(node => {
      const css = getComputedStyle(node);
      return [css.backgroundImage, css.backgroundColor, css.stroke, css.borderColor].join('|');
    }).join('\n'));
    const assertColors = async colors => {
      for (const hex of colors) await expect(content).toContainText(hex);
    };
    const assertCopy = async buttonName => {
      await page.getByRole('button', { name: buttonName, exact: true }).click();
      expect(await page.evaluate(() => window.__copiedText)).toBe(await content.textContent());
    };

    await expect(picker).toBeVisible();
    await expect(picker.getByRole('button')).toHaveCount(6);
    await expect(choose(id === 'bg-12' ? '银' : '紫')).toHaveAttribute('aria-pressed', 'true');
    await expect(stage.locator(`.ui-${id}`)).toBeVisible();
    await choose('紫').click();
    const before = await paint();
    await page.getByRole('button', { name: '提示词', exact: true }).click();
    await assertColors(purple);
    // Keep the disclosure open while changing the palette.
    await choose('绿').click();
    await expect(choose('绿')).toHaveAttribute('aria-pressed', 'true');
    expect(await stage.evaluate(el => Array.from({ length: 6 }, (_, i) =>
      getComputedStyle(el).getPropertyValue(`--color-${i + 1}`).trim()))).toEqual(green);
    expect(await paint()).not.toBe(before);
    await assertColors(green);
    await expect(content).toContainText('当前预览配色：绿');
    for (const hex of purple) await expect(content).not.toContainText(hex);
    await assertCopy('复制提示词');

    await page.getByRole('button', { name: '组件源码 JSX', exact: true }).click();
    await assertColors(green);
    await choose('紫').click();
    await assertColors(purple);
    await choose('绿').click();
    await assertColors(green);
    // Standalone files retain every palette so consumers can keep switching.
    // The live signature selects the exported default instead of recoloring
    // the palette table and destroying the other choices.
    await expect(content).toContainText('const SL_BG_PALETTES');
    await expect(content).toContainText('palette = "绿"');
    await expect(content).toContainText('...Object.fromEntries(colors.map');
    await assertCopy('复制源码');

    await page.getByRole('button', { name: '深色舞台', exact: true }).click();
    await page.getByRole('button', { name: '重新播放', exact: true }).click();
    await expect(choose('绿')).toHaveAttribute('aria-pressed', 'true');
    await assertColors(green);
    await page.setViewportSize({ width: 360, height: 800 });
    await picker.scrollIntoViewIfNeeded();
    expect(await picker.evaluate(el => {
      const box = el.getBoundingClientRect();
      const stage = el.closest('.detail-stage').getBoundingClientRect();
      const toolbar = document.querySelector('.preview-toolbar').getBoundingClientRect();
      return box.left >= stage.left && box.right <= stage.right && box.top >= toolbar.bottom && box.bottom < stage.bottom;
    })).toBeTruthy();
    expect(errors).toEqual([]);
  });
}

test('背景目录仍可配色，普通详情没有背景色板或改写说明', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?category=背景');
  await expect(page.locator('.component-card')).toHaveCount(20);
  const card = page.locator('[data-component="bg-01"]');
  const picker = card.getByRole('group', { name: '背景配色' });
  await picker.getByRole('button', { name: '青', exact: true }).click();
  await expect(picker.getByRole('button', { name: '青', exact: true })).toHaveAttribute('aria-pressed', 'true');
  expect(await card.locator('.card-stage-inner').evaluate(el =>
    getComputedStyle(el).getPropertyValue('--color-1').trim())).toBe('#BDF5FA');
  await expect(page).toHaveURL(/category=/);
  await page.goto('/component/btn-01');
  await expect(page.getByRole('group', { name: '背景配色', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: '提示词', exact: true }).click();
  await expect(page.locator('.source-content')).not.toContainText('当前预览配色');
  await page.getByRole('button', { name: '组件源码 JSX', exact: true }).click();
  await expect(page.locator('.source-content')).toContainText('export default');
  await expect(page.locator('.source-content')).not.toContainText('当前预览配色');
});
