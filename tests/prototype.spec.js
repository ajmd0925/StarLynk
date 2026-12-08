import { createLiveExport, getPropConsoleModel } from '../src/utils/propConsole.js';
import { rewriteBackgroundSource, rewriteBackgroundPrompt } from '../src/utils/backgroundPaletteText.js';
import { backgroundPalettes } from '../src/data/backgroundPalettes.js';
import { expectExportContract } from './helpers/export-contract.js';
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));

test('首页：300 个实时预览、分类、搜索与移动布局', async ({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  await expect(page.locator('.component-card')).toHaveCount(300);
  await expect(page.locator('h1')).toHaveText('星光落于按键之上，');
  await expect(page.locator('.hero-subtitle')).toHaveText('链路承载每一次相逢。');
  await expect(page.locator('.welcome-pill')).toHaveText('欢迎 ｜ 浏览组件，复制即可使用');
  await expect(page.locator('video')).toHaveCount(0);
  await page.screenshot({path:'.playwright/home-desktop.png'});
  for(const category of ['按钮','文字','背景','卡片','加载','交互','组件']){
    await page.getByRole('navigation',{name:'组件分类'}).getByRole('button',{name:category,exact:true}).click();
    await expect(page.locator('.component-card')).toHaveCount(catalog.filter(item=>item.category===category).length);
  }
  await page.getByRole('navigation',{name:'组件分类'}).getByRole('button',{name:'全部'}).click();
  await page.locator('#catalog').scrollIntoViewIfNeeded();
  await page.screenshot({path:'.playwright/catalog-desktop.png'});
  const search=page.getByRole('textbox',{name:'搜索组件名称或标签'});
  await search.fill('晨光按压');await expect(page.locator('.component-card')).toHaveCount(1);
  await expect(page.locator('.card-caption h3')).toHaveText('晨光按压');
  await search.fill('点阵起伏');await expect(page.locator('.component-card')).toHaveCount(1);
  await expect(page.locator('.card-caption h3')).toHaveText('点阵起伏');
  await search.fill('不存在的组件');await expect(page.locator('.empty-state')).toBeVisible();
  await page.getByRole('button',{name:'查看全部组件'}).click();
  await expect(page.locator('.component-card')).toHaveCount(300);
  // Scroll all previews into view, including their one-time entrance animations.
  for(const card of await page.locator('.component-card').all())await card.scrollIntoViewIfNeeded();
  await page.setViewportSize({width:390,height:844});await page.goto('/');
  await page.screenshot({path:'.playwright/home-mobile.png'});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await page.locator('#catalog').scrollIntoViewIfNeeded();
  await page.screenshot({path:'.playwright/catalog-mobile.png'});
  expect(errors).toEqual([]);
});

test('300 个详情：正确的源码、提示词、重播、舞台与许可',async({page})=>{
  test.setTimeout(480000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:1440,height:1000});
  for(const item of catalog){
    await page.goto(`/component/${item.id}`);
    await expect(page.locator('.detail-heading h1')).toHaveText(item.name+'。');
    await expect(page.locator(`.detail-stage .ui-${item.id}`)).toBeVisible();
    await expect(page.locator('.detail-stage')).toHaveClass(item.category==='背景'?/stage-background/:/stage-dark/);
    await expect(page.locator('.license-line')).toContainText('MIT 许可 · 本站原创');
    await page.getByRole('button',{name:'复制提示词',exact:true}).click();
    await expect(page.getByRole('button',{name:'提示词已复制'})).toBeVisible();
    const raw=fs.readFileSync(`src/library/${item.id}.jsx`,'utf8'),model=getPropConsoleModel(raw,item.id);
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(createLiveExport({source:raw,item,model,knobValues:model.defaults,dark:item.category!=='背景',prompt:item.category==='背景'?rewriteBackgroundPrompt(item.prompt,backgroundPalettes[(Number(item.id.split('-')[1])-1)%backgroundPalettes.length]):item.prompt}).generatedPrompt);
    await page.getByRole('button',{name:'复制源码',exact:true}).click();
    await expect(page.getByRole('button',{name:'JSX 已复制'})).toBeVisible();
    expectExportContract(await page.evaluate(()=>navigator.clipboard.readText()),fs.readFileSync(`src/library/${item.id}.jsx`,'utf8'),item,item.category==='背景'?{paletteRewriter:s=>rewriteBackgroundSource(s,backgroundPalettes[(Number(item.id.split('-')[1])-1)%backgroundPalettes.length])}:undefined);
    await page.getByRole('button',{name:'浅色舞台'}).click();
    await expect(page.locator('.detail-stage')).toHaveClass(/stage-light/);
    await page.getByRole('button',{name:'深色舞台'}).click();
    await expect(page.locator('.detail-stage')).toHaveClass(/stage-dark/);
    await page.getByRole('button',{name:'重新播放'}).click();
  }
  await page.goto('/component/card-01');
  await page.screenshot({path:'.playwright/detail-desktop.png'});
  await page.getByRole('button',{name:'浅色舞台'}).click();
  await page.screenshot({path:'.playwright/detail-light.png'});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:'.playwright/detail-mobile.png'});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  expect(errors).toEqual([]);
});

test('键盘交互、状态、通知和减少动态效果',async({page})=>{
  await page.goto('/component/int-01');const toggle=page.getByRole('switch');await toggle.focus();await page.keyboard.press('Space');await expect(toggle).toBeChecked();
  await page.goto('/component/int-04');const slider=page.getByRole('slider');await slider.focus();await page.keyboard.press('ArrowRight');await expect(slider).toHaveValue('66');
  await page.goto('/component/int-05');await page.getByRole('button',{name:'可以用于商业项目吗'}).click();await expect(page.getByRole('button',{name:'可以用于商业项目吗'})).toHaveAttribute('aria-expanded','true');await expect(page.getByRole('button',{name:'如何复制源码'})).toHaveAttribute('aria-expanded','false');
  await page.goto('/component/cmp-01');const combo=page.getByRole('combobox',{name:'搜索组件或标签',exact:true});await combo.focus();await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await expect(combo).toHaveValue('扫光标题');await expect(page.getByRole('listbox')).toHaveCount(0);await combo.fill('不存在');await expect(page.getByText('没有匹配的建议')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('listbox')).toHaveCount(0);
  await page.goto('/component/cmp-03');await page.getByRole('radio',{name:'预览',exact:true}).focus();await page.keyboard.press('ArrowRight');await expect(page.getByRole('radio',{name:'提示词',exact:true})).toBeChecked();
  await page.goto('/component/cmp-04');await page.getByRole('button',{name:'4 使用'}).click();await expect(page.getByRole('button',{name:'4 使用'})).toHaveAttribute('aria-current','step');
  await page.goto('/component/cmp-05');const input=page.getByRole('textbox',{name:'添加标签'});await input.fill('原创');await input.press('Enter');await expect(page.getByRole('button',{name:'删除原创'})).toBeVisible();await input.fill('原创');await input.press('Enter');await expect(page.getByRole('button',{name:'删除原创'})).toHaveCount(1);await input.press('Backspace');await expect(page.getByRole('button',{name:'删除原创'})).toHaveCount(0);
  await page.goto('/component/cmp-02');await expect(page.locator('.toast.shown')).toBeVisible();await page.getByRole('button',{name:'关闭通知'}).click();await expect(page.locator('.toast')).not.toHaveClass(/shown/);await page.getByRole('button',{name:'显示通知'}).click();await expect(page.locator('.toast.shown')).toBeVisible();
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  expect(await page.locator('.page-background canvas').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
  await page.goto('/component/txt-04');await expect(page.locator('.count strong')).toHaveText('300');
  await page.goto('/component/load-05');await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','65');
});
