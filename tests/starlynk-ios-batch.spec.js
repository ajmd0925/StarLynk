import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { getExportApi } from '../src/utils/prepareExportSource.js';
const ids=['btn-51','btn-52','int-46','int-47','int-48','int-49','cmp-45','cmp-46','cmp-47','card-49','load-46','txt-49'];
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
async function open(page,id){
  await page.goto('/component/'+id);
  await page.addStyleTag({content:'.detail-stage{height:250px!important}.detail-stage-inner{width:100%!important;height:100%!important}.stage-note,.stage-coordinate{display:none!important}'});
  const root=page.locator('.detail-stage .ui-'+id); await expect(root).toBeVisible(); return root;
}

test('12 original iOS entries ship exact final CSS and matching public defaults',()=>{
  expect(catalog).toHaveLength(312);
  for(const id of ids){
    const item=catalog.find(x=>x.id===id),source=fs.readFileSync(`src/library/${id}.jsx`,'utf8');
    expect(source.split('\n')[0]).toBe('// MIT · Copyright (c) 2026 StarLynk · 本站原创');
    expect(item.description).toContain('灵感来自交互类型：');expect(item.description).toContain('（非复刻）');
    expect(item.tags).toContain('iOS');expect(item.tags.filter(tag=>/[\u4e00-\u9fff]/.test(tag)).length).toBeGreaterThanOrEqual(3);
    expect(item.prompt.match(/```css\n([\s\S]*?)\n```/)[1]).toBe(source.match(/<style>\{`([\s\S]*?)`\}<\/style>/)[1]);
    for(const prop of getExportApi(source).props)expect(item.prompt.split('导出 API：')[1]).toContain(`${prop.name}=${prop.defaultValue}`);
  }
});

test('all 12 previews fit a narrow 250px stage, stay neutral in both schemes and stop reduced motion',async({page},testInfo)=>{
  test.setTimeout(180000);await page.setViewportSize({width:360,height:800});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  for(const id of ids){
    const root=await open(page,id);
    for(const stage of ['浅色舞台','深色舞台']){
      await page.getByRole('button',{name:stage,exact:true}).click();
      await expect(root).toHaveAttribute('data-dark',String(stage==='深色舞台'));
      // Sample actual paints, including inherited ink, instead of just checking token literals.
      expect(await root.evaluate(el=>[el,...el.querySelectorAll('*')].every(node=>['color','backgroundColor','borderTopColor'].every(prop=>{
        const value=getComputedStyle(node)[prop],channels=value.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        return !channels || Math.max(...channels.slice(1).map(Number))-Math.min(...channels.slice(1).map(Number))<=6;
      }))),id+' paints grayscale').toBe(true);
      expect(await root.evaluate(el=>{
        const node=el.firstElementChild,b=node.getBoundingClientRect(),stage=el.closest('.detail-stage').getBoundingClientRect();
        return b.left>=stage.left-1&&b.right<=stage.right+1&&b.top>=stage.top-1&&b.bottom<=stage.bottom+1;
      }),id+' fits').toBe(true);
      await page.locator('.detail-stage').screenshot({path:testInfo.outputPath(`${id}-${stage==='深色舞台'?'dark':'light'}.png`)});
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await root.evaluate(el=>el.style.setProperty('--color-6','#123456'));
    expect(await root.evaluate(el=>getComputedStyle(el).getPropertyValue('--color-6').trim())).toBe('#123456');
    await page.emulateMedia({reducedMotion:'reduce'});
    expect(await root.evaluate(el=>el.getAnimations({subtree:true}).length),id+' motion stops').toBe(0);
    expect(await root.evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
    await page.emulateMedia({reducedMotion:'no-preference'});
  }
  expect(errors).toEqual([]);
});

test('iOS controls use real local state, keyboard navigation, boundaries and focus restoration',async({page})=>{
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  let root=await open(page,'btn-51');await root.getByRole('button').focus();await page.keyboard.press('Enter');await expect(page.locator('.callback-demo')).toContainText('已触发 onClick');
  root=await open(page,'btn-52');await page.locator('[data-prop="disabled"]').getByRole('checkbox').check();await expect(root.getByRole('button')).toBeDisabled();
  root=await open(page,'int-46');const toggle=root.getByRole('switch');await expect(toggle).toBeChecked();await toggle.focus();await page.keyboard.press('Space');await expect(toggle).not.toBeChecked();await expect(page.locator('.callback-demo')).toContainText('[false]');
  await page.getByRole('button',{name:'多实例',exact:true}).click();await page.locator('.preview-instance').first().getByRole('switch').click();await expect(page.locator('.preview-instance').first().getByRole('switch')).not.toBeChecked();await expect(page.locator('.preview-instance').nth(1).getByRole('switch')).toBeChecked();
  root=await open(page,'int-47');await root.getByRole('radio',{name:'周',exact:true}).focus();await page.keyboard.press('ArrowRight');await expect(root.getByRole('radio',{name:'月',exact:true})).toBeChecked();await expect(root.getByRole('radio',{name:'月',exact:true})).toBeFocused();await page.keyboard.press('Home');await expect(root.getByRole('radio',{name:'日',exact:true})).toBeChecked();
  root=await open(page,'int-48');const slider=root.getByRole('slider',{name:'屏幕亮度'});await slider.focus();await page.keyboard.press('ArrowRight');await expect(slider).toHaveValue('65');await page.keyboard.press('End');await expect(root.locator('output')).toHaveText('100%');await page.keyboard.press('Home');await expect(root.locator('output')).toHaveText('0%');
  root=await open(page,'int-49');await root.getByRole('button',{name:'减少人数'}).click();await expect(root.getByRole('button',{name:'减少人数'})).toBeDisabled();for(let i=0;i<7;i++)await root.getByRole('button',{name:'增加人数'}).click();await expect(root.getByRole('button',{name:'增加人数'})).toBeDisabled();await expect(root.locator('output')).toContainText('8');
  root=await open(page,'cmp-45');await root.getByRole('switch',{name:'接收通知'}).click();await root.getByRole('switch',{name:'显示预览'}).focus();await page.keyboard.press('Space');await expect(root.getByRole('status')).toContainText('通知已静音 · 显示内容预览');await root.getByRole('button',{name:'切换同步网络'}).click();await expect(root.locator('.sl-value')).toHaveText('所有网络');
  root=await open(page,'cmp-46');await root.getByRole('button',{name:'取消',exact:true}).click();await expect(root.getByRole('dialog')).toHaveCount(0);const trigger=root.getByRole('button',{name:'选择操作'});await expect(trigger).toBeFocused();await trigger.click();await expect(root.getByRole('button',{name:'存入收藏'})).toBeFocused();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();await trigger.click();await root.getByRole('button',{name:'存入收藏'}).click();await expect(root.getByRole('status')).toHaveText('已存入本地收藏');await expect(trigger).toBeFocused();
  root=await open(page,'cmp-47');await root.getByRole('tab',{name:'今天',exact:true}).focus();await page.keyboard.press('ArrowRight');await expect(root.getByRole('tab',{name:'收藏',exact:true})).toBeFocused();await expect(root.getByRole('tabpanel')).toContainText('喜欢的片刻');await page.keyboard.press('End');await expect(root.getByRole('tabpanel')).toContainText('慢慢积累');
  root=await open(page,'card-49');await root.getByRole('button',{name:/灵感已到达/}).click();await expect(root.locator('.sl-detail')).toBeVisible();await root.getByRole('button',{name:'关闭通知横幅'}).click();await expect(root.getByRole('article')).toHaveCount(0);await root.getByRole('button',{name:'重新显示通知'}).click();await expect(root.getByRole('button',{name:/灵感已到达/})).toHaveAttribute('aria-expanded','false');
  root=await open(page,'load-46');expect(await root.locator('.sl-spinner i').evaluateAll(nodes=>nodes.flatMap(n=>n.getAnimations()).length)).toBe(12);await page.locator('[data-prop="paused"]').getByRole('checkbox').check();expect(await root.evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0);await expect(root.getByRole('status')).toContainText('已暂停');expect(await root.locator('.sl-spinner i').evaluateAll(nodes=>new Set(nodes.map(n=>getComputedStyle(n).opacity)).size)).toBe(12);
  root=await open(page,'txt-49');const scroll=root.getByRole('region');const pageY=await page.evaluate(()=>scrollY);await scroll.focus();await page.keyboard.press('PageDown');await expect(scroll).toHaveAttribute('data-collapsed','true');await expect(root.locator('.sl-small-title')).toHaveCSS('opacity','1');expect(await page.evaluate(()=>scrollY)).toBe(pageY);await scroll.evaluate(el=>el.scrollTop=0);await expect(scroll).toHaveAttribute('data-collapsed','false');
  expect(errors).toEqual([]);
});
