import { expectExportContract } from './helpers/export-contract.js';
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const added=catalog.filter(item=>/^(load|int)-(0[6-9]|1\d|20)$/.test(item.id));
const root=page=>page.locator('.detail-stage [class^="ui-"]');
async function open(page,id){await page.goto('/component/'+id);return page.locator('.detail-stage .ui-'+id);}
async function compact(page){await page.addStyleTag({content:'.detail-stage{height:250px!important}.detail-stage-inner{width:100%!important;height:100%!important}.stage-note,.stage-coordinate{display:none!important}'});}

test('batch 3: thirty previews fit, retint, copy source, and respect reduced motion',async({page})=>{
  await page.setViewportSize({width:360,height:800});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  expect(added).toHaveLength(30);
  fs.mkdirSync('.playwright/batch3',{recursive:true});
  for(const item of added){
    await page.emulateMedia({reducedMotion:'no-preference'});
    const component=await open(page,item.id);await compact(page);
    await expect(component).toBeVisible();
    await expect(page.locator('.detail-heading h1')).toHaveText(item.name+'。');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),item.id+' page fits').toBeTruthy();
    const fits=await component.evaluate(el=>{const b=el.firstElementChild.getBoundingClientRect(),s=el.closest('.detail-stage').getBoundingClientRect();return b.left>=s.left-1&&b.right<=s.right+1&&b.top>=s.top-1&&b.bottom<=s.bottom+1;});
    expect(fits,item.id+' content fits 250px').toBeTruthy();
    const animations=await component.evaluate(el=>el.getAnimations({subtree:true}).map(a=>a.effect.getComputedTiming().iterations));
    if(item.category==='交互')expect(animations.every(v=>v!==Infinity),item.id+' no idle loop').toBeTruthy();
    else expect(animations.some(v=>v===Infinity),item.id+' intended loader loop').toBeTruthy();
    const colors=[];
    for(const name of ['黑','白']){
      await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name,exact:true}).click();
      colors.push(await component.evaluate(el => Array.from({ length: 6 }, (_, i) => getComputedStyle(el).getPropertyValue(`--color-${i + 1}`).trim()).join('|')));
    }
    expect(new Set(colors).size,item.id+' both page schemes').toBe(1);
    await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:'黑',exact:true}).click();
    await page.locator('.detail-stage').screenshot({path:'.playwright/batch3/'+item.id+'.png'});
    await page.emulateMedia({reducedMotion:'reduce'});
    expect(await component.evaluate(el=>[el,...el.querySelectorAll('*')].every(n=>['','::before','::after'].every(p=>{const s=getComputedStyle(n,p||null);return s.animationName==='none'&&s.transitionDuration.split(',').every(d=>parseFloat(d)===0);}))),item.id+' static reduced motion').toBeTruthy();
    await page.getByRole('button',{name:'深色舞台',exact:true}).click();await expect(component).toBeVisible();
    await page.locator('.detail-stage').screenshot({path:'.playwright/batch3/'+item.id+'-dark.png'});
    await page.getByRole('button',{name:'复制源码',exact:true}).click();
    expectExportContract(await page.evaluate(()=>navigator.clipboard.readText()),fs.readFileSync('src/library/'+item.id+'.jsx','utf8'),item);
    await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(component).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('batch 3: keyboard states, selection arrows, and finite feedback',async({page})=>{
  let r=await open(page,'int-06');let button=r.getByRole('button');await button.focus();await page.keyboard.press('Space');await expect(r.getByRole('status')).toHaveText('已收集 1 束灵感');await page.keyboard.press('Enter');await expect(r.getByRole('status')).toHaveText('已收集 2 束灵感');
  await expect(r.locator('.burst')).toHaveCount(0,{timeout:1500});
  for(const [id,name,attr] of [['int-07','拾起一朵云','aria-pressed'],['int-09','置顶这束灵感','aria-pressed'],['int-13','灵感周报提醒','aria-pressed'],['int-14','收藏这颗星愿','aria-pressed'],['int-17','确认签收','aria-pressed'],['int-20','信箱静音','aria-checked']]){
    r=await open(page,id);button=r.getByRole(id==='int-20'?'switch':'button');await button.focus();await page.keyboard.press('Space');await expect(button).toHaveAttribute(attr,'true');await expect(button).toBeFocused();await page.keyboard.press('Enter');await expect(button).toHaveAttribute(attr,'false');
    expect(await r.evaluate(el=>el.getAnimations({subtree:true}).every(a=>a.effect.getComputedTiming().iterations!==Infinity))).toBeTruthy();
  }
  for(const [id,first,next] of [['int-12','近岸','云端'],['int-16','点阵','斜纹'],['int-19','轻专注','深潜']]){
    r=await open(page,id);await r.getByRole('radio',{name:first,exact:true}).focus();await page.keyboard.press('ArrowRight');await expect(r.getByRole('radio',{name:next,exact:true})).toBeChecked();await expect(r.getByRole('radio',{name:next,exact:true})).toBeFocused();await expect(r.getByRole('radio',{checked:true})).toHaveCount(1);
  }
  r=await open(page,'int-08');button=r.getByRole('button',{name:'远岚'});await button.focus();await page.keyboard.press('Enter');await expect(button).toHaveAttribute('aria-pressed','true');await expect(r.getByRole('status')).toContainText('远岚');
  r=await open(page,'int-15');button=r.getByRole('button',{name:'好奇',exact:true});await button.focus();await page.keyboard.press('Space');await expect(button).toHaveAttribute('aria-pressed','true');await expect(r.getByRole('status')).toContainText('好奇');
  r=await open(page,'int-20');await r.getByRole('button',{name:'标为已读'}).click();await expect(r.getByRole('button',{name:'恢复未读'})).toBeVisible();await expect(r.getByLabel('未读')).toHaveCount(0);
  await page.emulateMedia({reducedMotion:'reduce'});
  r=await open(page,'int-06');await r.getByRole('button').click();await expect(r.getByRole('status')).toHaveText('已收集 1 束灵感');await expect(r.locator('.burst')).toHaveCount(0);
  r=await open(page,'int-13');await r.getByRole('button').click();await expect(r.getByRole('status')).toContainText('已开启');expect(await r.evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0);
});

test('batch 3: holds cancel on release, escape, focus loss, pointer exit, and unmount',async({page})=>{
  await page.clock.install();
  for(const [id,label,delay] of [['int-10','长按确认灵感',900],['int-18','长按完成封存',1200]]){
    let r=await open(page,id),button=r.getByRole('button',{name:label});
    await button.focus();await page.keyboard.down('Space');await page.clock.fastForward(300);await page.keyboard.up('Space');await page.clock.fastForward(delay);await expect(button).toHaveAttribute('aria-disabled','false');
    await page.keyboard.down('Space');await page.clock.fastForward(200);await page.keyboard.press('Escape');await page.keyboard.up('Space');await page.clock.fastForward(delay);await expect(button).toHaveAttribute('aria-disabled','false');
    await page.keyboard.down('Enter');await page.clock.fastForward(200);await page.getByRole('button',{name:'重新播放',exact:true}).focus();await page.keyboard.up('Enter');await page.clock.fastForward(delay);await expect(button).toHaveAttribute('aria-disabled','false');
    await button.hover();await page.mouse.down();await page.clock.fastForward(200);await page.mouse.move(1,1);await page.clock.fastForward(delay);await page.mouse.up();await expect(button).toHaveAttribute('aria-disabled','false');
    await button.focus();await page.keyboard.down('Space');await page.clock.fastForward(delay+10);await page.keyboard.up('Space');await expect(button).toHaveAttribute('aria-disabled','true');await expect(r.getByRole('status')).toContainText(id==='int-10'?'已确认':'已收入');
    await r.getByRole('button',{name:'重新开始'}).click();await expect(button).toHaveAttribute('aria-disabled','false');
    await page.emulateMedia({reducedMotion:'reduce'});await button.focus();await page.keyboard.down('Enter');await page.clock.fastForward(delay+10);await page.keyboard.up('Enter');await expect(button).toHaveAttribute('aria-disabled','true');
    await page.emulateMedia({reducedMotion:'no-preference'});await r.getByRole('button',{name:'重新开始'}).click();await button.focus();await page.keyboard.down('Space');await page.clock.fastForward(200);await page.getByRole('button',{name:'重新播放',exact:true}).click();await page.keyboard.up('Space');await page.clock.fastForward(delay);await expect(r.getByRole('button',{name:label})).toHaveAttribute('aria-disabled','false');
  }
});

test('batch 3: fuse is revocable and completes once, including reduced motion',async({page})=>{
  await page.clock.install();let r=await open(page,'int-11');
  await r.getByRole('button',{name:'点亮引信'}).click();await page.clock.fastForward(500);await r.getByRole('button',{name:'撤回投递'}).click();await page.clock.fastForward(2000);await expect(r.getByRole('status')).toHaveText('尚未投递');
  await r.getByRole('button',{name:'点亮引信'}).click();await page.clock.fastForward(1850);await expect(r.getByRole('status')).toHaveText('明日信箱已收到这束光');await page.clock.fastForward(5000);await expect(r.getByRole('status')).toHaveText('明日信箱已收到这束光');
  await page.emulateMedia({reducedMotion:'reduce'});await r.getByRole('button',{name:'再写一封'}).click();await r.getByRole('button',{name:'点亮引信'}).click();await page.clock.fastForward(1850);await expect(r.getByRole('button',{name:'再写一封'})).toBeVisible();
  await r.getByRole('button',{name:'再写一封'}).click();await r.getByRole('button',{name:'点亮引信'}).click();await page.getByRole('button',{name:'重新播放',exact:true}).click();await page.clock.fastForward(2000);await expect(r.getByRole('status')).toHaveText('尚未投递');
});

test('batch 3: touch selection and long press preserve usable fallbacks',async({browser})=>{
  const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:844}}),page=await context.newPage();
  const url=id=>'http://127.0.0.1:5173/component/'+id;
  for(const [id,name,attr] of [['int-07','拾起一朵云','aria-pressed'],['int-13','灵感周报提醒','aria-pressed'],['int-14','收藏这颗星愿','aria-pressed'],['int-20','信箱静音','aria-checked']]){
    await page.goto(url(id));const button=root(page).getByRole(id==='int-20'?'switch':'button');await button.tap();await expect(button).toHaveAttribute(attr,'true');
  }
  for(const [id,name] of [['int-12','星际'],['int-16','留白'],['int-19','深潜']]){await page.goto(url(id));const radio=root(page).getByRole('radio',{name,exact:true});await radio.tap();await expect(radio).toBeChecked();}
  await page.goto(url('int-10'));await page.clock.install();const button=root(page).getByRole('button',{name:'长按确认灵感'});
  await button.scrollIntoViewIfNeeded();const bounds=await button.boundingBox(),cdp=await context.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:bounds.x+bounds.width/2,y:bounds.y+bounds.height/2}]});await page.clock.fastForward(950);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await expect(button).toHaveAttribute('aria-disabled','true');
  await context.close();
});

test('batch 3: local cursor exits cleanly; existing int-02 trail still follows and stops',async({page})=>{
  let r=await open(page,'int-07');await r.locator('.cloud-field').hover({position:{x:15,y:20}});await expect(r.locator('.cloud')).toHaveAttribute('data-active','true');await page.mouse.move(1,1);await expect(r.locator('.cloud')).toHaveAttribute('data-active','false');
  await page.emulateMedia({reducedMotion:'reduce'});await r.locator('.cloud-field').hover();await expect(r.locator('.cloud')).toBeHidden();
  await page.emulateMedia({reducedMotion:'no-preference'});r=await open(page,'int-02');const stage=r.locator('.trail-stage');await stage.hover({position:{x:30,y:30}});await expect(stage).toHaveClass(/tracking/);
  const a=await stage.locator('i').first().evaluate(el=>el.style.transform);await stage.hover({position:{x:180,y:150}});
  await expect.poll(()=>stage.locator('i').first().evaluate(el=>el.style.transform)).not.toBe(a);
  await page.mouse.move(1,1);await expect(stage).not.toHaveClass(/tracking/);const stopped=await stage.locator('i').first().evaluate(el=>el.style.transform);
  await page.waitForTimeout(120);expect(await stage.locator('i').first().evaluate(el=>el.style.transform)).toBe(stopped);
  await page.emulateMedia({reducedMotion:'reduce'});await stage.hover();await expect(stage).not.toHaveClass(/tracking/);
});
