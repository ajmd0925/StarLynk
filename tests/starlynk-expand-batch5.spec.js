import { createLiveExport, getPropConsoleModel } from '../src/utils/propConsole.js';
import { expectExportContract } from './helpers/export-contract.js';
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const ids=Array.from({length:24},(_,i)=>`cmp-${i+21}`);
test.beforeEach(async({page})=>page.setDefaultTimeout(7000));
const totals={bg:20,btn:50,txt:48,card:48,load:45,int:45,cmp:44};
async function open(page,id){
  await page.goto('/component/'+id);
  await page.addStyleTag({content:'.detail-stage{height:250px!important}.detail-stage-inner{width:100%!important;height:100%!important}.stage-note,.stage-coordinate{display:none!important}'});
  const root=page.locator('.detail-stage .ui-'+id);await expect(root).toBeVisible();return root;
}
async function fits(root){
  return root.evaluate(el=>{const b=el.firstElementChild.getBoundingClientRect(),s=el.closest('.detail-stage').getBoundingClientRect();return b.left>=s.left-1&&b.right<=s.right+1&&b.top>=s.top-1&&b.bottom<=s.bottom+1;});
}

test('300 records exactly match the library',()=>{
  const files=fs.readdirSync('src/library').filter(x=>x.endsWith('.jsx')).sort();
  expect(catalog).toHaveLength(300);expect(new Set(catalog.map(x=>x.id)).size).toBe(300);
  expect(files).toEqual(catalog.map(x=>x.id+'.jsx').sort());
  for(const [prefix,total] of Object.entries(totals))expect(catalog.filter(x=>x.id.startsWith(prefix+'-'))).toHaveLength(total);
  for(const id of ids){const item=catalog.find(x=>x.id===id);expect(item.category).toBe('组件');expect(item.description).toContain('灵感来自交互类型：');expect(item.description).toContain('非复刻');expect(fs.readFileSync(`src/library/${id}.jsx`,'utf8').split('\n')[0]).toBe('// MIT · Copyright (c) 2026 StarLynk · 本站原创');}
});

test('all 300 interleave without holes, category totals/search work, previews load near view',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');
  await expect(page.locator('.component-card')).toHaveCount(300);
  await expect(page.locator('.hero h1')).toHaveText('星光落于按键之上，');
  await expect(page.locator('.hero-subtitle')).toHaveText('链路承载每一次相逢。');
  await expect(page.locator('.footer-license')).toContainText('300 个原创组件');
  await expect(page.getByRole('navigation',{name:'组件分类'}).getByRole('button',{name:/全部\s*300/})).toBeVisible();
  const order=await page.evaluate(async()=>{const {displayCatalog}=await import('/src/data/catalog.js');return displayCatalog.map(x=>x.id);});
  expect(order).toHaveLength(300);expect(new Set(order).size).toBe(300);expect(order.slice(0,7)).toEqual(['btn-01','txt-01','bg-01','card-01','load-01','int-01','cmp-01']);expect(order.at(-1)).toBe('btn-50');
  expect(await page.locator('.card-stage-inner > div').count()).toBeLessThan(40);
  const sourceRequests=await page.evaluate(()=>performance.getEntriesByType('resource').filter(x=>/library\/.*\?raw/.test(x.name)).length);expect(sourceRequests).toBe(0);
  for(const [category,count] of [['按钮',50],['文字',48],['背景',20],['卡片',48],['加载',45],['交互',45],['组件',44]]){
    await page.getByRole('navigation',{name:'组件分类'}).getByRole('button',{name:category,exact:true}).click();await expect(page.locator('.component-card')).toHaveCount(count);
  }
  await page.getByRole('navigation',{name:'组件分类'}).getByRole('button',{name:/全部\s*300/}).click();
  const tail=page.locator('[data-component="cmp-44"]');await tail.scrollIntoViewIfNeeded();await expect(tail.locator('.ui-cmp-44')).toBeVisible();
  await page.getByRole('textbox',{name:'搜索组件名称或标签'}).fill('cmp-44');await expect(page.locator('.component-card')).toHaveCount(1);await expect(page.locator('.card-caption h3')).toHaveText('星光发车检查');
  expect(errors).toEqual([]);
});

test('24 new composites fit narrow stages, retint, copy exact source, replay and reduce motion',async({page})=>{
  test.setTimeout(240000);await page.setViewportSize({width:360,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));fs.mkdirSync('.playwright/starlynk-batch5/previews',{recursive:true});
  for(const id of ids){
    const r=await open(page,id);expect(await fits(r),id+' fits narrow 250px stage').toBeTruthy();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' page fits').toBeTruthy();
    const paints=[];for(const name of ['黑','白']){await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name,exact:true}).click();paints.push(await r.evaluate(el => Array.from({ length: 6 }, (_, i) => getComputedStyle(el).getPropertyValue(`--color-${i + 1}`).trim()).join('|')));}
    expect(new Set(paints).size,id+' preserves product colors in both page schemes').toBe(1);
    await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:'黑',exact:true}).click();
    await page.locator('.detail-stage').screenshot({path:`.playwright/starlynk-batch5/previews/${id}.png`});
    await page.getByRole('button',{name:'深色舞台',exact:true}).click();await expect(r).toHaveAttribute('data-dark','true');
    await page.locator('.detail-stage').screenshot({path:`.playwright/starlynk-batch5/previews/${id}-dark.png`});
    await page.getByRole('button',{name:'复制源码',exact:true}).click();await expect(page.getByRole('button',{name:'JSX 已复制'})).toBeVisible();expectExportContract(await page.evaluate(()=>navigator.clipboard.readText()),fs.readFileSync(`src/library/${id}.jsx`,'utf8'),catalog.find(x=>x.id===id));
    await page.getByRole('button',{name:'复制提示词',exact:true}).click();const promptItem=catalog.find(x=>x.id===id),raw=fs.readFileSync(`src/library/${id}.jsx`,'utf8'),model=getPropConsoleModel(raw,id);expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(createLiveExport({source:raw,item:promptItem,model,knobValues:model.defaults,dark:true}).generatedPrompt);
    await page.emulateMedia({reducedMotion:'reduce'});
    expect(await r.evaluate(el=>el.getAnimations({subtree:true}).length),id+' has no reduced animation').toBe(0);
    expect(await r.evaluate(el=>[el,...el.querySelectorAll('*')].every(n=>['','::before','::after'].every(p=>{const s=getComputedStyle(n,p||null);return s.animationName==='none'&&s.transitionDuration.split(',').every(d=>parseFloat(d)===0);}))),id+' no reduced transition').toBeTruthy();
    await r.evaluate(el=>el.dataset.oldMount='true');await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(r).not.toHaveAttribute('data-old-mount');
    await page.emulateMedia({reducedMotion:'no-preference'});
  }
  expect(errors).toEqual([]);
});

test('every composite changes real state with boundaries, keyboard operations and reset',async({page})=>{
  test.setTimeout(180000);await page.setViewportSize({width:360,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  let r=await open(page,'cmp-21');await r.getByRole('button',{name:'下移把星光装进口袋'}).focus();await page.keyboard.press('Enter');await expect(r.locator('li').first()).toContainText('收集窗边的颜色');await expect(r.getByRole('button',{name:'上移收集窗边的颜色'})).toBeDisabled();
  r=await open(page,'cmp-22');await r.getByRole('button',{name:'一定要一次完成吗？'}).click();await expect(r.locator('[aria-expanded=true]')).toHaveCount(2);await r.getByRole('button',{name:'可以分享给朋友吗？'}).click();expect(await fits(r)).toBeTruthy();await r.getByRole('button',{name:'全部收起'}).click();await expect(r.locator('[aria-expanded=true]')).toHaveCount(0);
  r=await open(page,'cmp-23');await r.getByRole('button',{name:/光影/}).click();await r.getByRole('button',{name:/窗边光斑/}).click();await expect(r.locator('[role=status]')).toContainText('点击上方路径');await r.getByRole('button',{name:'星图',exact:true}).click();await expect(r.locator('[role=status]')).toContainText('当前位置：星图');
  r=await open(page,'cmp-24');for(let i=0;i<4;i++)await r.getByRole('button',{name:'增加文字'}).click();await expect(r.getByRole('button',{name:'增加声音'})).toBeDisabled();await expect(r.locator('[role=status]')).toHaveText('已分配 10 / 10');await r.getByRole('button',{name:'重新分配'}).click();await expect(r.locator('[role=status]')).toHaveText('已分配 6 / 10');
  r=await open(page,'cmp-25');await r.getByRole('button',{name:'收藏',exact:true}).click();await r.getByRole('button',{name:'下一张明信片'}).click();await expect(r.getByRole('heading')).toHaveText('午后小巷');await expect(r.getByRole('button',{name:'收藏',exact:true})).toHaveAttribute('aria-pressed','false');await r.getByRole('button',{name:'上一张明信片'}).click();await expect(r.getByRole('button',{name:'已收藏',exact:true})).toHaveAttribute('aria-pressed','true');
  r=await open(page,'cmp-26');const trigger=r.getByRole('button',{name:'操作 +',exact:true});await trigger.focus();await page.keyboard.press('ArrowDown');await expect(r.getByRole('menuitem').first()).toBeFocused();await page.keyboard.press('End');await expect(r.getByRole('menuitem').last()).toBeFocused();await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await expect(r.locator('[role=status]')).toContainText('生成分享摘要');await expect(trigger).toBeFocused();await trigger.click();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();await expect(r.getByRole('menu')).toHaveCount(0);
  r=await open(page,'cmp-27');const email=r.getByRole('textbox',{name:'同行者邮箱'});await email.fill('test@example.com');await email.press('Enter');await expect(r.getByRole('button',{name:'移除test@example.com'})).toBeVisible();await email.fill('test@example.com');await email.press('Enter');await expect(r.locator('[role=status]')).toContainText('已经在名单');await email.fill('other@example.com');await email.press('Enter');expect(await fits(r)).toBeTruthy();await r.getByRole('button',{name:'确认名单'}).click();await expect(r.locator('[role=status]')).toContainText('3 位同行者');
  r=await open(page,'cmp-28');await r.getByRole('tab',{name:'构思'}).focus();await page.keyboard.press('ArrowRight');await expect(r.getByRole('tab',{name:'素材'})).toBeFocused();await expect(r.getByRole('tab',{name:'素材'})).toHaveAttribute('aria-selected','true');await expect(r.getByRole('tabpanel')).toHaveCount(1);await page.keyboard.press('End');await expect(r.getByRole('tab',{name:'交付'})).toBeFocused();
  r=await open(page,'cmp-29');await r.getByRole('button',{name:'分享',exact:true}).click();await expect(r.locator('[role=status]')).toHaveText('当前显示 0 条足迹');await r.getByRole('button',{name:'看看全部发现'}).click();await expect(r.locator('li')).toHaveCount(3);
  r=await open(page,'cmp-30');await expect(r.getByRole('button',{name:'上一页短句'})).toBeDisabled();await r.getByRole('button',{name:'第3页短句'}).click();await expect(r.locator('[role=status]')).toContainText('第 5–6 句');await expect(r.getByRole('button',{name:'下一页短句'})).toBeDisabled();
  r=await open(page,'cmp-31');await r.getByRole('button',{name:/大小/}).click();await expect(r.locator('tbody tr').first()).toContainText('雨声片段');await r.getByRole('checkbox',{name:'选择雨声片段'}).check();await expect(r.locator('[role=status]')).toContainText('1 项 · 86 KB');await expect(r.locator('th[aria-sort=descending]')).toHaveCount(1);
  r=await open(page,'cmp-32');await r.getByRole('button',{name:/声音 02/}).click();await r.getByRole('button',{name:'雨打屋檐',exact:true}).click();await expect(r.locator('.leaf-preview')).toContainText('雨打屋檐');expect(await fits(r)).toBeTruthy();await r.getByRole('button',{name:/声音 02/}).click();await expect(r.getByRole('button',{name:'雨打屋檐',exact:true})).toBeHidden();
  r=await open(page,'cmp-33');await r.getByRole('button',{name:/认真漫游/}).click();await expect(r.locator('.route-metrics')).toContainText('45');await r.getByRole('button',{name:'就走这条'}).click();await expect(r.locator('[role=status]')).toHaveText('已选定：认真漫游');
  r=await open(page,'cmp-34');await r.getByRole('textbox').fill('颜色散步');await r.getByRole('button',{name:'继续 →'}).click();await r.getByRole('radio',{name:'随心走'}).check();await r.getByRole('button',{name:'继续 →'}).click();await expect(r.locator('.review')).toContainText('颜色散步');await expect(r.locator('.review')).toContainText('随心走');await r.getByRole('button',{name:'确认出发'}).click();await expect(r.locator('[role=status]')).toContainText('出发单已在本地记下');
  r=await open(page,'cmp-35');await expect(r.locator('.line')).toContainText('¥32');await r.getByRole('button',{name:'清空',exact:true}).click();await expect(r.locator('[role=status]')).toContainText('篮子空了');await r.getByRole('button',{name:'撤销清空'}).click();await expect(r.locator('.line')).toContainText('¥32');for(let i=0;i<4;i++)await r.getByRole('button',{name:'增加星点便签'}).click();await expect(r.getByRole('button',{name:'增加星点便签'})).toBeDisabled();
  r=await open(page,'cmp-36');await r.getByRole('button',{name:/小雨/}).click();await r.getByRole('button',{name:'投一票'}).click();await expect(r.locator('[role=status]')).toContainText('共 11 票');await expect(r.locator('.result-row').last()).toContainText('2 票');expect(await fits(r)).toBeTruthy();await r.getByRole('button',{name:'撤回我的票'}).click();await expect(r.locator('[role=status]')).toContainText('请选择');
  r=await open(page,'cmp-37');await r.getByRole('checkbox').nth(1).check();await r.getByRole('button',{name:'保存偏好'}).click();await expect(r.locator('[role=status]')).toContainText('显示灵感提示');await r.getByRole('button',{name:'恢复默认'}).click();await expect(r.getByRole('checkbox').nth(1)).not.toBeChecked();
  r=await open(page,'cmp-38');await r.getByRole('textbox').fill('新发现');await r.getByRole('button',{name:'保存',exact:true}).click();await expect(r.locator('[role=status]')).toContainText('已保存');await r.getByRole('button',{name:/下次想做/}).click();await r.getByRole('button',{name:/晨间发现/}).click();await expect(r.getByRole('textbox')).toHaveValue('新发现');await r.getByRole('button',{name:'恢复',exact:true}).click();await expect(r.getByRole('textbox')).toHaveValue('今天发现了窗边的一束光。');
  r=await open(page,'cmp-39');await r.getByRole('button',{name:'看看履历'}).click();for(let i=0;i<2;i++)await r.getByRole('button',{name:'推进一步 →'}).click();await expect(r.getByRole('progressbar')).toHaveAttribute('aria-valuenow','3');expect(await fits(r)).toBeTruthy();await r.getByRole('button',{name:'开始新作品'}).click();await expect(r.getByRole('progressbar')).toHaveAttribute('aria-valuenow','0');
  r=await open(page,'cmp-40');await r.getByRole('button',{name:'21:00',exact:true}).click();await expect(r.locator('.city-clocks')).toContainText('13:00');await r.getByRole('button',{name:'记下约见'}).click();await expect(r.locator('[role=status]')).toContainText('上海 21:00');
  r=await open(page,'cmp-41');for(const text of ['试一组新配色','写一段短故事'])await r.getByRole('button',{name:'完成'+text,exact:true}).click();await expect(r.locator('[role=status]')).toContainText('两件小事');await r.getByRole('button',{name:'退回试一组新配色'}).click();await expect(r.getByRole('region',{name:'待尝试'})).toContainText('试一组新配色');
  r=await open(page,'cmp-42');await r.getByRole('button',{name:/阿岚/}).click();await r.getByRole('button',{name:/木木/}).click();await expect(r.getByRole('button',{name:/星子/})).toBeDisabled();await r.getByRole('button',{name:'确认席位'}).click();await expect(r.locator('[role=status]')).toContainText('小禾、阿岚、木木');await r.getByRole('button',{name:'清空',exact:true}).click();await expect(r.getByRole('button',{name:'确认席位'})).toBeDisabled();
  r=await open(page,'cmp-43');await r.getByRole('slider',{name:'雨声'}).focus();await page.keyboard.press('ArrowRight');await expect(r.locator('output').first()).toHaveText('65%');await r.getByRole('button',{name:'静音配比'}).click();await expect(r.locator('output').first()).toHaveText('0%');await expect(r.getByRole('slider',{name:'雨声'})).toHaveValue('65');await r.getByRole('button',{name:'重置',exact:true}).click();await expect(r.locator('output').first()).toHaveText('60%');
  r=await open(page,'cmp-44');await expect(r.getByRole('button',{name:'生成就绪回执'})).toBeDisabled();for(const check of await r.getByRole('checkbox').all())await check.check();await r.getByRole('button',{name:'展开样式已查看说明'}).click();expect(await fits(r)).toBeTruthy();await r.getByRole('button',{name:'生成就绪回执'}).click();await expect(r.locator('[role=status]')).toContainText('检查完成');await r.getByRole('button',{name:'重新检查'}).click();await expect(r.getByRole('checkbox',{checked:true})).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('touch operates all 24 composites without hover',async({browser})=>{
  const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:360,height:800}}),page=await context.newPage();page.setDefaultTimeout(7000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const id of ids){const r=await open(page,id);const controls=r.locator('button:not(:disabled)');await controls.first().tap();await expect(r).toBeVisible();expect(await fits(r),id+' fits after touch').toBeTruthy();}
  expect(errors).toEqual([]);await context.close();
});
