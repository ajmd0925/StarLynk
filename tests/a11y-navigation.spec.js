import { test, expect } from '@playwright/test';

const nextPaint = page => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));

for (const scheme of ['black', 'white']) {
  for (const width of [1440, 360]) {
    test(`keyboard focus and skip link: ${scheme}, ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 850 });
      await page.addInitScript(value => localStorage.setItem('starlynk-color-scheme', value), scheme);
      for (const route of ['/', '/component/btn-01', '/missing-page', '/component/missing']) {
        await page.goto(route);
        await nextPaint(page);
        const skip = page.getByRole('link', { name: '跳到主要内容', exact: true });
        expect((await skip.boundingBox()).y).toBeLessThan(0);
        await page.keyboard.press('Tab');
        await expect(skip).toBeFocused();
        const bounds = await skip.boundingBox();
        expect(bounds.x).toBeGreaterThanOrEqual(0);
        expect(bounds.y).toBeGreaterThanOrEqual(0);
        expect(await skip.evaluate(el => {
          const style = getComputedStyle(el);
          return Number(style.zIndex) > Number(getComputedStyle(document.querySelector('.topbar')).zIndex)
            && style.color === getComputedStyle(document.body).color
            && style.color !== style.backgroundColor;
        })).toBeTruthy();
        await page.keyboard.press('Enter');
        await nextPaint(page);
        await expect(page.locator('main')).toBeFocused();
        await expect(page.locator('main')).toHaveAttribute('id', 'main-content');
        expect(new URL(page.url()).hash).toBe('');
        expect(await page.locator('main h1').evaluate(el => el.getBoundingClientRect().top >= document.querySelector('.topbar').getBoundingClientRect().bottom)).toBeTruthy();
      }
      await page.goto('/');
      await page.keyboard.press('Tab'); // Skip link.
      await page.keyboard.press('Tab'); // Brand.
      await page.keyboard.press('Tab'); // Search input.
      await expect(page.getByRole('textbox', { name: '搜索组件名称或标签' })).toBeFocused();
      expect(await page.locator('.site-search').evaluate(el => {
        const style = getComputedStyle(el);
        return style.outlineStyle === 'solid' && style.outlineWidth === '2px' && style.outlineOffset === '5px'
          && style.outlineColor === getComputedStyle(el.querySelector('input')).color;
      })).toBeTruthy();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
      if (width === 360) await expect(page.locator('.site-search')).toHaveCSS('flex-grow', '1');
    });
  }
}

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`catalog navigation arrives immediately: ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    const expectCatalog = async () => {
      await nextPaint(page);
      const offset = await page.locator('#catalog').evaluate(el => {
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop);
        return { top: el.getBoundingClientRect().top, expected: padding + margin, padding };
      });
      expect(offset.padding).toBe(95);
      expect(Math.abs(offset.top - offset.expected)).toBeLessThanOrEqual(2);
    };
    await page.goto('/#catalog');
    await expectCatalog();
    // A second category click keeps the same hash and must still return immediately.
    for (const category of ['按钮', '文字']) {
      await page.locator('.category-guide-list a').filter({ has: page.getByRole('heading', { name: category, exact: true }) }).click();
      await expectCatalog();
    }
    await page.locator('.site-footer').scrollIntoViewIfNeeded();
    await page.getByRole('textbox', { name: '搜索组件名称或标签' }).fill('txt-01');
    await expectCatalog();
    // Skipping from an existing hash must not trigger ScrollToHash back to the catalog.
    const skip = page.getByRole('link', { name: '跳到主要内容', exact: true });
    await skip.focus();
    await page.keyboard.press('Enter');
    await nextPaint(page);
    await expect(page.locator('main')).toBeFocused();
    expect(new URL(page.url()).hash).toBe('#catalog');
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.goto('/component/btn-01');
    await page.getByRole('link', { name: '返回组件库', exact: true }).click();
    await expectCatalog();
  });
}
