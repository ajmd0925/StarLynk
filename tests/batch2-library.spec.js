import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const added=catalog.filter(item=>/^(bg|card)-(0[6-9]|1\d|20)$/.test(item.id));
const rootFor=item=>`.detail-stage .ui-${item.id}`;
const compactStage=async page=>page.addStyleTag({content:'.detail-stage,.detail-stage.full-background{height:250px!important}.detail-stage-inner{width:100%!important;height:100%!important}.stage-note,.stage-coordinate{display:none!important}'});

test('batch 2: all 30 previews fit a 250px stage, retint, and reduce motion',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  expect(added).toHaveLength(30);
  fs.mkdirSync('.playwright/batch2',{recursive:true});
  for(const item of added){
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.goto(`/component/${item.id}`);
    await compactStage(page);
    const root=page.locator(rootFor(item));
    await expect(root).toBeVisible();
    await expect(page.locator('.detail-heading h1')).toHaveText(item.name+'。');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
    const bounds=await root.evaluate(el=>{
      const b=el.getBoundingClientRect(),s=el.closest('.detail-stage').getBoundingClientRect();
      const content=el.firstElementChild?.getBoundingClientRect();
      return {w:b.width,h:b.height,stageW:s.width,stageH:s.height,contentFits:content && content.left>=s.left-1&&content.right<=s.right+1&&content.top>=s.top-1&&content.bottom<=s.bottom+1};
    });
    expect(bounds.w).toBeCloseTo(bounds.stageW,0);expect(bounds.h).toBeCloseTo(250,0);
    if(item.category==='卡片'){
      expect(bounds.contentFits,`${item.id} content fits`).toBeTruthy();
      expect(await root.evaluate(el=>el.getAnimations({subtree:true}).every(a=>a.effect?.getComputedTiming().iterations!==Infinity)),`${item.id} has no infinite loop`).toBeTruthy();
    }
    const palette=[];
    for(const name of ['黑','白']){
      await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name,exact:true}).click();
      palette.push(await root.evaluate(el=>Array.from({length:6},(_,i)=>getComputedStyle(el).getPropertyValue(`--color-${i+1}`).trim()).join('|')));
    }
    expect(new Set(palette).size,`${item.id} preserves product colors in both schemes`).toBe(1);
    await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:'黑',exact:true}).click();
    await page.locator('.detail-stage').screenshot({path:`.playwright/batch2/${item.id}.png`});
    await page.emulateMedia({reducedMotion:'reduce'});
    const motion=await root.evaluate(el=>[el,...el.querySelectorAll('*')].flatMap(node=>['', '::before','::after'].map(pseudo=>{const s=getComputedStyle(node,pseudo||null);return {animation:s.animationName,duration:s.transitionDuration};})));
    expect(motion.every(s=>s.animation==='none'&&s.duration.split(',').every(d=>parseFloat(d)===0)),`${item.id} reduced motion`).toBeTruthy();
    if(item.category==='背景'){
      await expect(page.locator('.detail-stage')).toHaveClass(/full-background/);
      expect(await root.evaluate(el=>getComputedStyle(el).backgroundColor)).not.toBe('rgb(8, 4, 18)');
    }
    await page.getByRole('button',{name:'深色舞台'}).click();await expect(root).toBeVisible();
    await page.getByRole('button',{name:'重新播放'}).click();await expect(root).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('batch 2: native keyboard interactions preserve focus and update state',async({page})=>{
  const goto=async n=>{await page.goto(`/component/card-${n}`);return page.locator(`.ui-card-${n}`);};
  let r=await goto('07');let target=r.getByRole('button',{name:/漫游/});await target.focus();await page.keyboard.press('Space');await expect(target).toHaveAttribute('aria-pressed','true');await expect(r.getByRole('status')).toContainText('漫游');
  r=await goto('08');target=r.getByRole('button',{name:'切换到下一张灵感卡'});await target.focus();await page.keyboard.press('Enter');await expect(r.getByRole('heading')).toHaveText('留一格给想象');await expect(target).toBeFocused();await page.keyboard.press('Space');await expect(r.getByRole('heading')).toHaveText('向远处伸展');await expect(target).toBeFocused();
  for(const n of ['09','11','13','14','17','18','20']){
    r=await goto(n);target=r.getByRole('button');await target.focus();await page.keyboard.press('Space');await expect(target).toHaveAttribute('aria-pressed','true');await expect(target).toBeFocused();await page.keyboard.press('Enter');await expect(target).toHaveAttribute('aria-pressed','false');
  }
  r=await goto('13');await r.getByRole('button').focus();await expect(r.locator('.connections')).toBeVisible();await expect(r.locator('.connections')).toHaveCSS('opacity','1');
  r=await goto('10');target=r.getByRole('button',{name:/远山/});await target.focus();await page.keyboard.press('Enter');await expect(target).toHaveAttribute('aria-pressed','true');await expect(r.locator('[aria-pressed=true]')).toHaveCount(1);
  r=await goto('12');target=r.getByRole('button');await target.focus();await page.keyboard.press('Space');await expect(target).toHaveAttribute('aria-expanded','true');await expect(r.locator('.papers')).toHaveAttribute('aria-hidden','false');await page.keyboard.press('Space');await expect(target).toHaveAttribute('aria-expanded','false');
  r=await goto('19');target=r.getByRole('switch');await target.focus();await page.keyboard.press('Space');await expect(target).toHaveAttribute('aria-checked','true');await expect(r.getByRole('status')).toHaveText('柔光模式已开启');
  await page.emulateMedia({reducedMotion:'reduce'});r=await goto('11');target=r.getByRole('button');await target.click();await expect(r.locator('.back')).toBeVisible();await expect(r.locator('.front')).toBeHidden();
  for(const n of ['06','15','16']){r=await goto(n);target=r.locator('[tabindex="0"]');await target.focus();await expect(target).toBeFocused();expect(await target.evaluate(el=>getComputedStyle(el).outlineStyle)).toBe('solid');}
});

test('batch 2: touch controls and pointer lighting/tilt are bounded',async({browser,page})=>{
  await page.goto('/component/card-14');const terrain=page.locator('.terrain');await terrain.hover({position:{x:20,y:20}});expect(await terrain.evaluate(el=>el.style.getPropertyValue('--rx'))).not.toBe('');await page.mouse.move(1,1);expect(await terrain.evaluate(el=>el.style.getPropertyValue('--rx'))).toBe('0deg');
  await page.emulateMedia({reducedMotion:'reduce'});await terrain.hover({position:{x:30,y:30}});expect(await terrain.evaluate(el=>getComputedStyle(el).transform)).toBe('none');
  const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:844}});const touch=await context.newPage();
  for(const [n,attribute] of [['09','aria-pressed'],['11','aria-pressed'],['12','aria-expanded'],['13','aria-pressed'],['14','aria-pressed'],['17','aria-pressed'],['18','aria-pressed'],['20','aria-pressed']]){
    await touch.goto(`http://127.0.0.1:5173/component/card-${n}`);const button=touch.locator(`.ui-card-${n} button`);await button.tap();await expect(button).toHaveAttribute(attribute,'true');
  }
  await context.close();
});
