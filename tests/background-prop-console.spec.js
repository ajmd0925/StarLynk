import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';

const palettes = ['紫', '青', '暖', '绿', '墨', '银'];
const evidenceRoot = process.env.STARLYNK_PHASE6_EVIDENCE;
test.use({ viewport: { width: 1440, height: 1200 } });
const field = (page, name) => page.locator(`[data-prop="${name}"]`).locator('input,select').first();
const animations = root => root.evaluate(el => el.getAnimations({ subtree: true }).map(a => ({
  name: a.animationName, duration: a.effect.getTiming().duration, currentTime: a.currentTime, state: a.playState,
})));
// Sample the same elapsed time after each restart. Only the capture clock is
// held; separate assertions below verify real playback and CSS pause behavior.
async function capture(page, root, file, testInfo) {
  await page.evaluate(() => {
    const panel = document.querySelector('.preview-panel');
    window.scrollBy(0, panel.getBoundingClientRect().top - 90);
    document.activeElement?.blur();
  });
  await root.evaluate(el => el.getAnimations({ subtree: true }).forEach(a => { a.currentTime = 1200; a.playbackRate = 0; }));
  const target = evidenceRoot ? path.join(evidenceRoot, 'screenshots', file) : testInfo.outputPath(file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await page.locator('.preview-panel').screenshot({ path: target });
  await root.evaluate(el => el.getAnimations({ subtree: true }).forEach(a => { a.playbackRate = 1; }));
}

for (const id of ['bg-07', 'bg-01']) {
  test(`${id}: 配色、速度、暂停、强度和重置同步预览及导出`, async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      Object.defineProperty(navigator.clipboard, 'writeText', { value: async text => { window.__copiedText = text; } });
    });
    await page.goto(`/component/${id}`);
    const root = page.locator(`.detail-stage-inner > .ui-${id}`);
    const picker = page.getByRole('group', { name: '背景配色', exact: true });
    await expect(page.locator('.prop-field')).toHaveCount(4);
    await expect(field(page, 'palette')).toHaveValue('紫');
    await expect(field(page, 'speed')).toHaveValue('1');
    await expect(field(page, 'intensity')).toHaveValue('1');
    await expect(field(page, 'paused')).not.toBeChecked();
    await expect(root).toBeVisible();
    const defaults = await animations(root);
    expect(defaults.length).toBeGreaterThan(0);
    expect(defaults.every(a => a.duration >= 2500 && a.duration <= 6000)).toBeTruthy();
    await capture(page, root, `${id}-default.png`, testInfo);

    await root.evaluate(el => { el.dataset.proofMounted = 'original'; });
    await field(page, 'speed').fill('3');
    await expect(root).not.toHaveAttribute('data-proof-mounted', 'original');
    const fast = await animations(root);
    fast.forEach((a, i) => expect(a.duration).toBeCloseTo(defaults[i].duration / 3, 2));
    await capture(page, root, `${id}-speed.png`, testInfo);
    const movingBefore = await animations(root);
    await page.waitForTimeout(550);
    const movingAfter = await animations(root);
    expect(movingAfter[0].currentTime - movingBefore[0].currentTime).toBeGreaterThan(450);

    await field(page, 'paused').check();
    await expect(root).toHaveAttribute('data-paused', 'true');
    await page.waitForTimeout(100);
    const pausedBefore = await animations(root);
    expect(pausedBefore.every(a => a.state === 'paused')).toBeTruthy();
    const frozenFirst = await page.locator('.detail-stage-inner').screenshot();
    await page.waitForTimeout(550);
    const frozenSecond = await page.locator('.detail-stage-inner').screenshot();
    const pausedAfter = await animations(root);
    expect(pausedAfter.map(a => a.currentTime)).toEqual(pausedBefore.map(a => a.currentTime));
    expect(frozenSecond.equals(frozenFirst)).toBeTruthy();
    const screenshotPath = evidenceRoot ? path.join(evidenceRoot, 'screenshots', `${id}-paused.png`) : testInfo.outputPath(`${id}-paused.png`);
    await page.locator('.preview-panel').screenshot({ path: screenshotPath });

    // Console -> swatch and root variables, then swatch -> console and export.
    await field(page, 'palette').selectOption('青');
    await expect(picker.getByRole('button', { name: '青', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await picker.getByRole('button', { name: '绿', exact: true }).click();
    await expect(field(page, 'palette')).toHaveValue('绿');
    await expect(picker.getByRole('button', { name: '绿', exact: true })).toHaveAttribute('aria-pressed', 'true');
    expect(await root.evaluate(el => getComputedStyle(el).getPropertyValue('--color-1'))).toBe('#E0F2BF');
    expect(await page.locator('.detail-stage-inner').evaluate(el => getComputedStyle(el).getPropertyValue('--color-1'))).toBe('#E0F2BF');
    await capture(page, root, `${id}-palette.png`, testInfo);
    await field(page, 'intensity').fill('0.4');
    expect(await root.evaluate(el => getComputedStyle(el).getPropertyValue('--bg-intensity'))).toBe('0.4');
    await capture(page, root, `${id}-intensity.png`, testInfo);
    await page.getByRole('button', { name: '复制提示词', exact: true }).click();
    const prompt = await page.evaluate(() => window.__copiedText);
    for (const line of ['palette = "绿"', 'speed = 3', 'intensity = 0.4', 'paused = true']) expect(prompt).toContain(line);
    await page.getByRole('button', { name: '复制源码', exact: true }).click();
    const source = await page.evaluate(() => window.__copiedText);
    expect(source).toContain('palette = "绿"');
    expect(source).toContain('speed = 3');
    expect(source).toContain('const SL_BG_PALETTES');
    expect(source).not.toContain('../data/');

    await page.getByRole('button', { name: '重置参数与配色', exact: true }).click();
    await expect(field(page, 'palette')).toHaveValue('紫');
    await expect(field(page, 'speed')).toHaveValue('1');
    await expect(field(page, 'intensity')).toHaveValue('1');
    await expect(field(page, 'paused')).not.toBeChecked();
    await expect(picker.getByRole('button', { name: '紫', exact: true })).toHaveAttribute('aria-pressed', 'true');
    expect(await root.evaluate(el => getComputedStyle(el).getPropertyValue('--color-1'))).toBe('#FCAEFB');
    const reset = await animations(root);
    expect(reset.map(a => a.duration)).toEqual(defaults.map(a => a.duration));
    expect(reset.every(a => a.state === 'running')).toBeTruthy();
    await capture(page, root, `${id}-reset.png`, testInfo);
    expect(errors).toEqual([]);
    if (evidenceRoot) await fs.writeFile(path.join(evidenceRoot, 'logs', `${id}-interaction.json`), JSON.stringify({ id, controls: ['palette','speed','intensity','paused'], defaults, fast, movingBefore, movingAfter, pausedBefore, pausedAfter, frozenPixelsIdentical: true, reset, exportValues: {palette:'绿',speed:3,intensity:.4,paused:true}, resetValues: {palette:'紫',speed:1,intensity:1,paused:false}, errors }, null, 2));
  });
}

test('源码加载期间选择的色板保留到控制台就绪，重置恢复默认', async ({ page }) => {
  let release;
  const sourceGate = new Promise(resolve => { release = resolve; });
  await page.route(url => url.pathname.endsWith('/src/library/bg-07.jsx') && url.searchParams.has('raw'), async route => {
    await sourceGate;
    await route.continue();
  });
  await page.goto('/component/bg-07', { waitUntil: 'domcontentloaded' });
  const picker = page.getByRole('group', { name: '背景配色', exact: true });
  await expect(page.getByRole('status', { name: '参数加载中' })).toBeVisible();
  await picker.getByRole('button', { name: '绿', exact: true }).click();
  await expect(picker.getByRole('button', { name: '绿', exact: true })).toHaveAttribute('aria-pressed', 'true');
  release();
  await expect(field(page, 'palette')).toHaveValue('绿');
  await expect(field(page, 'speed')).toHaveValue('1');
  expect(await page.locator('.detail-stage-inner > .ui-bg-07').evaluate(el => getComputedStyle(el).getPropertyValue('--color-1'))).toBe('#E0F2BF');
  await page.getByRole('button', { name: '重置参数与配色', exact: true }).click();
  await expect(field(page, 'palette')).toHaveValue('紫');
});

test('全部背景与 load-06…45 的速度真实缩放每个循环，暂停冻结全部节点', async ({ page }) => {
  const summary = [];
  for (const [prefix, start, end] of [['bg',1,20],['load',6,45]]) {
    for (let n = start; n <= end; n++) {
      const id = `${prefix}-${String(n).padStart(2,'0')}`;
      await page.goto(`/component/${id}`);
      const root = page.locator(`.detail-stage-inner > .ui-${id}`);
      await expect(field(page, 'speed')).toHaveValue('1');
      await expect(root).toBeVisible();
      if (prefix === 'bg') {
        await expect(page.locator('.prop-field')).toHaveCount(4);
        await expect(field(page,'palette')).toHaveValue(palettes[(n-1)%6]);
        await expect(page.getByRole('group', {name:'背景配色',exact:true}).getByRole('button',{name:palettes[(n-1)%6],exact:true})).toHaveAttribute('aria-pressed','true');
      }
      const normal = await animations(root);
      expect(normal.length, id).toBeGreaterThan(0);
      expect(normal.every(a=>a.duration>0 && Number.isFinite(a.duration)), id).toBeTruthy();
      await root.evaluate(el=>{el.dataset.proofMounted='original';});
      await field(page,'speed').fill('0.3');
      await expect(root).not.toHaveAttribute('data-proof-mounted','original');
      const slow = await animations(root);
      expect(slow.length, id).toBe(normal.length);
      slow.forEach((a,i)=>expect(a.duration,id).toBeCloseTo(normal[i].duration/.3,1));
      await field(page,'paused').check();
      await expect(root).toHaveAttribute('data-paused','true');
      const stopped = await animations(root);
      expect(stopped.every(a=>a.state==='paused'),id).toBeTruthy();
      summary.push({id, controls:await page.locator('.prop-field').count(), normal, slow, paused:stopped.every(a=>a.state==='paused')});
    }
  }
  if(evidenceRoot) await fs.writeFile(path.join(evidenceRoot,'logs','all-motion-runtime.json'),JSON.stringify(summary,null,2));
});
