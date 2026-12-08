// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { test, expect } from '@playwright/test';

test('黑白配色即时切换、持久化并适配手机', async ({ page }) => {
  await page.goto('/');
  const picker = page.getByRole('group', { name: '配色方案' });
  const swatch = label => picker.getByRole('button', { name: label, exact: true });
  await expect(picker.getByRole('button')).toHaveCount(2);
  await expect(swatch('黑')).toHaveAttribute('aria-pressed', 'true');
  for (const [scheme, label] of [['black', '黑'], ['white', '白'], ['black', '黑'], ['white', '白']]) {
    await swatch(label).click();
    await expect(swatch(label)).toHaveAttribute('aria-pressed', 'true');
    await expect(picker.locator('[aria-pressed="true"]')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('data-scheme', scheme);
    expect(await page.evaluate(() => localStorage.getItem('starlynk-color-scheme'))).toBe(scheme);
    await expect(page.locator('.hero h1')).toHaveCSS('color', scheme === 'white' ? 'rgb(39, 49, 61)' : 'rgb(255, 255, 255)');
    await expect(page.locator('.page-background .ui-bg-01')).toHaveCount(0);
    await expect(page.locator('.page-background canvas')).toBeVisible();
    const ground = scheme === 'black' ? 'rgb(0, 0, 0)' : 'rgb(255, 255, 255)';
    await expect(page.locator('html')).toHaveCSS('background-color', ground);
    await expect(page.locator('.page-background')).toHaveCSS('background-color', ground);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', scheme === 'black' ? '#000000' : '#FFFFFF');
  }
  await page.reload();
  await expect(swatch('白')).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/component/bg-03');
  await expect(swatch('白')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.topbar')).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.95)');
  await expect(page.locator('.page-background canvas')).toBeVisible();
  await expect(page.locator('.detail-page')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.goto('/');
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(picker).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    const boxes = await page.locator('.brand, .site-search, .scheme-switcher').evaluateAll(elements => elements.map(el => ({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right})));
    expect(boxes[0].right).toBeLessThanOrEqual(boxes[1].left);
    expect(boxes[1].right).toBeLessThanOrEqual(boxes[2].left);
  }
  for (const legacy of ['pink', 'sky', 'sunset', 'invalid', '']) {
    await page.evaluate(value => localStorage.setItem('starlynk-color-scheme', value), legacy);
    await page.reload();
    await expect(swatch('黑')).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => localStorage.getItem('starlynk-color-scheme'))).toBe('black');
  }
});

test('目录和详情的组件色板独立于页面方案，背景局部色板仍可覆盖', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const purple = ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'];
  const colors = locator => locator.evaluate(el => Array.from({ length: 6 }, (_, i) =>
    getComputedStyle(el).getPropertyValue(`--color-${i + 1}`).trim()));
  const paint = locator => locator.evaluate(el => [el, ...el.querySelectorAll('*')].map(node => {
    const css = getComputedStyle(node);
    // Text intentionally follows the existing dark prop for readability.
    // Palette independence concerns the painted surfaces and color tokens.
    return [css.backgroundImage, css.backgroundColor, css.borderColor, css.filter];
  }));
  for (const route of ['/?q=card-10', '/component/card-10']) {
    await page.goto(route);
    const component = page.locator('.ui-card-10');
    if (route.startsWith('/?')) await page.locator('.card-stage').scrollIntoViewIfNeeded();
    await expect(component).toBeVisible();
    const original = await paint(component);
    const host = page.locator(route.startsWith('/?') ? '.card-stage' : '.detail-stage-inner');
    for (const label of ['黑', '白']) {
      await page.getByRole('group', { name: '配色方案' }).getByRole('button', { name: label, exact: true }).click();
      expect(await colors(page.locator('html'))).toEqual(purple);
      expect(await colors(host)).toEqual(purple);
      expect(await paint(component)).toEqual(original);
      expect(await component.evaluate(el => getComputedStyle(el).getPropertyValue('--outer-ink').trim()))
        .toBe(label === '黑' ? '#f5efff' : '#28303b');
    }
  }
  await page.goto('/component/bg-01');
  await page.getByRole('group', { name: '背景配色' }).getByRole('button', { name: '绿', exact: true }).click();
  const background = page.locator('.detail-stage-inner');
  await expect(background.locator('.mist-base > i').first()).toHaveCSS('background-color', 'rgb(224, 242, 191)');
  const original = await paint(background);
  for (const label of ['黑', '白']) {
    await page.getByRole('group', { name: '配色方案' }).getByRole('button', { name: label, exact: true }).click();
    expect(await colors(background)).toEqual(['#E0F2BF', '#B8DF8A', '#80BF9A', '#4A9B7D', '#286959', '#18483F']);
    expect(await paint(background)).toEqual(original);
  }
});

test('全站共用星空，二十种背景铺满舞台并支持静态预览', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?category=背景');
  await expect(page.locator('.component-card')).toHaveCount(20);
  await expect(page.locator('.page-background')).toHaveCSS('position', 'fixed');
  await expect(page.locator('.home-page')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(page.locator('video')).toHaveCount(0);
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  expect(await page.locator('.page-background').evaluate(el => ({top:el.getBoundingClientRect().top,height:el.getBoundingClientRect().height}))).toEqual({top:0,height:page.viewportSize().height});
  const fillsStage = async (stageSelector, backgroundSelector) => {
    await page.locator(stageSelector).scrollIntoViewIfNeeded();
    // Read both rectangles in one frame after route styles have settled.
    await expect.poll(() => page.evaluate(({stageSelector,backgroundSelector}) => {
      const stage=document.querySelector(stageSelector)?.getBoundingClientRect();
      const background=document.querySelector(backgroundSelector)?.getBoundingClientRect();
      return Boolean(stage && background && ['x','y','width','height'].every(key => Math.abs(stage[key]-background[key]) < .5));
    },{stageSelector,backgroundSelector})).toBeTruthy();
  };
  for (let i=1;i<=20;i++) {
    const id=`bg-${String(i).padStart(2,'0')}`;
    await fillsStage(`[data-component="${id}"] .card-stage`, `[data-component="${id}"] .ui-${id}`);
    await page.goto(`/component/${id}`);
    await fillsStage('.detail-stage', `.detail-stage .ui-${id}`);
    expect(await page.locator(`.detail-stage .ui-${id}`).evaluate(el => [...el.querySelectorAll('*')].every(child => getComputedStyle(child).animationName === 'none'))).toBeTruthy();
    if (i===5) expect(await page.locator('.rings i').first().evaluate(el => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0);
    await page.goto('/?category=背景');
  }
});


test('黑白星空均绘出稀疏星点和连续星链，减少动态时保持静止', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const sky = page.locator('.page-background canvas');
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const label of ['黑', '白']) {
      await page.getByRole('group', { name: '配色方案' }).getByRole('button', { name: label, exact: true }).click();
      await expect(sky).toHaveCSS('animation-name', 'none');
      await expect.poll(() => sky.evaluate(canvas => {
        const ctx = canvas.getContext('2d');
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let painted = 0, bright = 0;
        for (let i = 3; i < pixels.length; i += 4) {
          if (pixels[i] > 0) painted++;
          if (pixels[i] > 100) bright++;
        }
        // The middle of the first link must contain a stroke, not just endpoint dots.
        const link = ctx.getImageData(Math.floor(canvas.width * .07) - 2, Math.floor(canvas.height * .19) - 2, 5, 5).data;
        return painted > 800 && painted / (pixels.length / 4) < .05 && bright > 20 && link.some((value, i) => i % 4 === 3 && value > 0);
      })).toBeTruthy();
      const before = await sky.evaluate(canvas => canvas.toDataURL());
      await page.waitForTimeout(150);
      expect(await sky.evaluate(canvas => canvas.toDataURL())).toBe(before);
      await expect(page.locator('.page-background img, .page-background video')).toHaveCount(0);
    }
  }
  // Client-side navigation retains the same background layer on detail pages.
  await sky.evaluate(canvas => { canvas.dataset.retained = 'yes'; });
  await page.locator('.card-caption').first().scrollIntoViewIfNeeded();
  await page.locator('.card-caption').first().click();
  await expect(page).toHaveURL(/\/component\//);
  await expect(sky).toHaveAttribute('data-retained', 'yes');
  await expect(page.locator('.detail-page')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(sky).toHaveCSS('animation-name', 'starfield-drift');
});

test('存储不可用时仍以黑色启动并可切换白色', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('storage unavailable'); };
    Storage.prototype.setItem = () => { throw new Error('storage unavailable'); };
  });
  await page.goto('/component/card-10');
  await expect(page.locator('html')).toHaveAttribute('data-scheme', 'black');
  await page.evaluate(() => document.documentElement.removeAttribute('data-scheme'));
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
  await expect(page.locator('.topbar')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.93)');
  await expect(page.locator('.detail-page')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.getByRole('group', { name: '配色方案' }).getByRole('button', { name: '白', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-scheme', 'white');
  await expect(page.locator('.page-background canvas')).toBeVisible();
});
