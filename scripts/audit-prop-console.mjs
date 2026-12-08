// MIT · Copyright (c) 2026 StarLynk · 本站原创
import fs from 'node:fs';
import { getPropConsoleModel } from '../src/utils/propConsole.js';
const items=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const components=items.map(item=>{
  const source=fs.readFileSync(`src/library/${item.id}.jsx`,'utf8'),model=getPropConsoleModel(source,item.id);
  const reason=model.controls.length?null:!model.api.props.length?'无显式 props；固定构图/内容，未为覆盖数字新增无意义参数。':model.api.props.every(p=>p.name==='dark'||/^on[A-Z]/.test(p.name))?'仅 dark 舞台参数'+(model.api.props.some(p=>/^on[A-Z]/.test(p.name))?'与事件回调；回调不可在预览中编辑。':'；由上方舞台切换控制，演示内容仍固定。'):'没有可安全编辑的基础值默认值。';
  return {id:item.id,name:item.name,category:item.category,usable:model.controls.length>0,controls:model.controls.map(c=>({name:c.name,type:c.type,optional:c.optional})),reason,skipped:model.skipped};
});
const summary=Object.fromEntries(['按钮','文字','背景','卡片','加载','交互','组件'].map(category=>{
  const group=components.filter(c=>c.category===category);
  return [category,{total:group.length,usable:group.filter(c=>c.usable).length,uncovered:group.filter(c=>!c.usable).length,noDestructure:group.filter(c=>!c.controls.length&&!c.skipped.length).length,stageOnly:group.filter(c=>!c.usable&&c.skipped.some(p=>p.name==='dark')).length}];
}));
const result={license:'MIT · Copyright (c) 2026 StarLynk · 本站原创',definition:'usable 仅计至少一个基础值旋钮；dark 舞台、replay 命令、className、回调不计入。',total:components.length,usable:components.filter(c=>c.usable).length,uncovered:components.filter(c=>!c.usable).length,summary,components};
const output=process.argv[2];if(output)fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({total:result.total,usable:result.usable,uncovered:result.uncovered,summary},null,2));
