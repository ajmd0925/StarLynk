// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { test as base, expect } from '@playwright/test';
import fs from 'node:fs';
const catalog = JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const btn = catalog.find(item => item.id === 'btn-01');
const test = base.extend({
  runtimeErrors: [async ({ page }, use) => {
    const errors=[]; page.on('pageerror',error=>errors.push(error.message));
    await use(errors); expect(errors).toEqual([]);
  }, { auto:true }],
});
test.beforeEach(async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.addInitScript(() => Object.defineProperty(navigator.clipboard,'writeText',{value:async text=>{window.__copiedText=text;}}));
});
const field = (page,name) => page.locator(`[data-prop="${name}"]`);
const copied = page => page.evaluate(()=>window.__copiedText);

test('exact tags intersect with q and category, clear independently, and support searchable more tags', async ({page},testInfo) => {
  await page.goto('/?category=按钮&q=btn-#catalog');
  await expect(page.locator('.component-card')).toHaveCount(52);
  await page.locator('[data-component="btn-01"] .card-tags').getByRole('link',{name:'#悬停',exact:true}).click();
  const expected = catalog.filter(item=>item.category==='按钮'&&item.tags.includes('悬停'));
  await expect(page.locator('.component-card')).toHaveCount(expected.length);
  expect(expected.length).toBeLessThan(52);
  let params=new URL(page.url()).searchParams;
  expect(params.get('q')).toBe('btn-'); expect(params.get('category')).toBe('按钮'); expect(params.get('tag')).toBe('悬停');
  await page.getByRole('button',{name:'清除标签 悬停',exact:true}).click();
  await expect(page.locator('.component-card')).toHaveCount(52);
  params=new URL(page.url()).searchParams;
  expect(params.has('tag')).toBe(false); expect(params.get('q')).toBe('btn-'); expect(params.get('category')).toBe('按钮');
  await page.getByRole('button',{name:'更多标签',exact:true}).click();
  await page.getByRole('textbox',{name:'查找标签',exact:true}).fill('光晕');
  await expect(page.locator('.tag-chips button')).toHaveCount(3); // all + one result + collapse
  await page.locator('.tag-chips').getByRole('button',{name:/#光晕/}).click();
  await expect(page.locator('.component-card')).toHaveCount(catalog.filter(item=>item.category==='按钮'&&item.tags.includes('光晕')).length);
  await page.getByRole('textbox',{name:'搜索组件名称或标签'}).fill('btn-01');
  await expect(page.locator('.component-card')).toHaveCount(1);
  expect(new URL(page.url()).searchParams.get('tag')).toBe('光晕');
  await page.getByRole('button',{name:'清空搜索',exact:true}).click();
  expect(new URL(page.url()).searchParams.get('tag')).toBe('光晕');
  await page.screenshot({path:testInfo.outputPath('discovery-tags.png')});
});

test('favorite card and detail stay synchronized, survive reload, filter via URL and update across tabs', async ({page}) => {
  await page.goto('/?q=btn-01#catalog');
  await page.getByRole('button',{name:`收藏${btn.name}`,exact:true}).click();
  await expect(page.getByRole('button',{name:`取消收藏${btn.name}`,exact:true})).toHaveAttribute('aria-pressed','true');
  await page.reload();
  await expect(page.getByRole('button',{name:`取消收藏${btn.name}`,exact:true})).toHaveAttribute('aria-pressed','true');
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('starlynk-favorites')))).toEqual(['btn-01']);
  await page.getByRole('button',{name:/只看收藏/}).click();
  expect(new URL(page.url()).searchParams.get('favorites')).toBe('1');
  await expect(page.locator('.component-card')).toHaveCount(1);
  await page.locator('.card-caption').click();
  await expect(page.getByRole('button',{name:`取消收藏${btn.name}`,exact:true})).toHaveAttribute('aria-pressed','true');
  const other=await page.context().newPage(); await other.goto('/?favorites=1#catalog');
  await expect(other.locator('.component-card')).toHaveCount(1);
  await page.getByRole('button',{name:`取消收藏${btn.name}`,exact:true}).click();
  await expect(other.locator('.component-card')).toHaveCount(0);
  await expect(other.locator('.empty-state')).toContainText('本机收藏');
  await page.getByRole('button',{name:`收藏${btn.name}`,exact:true}).click();
  await expect(other.locator('.component-card')).toHaveCount(1);
  await other.reload(); await expect(other.locator('.component-card')).toHaveCount(1); await other.close();
});

test('related links favor real tag overlap and detail tags navigate to catalog', async ({page}) => {
  await page.goto('/component/btn-01');
  const links=page.locator('.related-links > a'); await expect(links).toHaveCount(3);
  const ids=await links.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href').split('/').at(-1)));
  expect(ids).not.toEqual(['btn-02','btn-03','btn-04']); expect(ids).not.toContain('btn-01');
  const overlaps=id=>catalog.find(i=>i.id===id).tags.filter(tag=>btn.tags.includes(tag)).length;
  expect(ids.every(id=>overlaps(id)>0)).toBeTruthy();
  expect(overlaps(ids[0])).toBe(Math.max(...catalog.filter(i=>i.id!=='btn-01').map(i=>overlaps(i.id))));
  await expect(links.first().locator('.related-reason')).toContainText('共同标签');
  await page.locator('.detail-tags').getByRole('link',{name:'#悬停',exact:true}).click();
  await expect(page.locator('.component-card')).toHaveCount(catalog.filter(i=>i.tags.includes('悬停')).length);
});

test('text clearing, real callbacks, isolated instances, props docs and exports stay aligned', async ({page},testInfo) => {
  await page.goto('/component/btn-01');
  await expect(field(page,'children').locator('input')).toBeEnabled();
  await field(page,'children').locator('input').fill('两份灵感');
  await page.locator('.detail-stage button').click();
  await expect(page.locator('.callback-demo [role="status"]')).toContainText('已触发 onClick');
  await expect(page.locator('.callback-demo [role="status"]')).toContainText('click');
  await page.getByText('Props 文档 ·',{exact:false}).click();
  await expect(page.getByRole('table')).toContainText('onClick');
  await expect(page.getByRole('table')).toContainText('undefined');
  await page.getByRole('button',{name:'多实例',exact:true}).click();
  await expect(page.locator('.preview-instance')).toHaveCount(2);
  await expect(page.locator('.detail-stage button')).toHaveText(['两份灵感','两份灵感']);
  await page.locator('.preview-instance').nth(1).getByRole('button').click();
  await page.getByRole('button',{name:'清除记录',exact:true}).click();
  await expect(page.locator('.callback-demo [role="status"]')).toHaveText('等待交互…');
  await field(page,'children').getByRole('button',{name:'清空内容',exact:true}).click();
  await expect(field(page,'children').locator('input')).toHaveValue('');
  await expect(page.locator('.detail-stage button')).toHaveText(['','']);
  await page.getByRole('button',{name:'复制源码',exact:true}).click();
  const source=await copied(page); expect(source).toMatch(/children\s*=\s*""/); expect(source).toMatch(/onClick\s*=\s*undefined/); expect(source).not.toContain('已触发');
  await page.getByRole('button',{name:'复制提示词',exact:true}).click(); expect(await copied(page)).toContain('children = ""');
  await page.getByRole('button',{name:'重置参数',exact:true}).click();
  await expect(page.locator('.detail-stage button')).toHaveText(['开始使用','开始使用']);
  const desktopCells=await page.locator('.preview-instance').evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().width));
  expect(desktopCells.every(width=>width>400)).toBe(true);
  await page.setViewportSize({width:375,height:812});
  const mobileCells=await page.locator('.preview-instance').evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().width));
  expect(mobileCells.every(width=>width>280)).toBe(true);
  await page.getByRole('button',{name:'白',exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.locator('.preview-panel').screenshot({path:testInfo.outputPath('props-mobile-white.png')});
  await page.goto('/component/int-01');
  await expect(page.locator('.preview-instance')).toHaveCount(0);
  await expect(page.locator('.callback-demo [role="status"]')).toHaveText('等待交互…');
  await page.getByRole('button',{name:'多实例',exact:true}).click();
  await page.locator('.preview-instance').first().getByRole('switch').click();
  await expect(page.locator('.preview-instance').first().getByRole('switch')).toHaveAttribute('aria-checked','true');
  await expect(page.locator('.preview-instance').nth(1).getByRole('switch')).toHaveAttribute('aria-checked','false');
  await expect(page.locator('.callback-demo [role="status"]')).toContainText('[true]');
});

test('numeric extrema and empty arrays update preview, validation, prompt and optional selection', async ({page},testInfo) => {
  await page.goto('/component/txt-04');
  const value=field(page,'value');
  await value.getByRole('button',{name:/最大/}).click();
  await expect(value.locator('input')).toHaveValue('624');
  await expect(page.locator('.detail-stage strong')).toHaveText('624');
  await value.getByRole('button',{name:/最小/}).click(); await expect(page.locator('.detail-stage strong')).toHaveText('0');
  await value.getByRole('button',{name:/中间/}).click(); await expect(page.locator('.detail-stage strong')).toHaveText('312');
  await page.getByRole('button',{name:'复制提示词',exact:true}).click(); expect(await copied(page)).toContain('value = 312');
  await field(page,'duration').locator('input').fill('0'); await expect(field(page,'duration').getByRole('alert')).toContainText('最小值');
  await field(page,'duration').getByRole('button',{name:/默认/}).click(); await expect(field(page,'duration').getByRole('alert')).toHaveCount(0);
  await page.goto('/component/load-01');
  await field(page,'size').getByRole('button',{name:/最大/}).click();
  await expect(page.locator('.detail-stage .ui-load-01 [role="status"]')).toHaveCSS('width','240px');
  await page.getByRole('button',{name:'复制源码',exact:true}).click(); expect(await copied(page)).toMatch(/size\s*=\s*240/);
  await page.locator('.preview-panel').screenshot({path:testInfo.outputPath('props-extreme-black.png')});
  await page.goto('/component/cmp-03');
  await field(page,'value').getByRole('checkbox').check();
  await field(page,'value').locator('select').selectOption('源码');
  await page.locator('.detail-stage').getByRole('radio',{name:'提示词',exact:true}).click();
  await expect(page.locator('.callback-demo [role="status"]')).toContainText('提示词');
  await expect(page.locator('.detail-stage').getByRole('radio',{name:'源码',exact:true})).toHaveAttribute('aria-checked','true');
  await field(page,'value').getByRole('button',{name:'取消固定',exact:true}).click(); await expect(field(page,'value').getByRole('checkbox')).not.toBeChecked();
  await field(page,'options').getByRole('button',{name:'空数组',exact:true}).click();
  await expect(page.locator('.detail-stage').getByRole('radio')).toHaveCount(0);
  await expect(field(page,'options').locator('textarea')).toHaveValue('[]');
  await page.getByRole('button',{name:'复制提示词',exact:true}).click(); expect(await copied(page)).toContain('options = []');
  await field(page,'options').locator('textarea').fill('[{}]'); await expect(field(page,'options').getByRole('alert')).toBeVisible();
  await expect(page.locator('.detail-stage').getByRole('radio')).toHaveCount(0);
  await page.getByRole('button',{name:'重置参数',exact:true}).click(); await expect(page.locator('.detail-stage').getByRole('radio')).toHaveCount(3);
});


test('every supported array has a working empty demo, including optional arrays', async ({page}) => {
  for (const [id,name] of [['txt-05','words'],['txt-12','lines'],['txt-13','lines'],['cmp-01','suggestions'],['cmp-03','options'],['cmp-04','steps'],['cmp-05','value'],['card-10','names'],['int-15','moods'],['int-16','names'],['cmp-06','rows'],['cmp-13','options']]) {
    await page.goto(`/component/${id}`);
    const control=field(page,name); await expect(control.locator('textarea')).toBeAttached();
    const enable=control.getByRole('checkbox'); if(await enable.count())await enable.check();
    await control.getByRole('button',{name:'空数组',exact:true}).click();
    await expect(control.locator('textarea')).toHaveValue('[]');
    await expect(page.locator(`.detail-stage .ui-${id}`)).toBeVisible();
    await expect(control.getByRole('alert')).toHaveCount(0);
  }
});

test('background instances fill both cells, preserve shared palette knobs and return to full single preview', async ({page}) => {
  await page.goto('/component/bg-01');
  await expect(field(page,'palette').locator('select')).toBeEnabled();
  await page.getByRole('button',{name:'多实例',exact:true}).click();
  await expect(page.locator('.preview-instance .ui-bg-01')).toHaveCount(2);
  await field(page,'palette').locator('select').selectOption('青');
  const widths=await page.locator('.preview-instance').evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().width));
  expect(widths.every(width=>width>400)).toBe(true);
  const colors=await page.locator('.preview-instance .ui-bg-01').evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).getPropertyValue('--color-1')));
  expect(colors).toEqual(['#BDF5FA','#BDF5FA']);
  await page.getByRole('button',{name:'多实例 · 2',exact:true}).click();
  await expect(page.locator('.preview-instance')).toHaveCount(0);
  await expect(page.locator('.detail-stage-inner > .ui-bg-01')).toBeVisible();
});
