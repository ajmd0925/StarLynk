// MIT · Copyright (c) 2026 StarLynk · 本站原创
// Reproducible editorial update for the Phase 4 component/API changes.
import fs from 'node:fs';
import {getExportApi} from '../src/utils/prepareExportSource.js';
const root='/workspace/starlynk-quality-phase4';
const expanded=JSON.parse(fs.readFileSync(root+'/logs/expanded-props.json'));
const items=JSON.parse(fs.readFileSync('src/data/catalog.json'));
const originals=JSON.parse(fs.readFileSync(root+'/baseline/src/data/catalog.json'));
const residual=['btn-17','btn-31','card-22','card-23','card-47'];
const priority=['btn-01','btn-04','txt-04','txt-05','bg-06','card-01','load-01','int-01','cmp-03'];
const host='预览舞台背景由宿主提供；组件根背景透明或 inherit，不绘制整块紫色舞台面板。根节点 position:relative，width:100%、height:100% 填充有明确尺寸的父舞台，内容水平垂直居中；也允许按内容尺寸接入。使用系统无衬线字体。保留 --site-stage 及 --color-1…6 的宿主覆盖能力，未覆盖时保留源码默认色。';
const ban='禁止 min-height:100vh/100svh/100dvh、h-screen、min-h-screen 或 position:fixed 全视口根节点；不得越过宿主边界。';
function section(prompt,name,text){return prompt.replace(new RegExp('【'+name+'】[\\s\\S]*?(?=\\n\\n【|$)'),`【${name}】${text}`);}
// Keep API outside the prose sections so each section can be rewritten safely.
for(const item of items){
 if(!expanded[item.id]&&!priority.includes(item.id)&&!residual.includes(item.id))continue;
 const source=fs.readFileSync(`src/library/${item.id}.jsx`,'utf8'),api=getExportApi(source);
 let p=originals.find(x=>x.id===item.id).prompt.replace(/\n导出 API：[^\n]*\n?/g,'\n').replace(/className 默认空字符串并附加到根节点，可用于宿主布局。/g,'').replace(/CSS按btn-01隔离，不改对应JSX。/,'CSS 按 btn-01 隔离。');
 if(item.category!=='背景')p=section(p,'舞台',host);
 p=p.replace('【禁止】','【禁止】'+ban).replaceAll('改文案','擅改当前参数指定文案');
 if(expanded[item.id]){
  const contentProps=api.props.filter(x=>!['dark','paused'].includes(x.name)&&!/^on[A-Z]/.test(x.name));
  p=p.replace('【文案/内容】',`【文案/内容】现有内容通过 ${contentProps.map(x=>x.name).join('、')} 参数覆盖，默认值见导出 API；当前参数指定内容时不得恢复成示例文案。`);
  if(api.props.some(x=>x.name==='paused'))p=p.replace('【动效/交互】','【动效/交互】paused=true 暂停根节点、后代与伪元素动画并保留当前位置；false 继续。prefers-reduced-motion 实时生效，停用动画与过渡，保留可读的静态图形。');
 }
 const id=item.id;
 if(residual.includes(id)){
  p=p.replace('【动效/交互】','【动效/交互】实时订阅 prefers-reduced-motion 变化；开启时取消已排队的装饰 rAF、复位指针样式，卸载清理监听和帧。');
  if(id==='btn-17')p=p.replace('rAF线性推进填充','独立1000ms定时器确认动作，普通模式rAF线性推进填充，减动态切换立即停止绘制；恢复时按同一次按住的已用时间继续');
 }
 if(id==='int-07')p=p.replace('left/top为130ms ease-out','translate3d为130ms ease-out，left/top固定0');
 if(id==='int-19')p=p.replace('指针left依次16.667%、50%、83.333%','指针容器宽33.333333%、left固定0，transform translateX依次0%、100%、200%，容器内16px圆点位于水平中心');
 if(id==='cmp-12')p=p.replace('top/font-size/transform 200ms ease','top固定13px、transform-origin:left center；浮起时translateY(-20px) scale(.75)，transform/color 200ms ease，不插值top/font-size');
 if(id==='cmp-19')p=p.replace('进度宽250ms ease','满宽进度条transform-origin:left，scaleX按完成比例过渡250ms ease，不插值width');

 if(id==='btn-01')p=section(p,'验收','白色 44px 胶囊按钮居中且根节点透明；文案和禁用按当前参数。悬停上浮散光、按压回落；键盘焦点可见；禁用不触发交互；减少动态时无位移或缩放。');
 if(id==='btn-04'){
  p=section(p,'动效/交互','悬停及 focus-visible 时液体 translateY(-79.5%)，文字变白；液面 transform 为 400ms cubic-bezier(.22,1,.36,1)，文字 color 300ms ease。top 和圆角始终不插值，离开按同样时间退回。active scale(.97)、150ms，释放恢复。onClick 由接入方提供；disabled 不可激活、透明度 .45。焦点轮廓 2px #E86AFD、偏移 5px。prefers-reduced-motion 下移除液体伪元素，悬停或聚焦即时显示同色渐变填充，无液面位移、缩放或过渡。');
  p=section(p,'验收','根背景透明，胶囊高44px；液体默认藏在按钮内下方，普通模式悬停及聚焦呈弧形漫入。当前文案与 disabled/dark 正确；减少动态时即时填色，无位移。');
 }
 if(id==='txt-04'){
  p=section(p,'文案/内容','value 为目标数字、suffix 为后缀，duration 为计数毫秒数，replay 变化触发重播；具体目标与时长以当前参数和导出 API 为准，禁止在实现中另写固定目标或时长。');
  p=section(p,'外观','数字与后缀 flex 基线对齐，gap:10px，允许长内容换行，四周16px内边距。数字 clamp(48px,12vw,80px)、行高1.1、字距-.06em、粗体与 tabular-nums；单位14px、继承字色且透明度.55。dark=true 白字，false 为 #48256d；无底板。');
  p=section(p,'动效/交互','挂载或 value/duration/replay 变化时由0开始，requestAnimationFrame 在 duration 毫秒内按 1-(1-p)^3 计算并四舍五入至 value。计数时 blur(1px)，落定去模糊并播200ms ease-out缩放，中点1.04、结尾1。稳定的可访问名称为 value+suffix，视觉数字与后缀 aria-hidden，避免逐帧播报。实时监听 prefers-reduced-motion，开启即取消帧、显示目标且清晰静止；恢复普通模式重新计数。卸载取消帧并移除监听。');
  p=section(p,'验收','最终内容等于当前 value 与 suffix；计数时长等于当前 duration，重播有效。基线、字形与透明根节点正确；减少动态直接落定，无逐帧读屏。');
 }
 if(id==='txt-05'){
  p=section(p,'文案/内容','prefix 为前缀，words 为可编辑字符串词表；默认顺序见导出 API，初始显示首词，空数组时只显示前缀。不强制任何中文标点处换行。');
  p=section(p,'动效/交互','每 interval 毫秒轮换一次（最短400ms），默认2200ms；当前词从 translateY(100%) 到0、opacity从0到1，上一个词移到-100%并淡出，均400ms ease。词窗宽按最长词字数+.2em计算，最大不超过宿主宽度，不改变行高。paused=true 停止计时并显示首词；prefers-reduced-motion 开启即清除计时、固定首词、取消全部过渡。恢复普通模式或更改词表/间隔后从首词重新计时。标题辅助名称包含前缀与全部词，视觉词窗 aria-hidden。卸载清理计时及媒体监听。');
  p=section(p,'验收','当前 prefix/words 显示正确；普通模式按当前 interval 轮换。空数组、重复词和长前缀可呈现；paused 或减少动态时始终固定首词，绝不每6秒切词。根背景透明且不限定视口高度。');
 }
 if(id==='int-01'){
  p=section(p,'文案/内容','状态由 checked 或内部状态决定：关闭显示“已关闭”、开启显示“已开启”，status 同步。aria-label 为可编辑的辅助名称，无可见标题。');
  p=section(p,'动效/交互','明确以 const isControlled = checked !== undefined 判定受控。签名 checked=undefined 始终保留；控制台启用固定状态时，用法必须显式 <MagneticToggle checked={当前布尔值} />，不得把它仅作为 useState 初始值。受控时点击、空格和Enter只 onChange(!checked)，显示保持 checked，直到父级传入新值；false 同样受控。省略 checked 时，仅从 defaultChecked 初始化，内部切换；受控期间不偷偷更新内部值。轨道 background 280ms ease，滑块 transform 280ms cubic-bezier(.3,1.7,.5,1)，按下滑块 scale(.94)。原生button type=button、role=switch、aria-checked。disabled 不回调且透明度.45；focus-visible 为2px #E86AFD、偏移5px。减少动态时取消全部动画过渡及缩放，位置即时反映状态。');
  p=section(p,'验收','未传 checked 时可切换且从 defaultChecked 初始化；显式 checked=true/false 时点击仅回调，选中显示保持，父级更新才改变。只改 disabled 不得改变受控状态；禁用、空格、Enter、焦点、status 和减少动态有效。透明根节点填充宿主。');
 }
 if(id==='cmp-03'){
  p=section(p,'文案/内容','options 为字符串数组，默认见导出 API；label 提供 radiogroup 名称。未受控时从 defaultValue 初始化；非法选择回退首项，空 options 不渲染滑块或按钮。可重复文案按索引只选中一项。');
  p=section(p,'动效/交互','以 const isControlled = value !== undefined 判定受控。签名 value=undefined 保留，控制台固定值必须在用法 <SegmentedControl value={当前字符串} /> 处显式传入。受控点击只 onChange(请求项)，显示仍跟随 value，等待父级更新；省略 value 时才更新内部状态，受控期间不暗改内部值。唯一白滑块 translateX=选中索引×100%，宽度分母随选项数，transform 200ms ease、文字color 200ms ease。role=radiogroup，按钮 type=button、role=radio，按索引 aria-checked，只有选中项 tabIndex=0。左右循环、Home/End 跳首尾并移动焦点，受控键盘操作同样只发请求。焦点轮廓2px #E86AFD、偏移5px。减少动态下取消过渡，保留所有操作。');
  p=section(p,'验收','省略 value 可点击和键盘切换；显式 value 时点击首项或方向键只发回调，显示仍是父级 value。父级更新、非法值回退、空数组、重复文案、Home/End、焦点与减少动态正确。根透明，不绘制额外内容面板。');
 }
 if(id==='card-01'){
  p=section(p,'文案/内容','symbol 为装饰符号（aria-hidden），title 为标题，description 为连续说明文本；默认值见 API。说明按实际宽度自然换行，禁止强制在逗号后插入 br。');
  p=section(p,'动效/交互','初始高光50% 50%、倾角零。指针归一化 x/y，高光为 x×100%、y×100%；rotateX=(.5-y)×maxTilt×2deg，rotateY=(x-.5)×maxTilt×2deg，默认 maxTilt=6，各轴最大±6°；perspective(900px)、transform 300ms ease。移出、pointercancel 或失焦复位。触控不跟随；可聚焦且2px #E86AFD焦点轮廓、偏移5px。实时监听减少动态，开启立即复位高光和倾角并停止跟随与过渡。dark=false 边框 #79578e44、dark=true #ffffff55；根节点始终透明。');
  p=section(p,'验收','玻璃材质与 min(320px,85%) 尺寸一致；当前 symbol/title/description 自然排版。指针倾斜、取消复位、焦点和实时减少动态正确；浅深宿主中可读。');
 }
 if(id==='load-01'){
  p=section(p,'动效/交互','仅两段亮弧旋转，淡轨静止；原点24px 24px，外弧0deg到360deg，duration毫秒 linear无限；内弧同一关键帧反向，时长 duration×1.5。默认 duration=1200。paused=true 暂停两弧并保留当前位置，false 继续；实时 prefers-reduced-motion 停用动画过渡并显示未旋转位置。无悬停或点击行为。');
  p=section(p,'文案/内容','无可见文字。SVG role=status、aria-label 由 label 指定。size 同步宽高且最小16px；color 指定外亮弧、innerColor 指定内亮弧，完整淡轨保持 #C481FB33；具体默认值见 API。');
  p=section(p,'验收','根透明并居中；当前 size、color、innerColor 和 label 均应用，保持双环半径、虚线与圆头。外弧 duration、内弧 duration×1.5 反向匀速；暂停与实时减少动态生效，无额外标签。');
  p=p.replace(/\n\n外环颜色由 color 参数控制[^\n]*/,'');
 }
 if(id==='bg-06'){
  p=section(p,'外观','底色精确为 color-mix(in srgb,var(--color-1,#FCAEFB) 24%,#effcff)。sky 使用 radial-gradient(ellipse at 70% 10%,white,transparent 60%) 叠 linear-gradient(175deg,transparent 45%,color-mix(in srgb,var(--color-5,#5A1FFB) 48%,#e6f7ff))，不加其他 stop。三层光帘共用 left:-20%、top:12%、width:140%、height:53%、border-radius:48% 52% 35% 65%、blur:2px；mask-image:linear-gradient(transparent,#000 35% 76%,transparent)。A 背景精确为 repeating-linear-gradient(94deg,transparent 0 8px,#ffffff75 9px 10px,transparent 12px 22px),linear-gradient(0deg,transparent,var(--color-3,#C481FB) 62%,#ffffffdd)；初始 rotate(-14deg) skewX(-20deg)。B 改 top:28%、left:-10%、opacity:.75；背景为 repeating-linear-gradient(89deg,transparent 0 13px,#ffffff90 14px 16px,transparent 18px 25px),linear-gradient(0deg,transparent,var(--color-2,#E86AFD),#fff)；初始 rotate(10deg) skewX(28deg)。C 继承A尺寸位置与初始transform，仅改 top:48%、height:28%、opacity:.55，背景完全替换为 linear-gradient(0deg,transparent,var(--color-1,#FCAEFB),white)，C没有竖纹。horizon 仅 inset:78% 0 0，background:linear-gradient(transparent,#ffffff99)。保留色位1…6的原始默认色与父级覆盖，不因黑白方案重映射。');
  p=section(p,'动效/交互','A/C 时长11/speed秒，B为14/speed秒，ease-in-out无限alternate；B delay=-5/speed秒、C=-8/speed秒，speed最小.1，默认1。终态 translate(5%,-8%) rotate(-5deg) skewX(15deg) scaleY(1.25)。paused=true 暂停全部图层和伪元素，保留当前画面；false 继续。实时 prefers-reduced-motion 停用动画过渡，恢复各自初始三重光帘构图。没有指针跟随或交互。');
  p=section(p,'验收','relative 明确高度的宿主内全幅绘制；三层遮罩边缘、A/B精确白纹、C无纹、天空与78%地平光可辨。不能反转渐变方向或额外插值 stop。当前 speed/paused 生效，实时减少动态构图完整。');
 }
 p=p.trim()+`\n\n导出 API：${api.props.map(x=>x.name+'='+x.defaultValue).join('；')}。解构参数整体默认空对象。回调由接入方提供；className 仅用于布局，不在控制台编辑。可选受控值默认 undefined，启用时在用法显式传入，不能当作非受控初始值。\n`;
 item.prompt=p;
}
fs.writeFileSync('src/data/catalog.json',JSON.stringify(items,null,2)+'\n');
console.log('Synced prompts:',new Set([...Object.keys(expanded),...priority,...residual]).size);
