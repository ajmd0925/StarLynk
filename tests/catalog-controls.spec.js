import { test, expect } from '@playwright/test';

test('背景卡片轮换六套默认色，每个色点只影响当前预览', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/?category=背景');
  const cards = page.locator('.component-card');
  await expect(cards).toHaveCount(20);
  const defaults = await cards.evaluateAll(elements => elements.map(el => el.querySelector('.background-palette [aria-pressed="true"]').getAttribute('aria-label')));
  expect(defaults.slice(0, 6)).toEqual(['紫', '青', '暖', '绿', '墨', '银']);
  expect(defaults.every((color, index) => !index || color !== defaults[index - 1])).toBeTruthy();
  const paints = card => card.locator('.card-stage-inner').evaluate(el => [el, ...el.querySelectorAll('*')].map(node => {
    const s = getComputedStyle(node);
    return [s.backgroundImage, s.backgroundColor, s.borderColor, s.stroke, s.boxShadow].join('|');
  }).join('\n'));
  await expect(page.locator('.page-background canvas')).toBeVisible();
  for (let index = 0; index < 20; index++) {
    const card = cards.nth(index);
    const sibling = cards.nth((index + 1) % 20);
    await sibling.scrollIntoViewIfNeeded();
    await expect(sibling.locator('[class*="ui-bg-"]')).toBeVisible();
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('[class*="ui-bg-"]')).toBeVisible();
    const siblingBefore = await paints(sibling);
    const picker = card.getByRole('group', { name: '背景配色' });
    await expect(picker.getByRole('button')).toHaveCount(6);
    const colors = [];
    for (const name of ['紫', '青', '暖', '绿', '墨', '银']) {
      await picker.getByRole('button', { name, exact: true }).click();
      await expect(picker.locator('[aria-pressed="true"]')).toHaveCount(1);
      colors.push(await paints(card));
    }
    expect(new Set(colors).size, `bg-${index + 1} responds to all six palettes`).toBe(6);
    expect(await paints(sibling)).toBe(siblingBefore);
    await expect(page).toHaveURL(/\/?\?category=/);
  }
  const firstBeforeScheme = await paints(cards.first());
  await page.getByRole('group', { name: '配色方案' }).getByRole('button', { name: '黑', exact: true }).click();
  expect(await paints(cards.first())).toBe(firstBeforeScheme);
  await expect(page.locator('.page-background .ui-bg-01')).toHaveCount(0);
  await expect(page.locator('.page-background')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
  await page.setViewportSize({ width: 360, height: 800 });
  await cards.first().scrollIntoViewIfNeeded();
  const bounds = await cards.first().evaluate(el => {
    const stage = el.querySelector('.card-stage').getBoundingClientRect();
    const chooser = el.querySelector('.background-palette').getBoundingClientRect();
    return chooser.left >= stage.left && chooser.right <= stage.right && chooser.bottom <= stage.bottom;
  });
  expect(bounds).toBeTruthy();
  expect(errors).toEqual([]);
});

test('一次性文字可用舞台左上角按钮重放，完整离开后仍会重新入场', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 850 });
  await page.goto('/?category=文字');
  for (const id of ['txt-02', 'txt-04', 'txt-07', 'txt-08', 'txt-10', 'txt-12', 'txt-14', 'txt-18']) {
    const card = page.locator(`[data-component="${id}"]`);
    const component = card.locator(`.ui-${id}`);
    await card.scrollIntoViewIfNeeded();
    await expect(component).toBeVisible();
    const replay = card.getByRole('button', { name: '重放', exact: true });
    expect(await replay.evaluate(el => {
      const button = el.getBoundingClientRect();
      const stage = el.closest('.card-stage').getBoundingClientRect();
      return button.left - stage.left === 12 && button.top - stage.top === 12;
    })).toBeTruthy();
    await component.evaluate(el => { el.dataset.beforeReplay = 'true'; });
    await replay.click();
    await expect(component).not.toHaveAttribute('data-before-replay', 'true');
    await expect(page).toHaveURL(/category=/);
    if (id === 'txt-04') await expect(component.locator('strong')).toHaveText('300');
    // A one-shot settles without starting an idle loop.
    await expect.poll(() => component.evaluate(el => el.getAnimations({ subtree: true }).every(animation => animation.effect.getComputedTiming().iterations !== Infinity))).toBeTruthy();
    await component.evaluate(el => { el.dataset.beforeExit = 'true'; });
    await page.locator('.hero h1').scrollIntoViewIfNeeded();
    await expect(component).toHaveCount(0);
    await card.scrollIntoViewIfNeeded();
    await expect(component).toBeVisible();
    await expect(component).not.toHaveAttribute('data-before-exit', 'true');
  }
  await expect(page.locator('[data-component="txt-01"] .preview-replay')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const number = page.locator('[data-component="txt-04"]');
  await number.scrollIntoViewIfNeeded();
  await number.getByRole('button', { name: '重放', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(number.locator('strong')).toHaveText('300');
  expect(await number.locator('.ui-txt-04').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
  await page.goto('/component/txt-04');
  await page.getByRole('button', { name: '重新播放', exact: true }).click();
  await expect(page.locator('.detail-stage strong')).toHaveText('300');
});
