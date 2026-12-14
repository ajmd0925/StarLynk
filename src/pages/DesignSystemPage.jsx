import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { catalog } from '../data/catalog';
import { useColorScheme } from '../components/layout/ColorSchemeContext';
import { themeTokens, stageTokens, paletteTokens, spacingTokens, radiusTokens, typeTokens } from '../data/designTokens';

const byId = Object.fromEntries(catalog.map(item => [item.id, item]));
const rules = [
  ['按钮', '一次操作，一个明确重点', '主操作用实底与更强对比，次操作降低视觉重量；不要把一组按钮都做成主按钮。晨光按压 btn-01 和描线成框 btn-06 是两种视觉方案，主次关系由组合场景决定。通过 onClick 接入业务；展示动效本身不会替你保存或提交。'],
  ['文字', '动效留给标题，正文保持可读', '扫光标题 txt-01 适合短标题与重点句。说明文字用稳定排版，与标题保持层级；为窄屏预留换行空间，避免把整段正文都做成循环动画。'],
  ['背景', '先给背景一个边界', 'bg-01 / bg-02 放在有明确高度、position: relative 的父容器中，背景铺满父容器；前景内容另设相对定位与层级。背景不自带标题和按钮，需要宿主组合，不要依赖它撑开高度。'],
  ['卡片', '同类信息对齐，长内容自然生长', '目录使用三列网格，列间距 24px，窄屏减少列数。卡片内保持标题、说明顺序；列表按行排列，用边框分隔。组合时给预览明确尺寸，正文允许换行，避免用固定高度截断必要信息。'],
  ['加载', '表达等待，不假装已经完成', '环形、点阵与骨架用于等待反馈；进度类组件的显示由实际参数决定。把真实请求与进度状态接在宿主中，组件演示不会发起业务请求。减少动态效果时仍保留状态信息。'],
  ['交互', '开关、复选与分段各有语义', '磁吸开关 int-01 用 role="switch" 与 aria-checked 表示即时开 / 关，可用空格切换。复选如 int-27 使用原生 checkbox，适合勾选待办或独立项目。分段 cmp-03 属于「组件」类，使用 radiogroup / radio 表示互斥单选，不当作多选框。'],
  ['组件', '用完整控件承载完整任务', '分段选择 cmp-03 支持方向键与 Home / End；可用 value / onChange 控制选中项。侧滑通知 cmp-02 可手动关闭，按 duration 自动隐藏，点击「显示通知」再次出现。搜索、分页与表单等示例的业务数据和持久化由接入方提供。'],
];

function Swatch({ value }) {
  return <span className="design-color-value"><i style={{ background: value }} aria-hidden="true"/><code>{value}</code></span>;
}
function TokenTable({ title, rows }) {
  return <div className="design-table-wrap"><table className="design-table"><caption>{title}</caption><thead><tr><th scope="col">名称</th><th scope="col">数值</th><th scope="col">用途 / 来源</th></tr></thead><tbody>{rows.map(([name, value, usage]) => <tr key={name}><th scope="row">{name}</th><td><code>{value}</code></td><td>{usage}</td></tr>)}</tbody></table></div>;
}
function Preview({ id, ...props }) {
  const Component = byId[id].Component;
  return <Component {...props}/>;
}
function ComponentLinks({ ids }) {
  return <ul className="design-component-links" aria-label="案例使用的组件">{ids.map(id => <li key={id}><Link to={`/component/${id}`}>{byId[id].name} <code>{id}</code><ArrowUpRight size={13}/></Link></li>)}</ul>;
}
// Use the catalog's lazy previews, and only mount a scene near the viewport.
function Scene({ children, className = '', label }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setReady(true); observer.disconnect(); }
    }, { rootMargin: '200px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`design-scene ${className}`} role="group" aria-label={label}>{ready ? children : <span className="design-muted" role="status">滚动至此，体验组合预览</span>}</div>;
}
function SettingsExample({ dark }) {
  const [enabled, setEnabled] = useState(true);
  const [frequency, setFrequency] = useState('每周');
  const [message, setMessage] = useState('修改后可保存为本次预览状态。');
  return <div className="design-settings">
    <div className="design-demo-heading"><span>偏好设置</span><small>PERSONAL SPACE</small></div>
    <div className="design-settings-row"><div><strong>灵感提醒</strong><p>为下一次创造，留一点时间。</p></div><div className="design-switch-slot"><Preview id="int-01" checked={enabled} onChange={value => { setEnabled(value); setMessage('偏好已修改，等待保存。'); }} aria-label="灵感提醒"/></div></div>
    <div className="design-settings-row"><div><strong>提醒频率</strong><p>从三个频率中选择一个。</p></div><div className="design-segment-slot"><Preview id="cmp-03" label="提醒频率" value={frequency} options={['每天', '每周', '每月']} onChange={value => { setFrequency(value); setMessage('偏好已修改，等待保存。'); }}/></div></div>
    <div className="design-demo-actions"><div className="design-button-slot"><Preview id="btn-06" dark={dark} onClick={() => { setEnabled(true); setFrequency('每周'); setMessage('已恢复本例默认值。'); }}>恢复默认</Preview></div><div className="design-button-slot"><Preview id="btn-01" onClick={() => setMessage(`本次预览已保存：${enabled ? frequency + '提醒' : '提醒关闭'}。刷新后恢复默认。`)}>保存偏好</Preview></div></div>
    <p className="design-demo-status" role="status">{message}</p>
  </div>;
}
function SectionHeading({ number, id, title, children }) {
  return <div className="design-section-heading"><span className="design-index">{number} /</span><div><h2 id={id}>{title}</h2><p>{children}</p></div></div>;
}
export default function DesignSystemPage() {
  const { scheme } = useColorScheme();
  const dark = scheme === 'black';
  return <main id="main-content" tabIndex={-1} className="design-page">
    <div className="design-container">
      <header className="design-intro">
        <Link to="/#catalog" className="design-back"><ArrowLeft size={14}/>返回组件库</Link>
        <div className="design-kicker">STARLYNK / DESIGN SYSTEM</div>
        <h1>让灵感，有章可循。</h1>
        <p className="design-lead">黑白构成秩序，色彩留给灵感。<br/>从设计 token 到使用约定，再到可以亲手操作的界面组合。</p>
        <div className="design-intro-bottom"><span>7 类 · 312 个原创组件 · MIT</span><nav aria-label="设计体系章节"><a href="#design-tokens">01 设计 token</a><a href="#design-guidelines">02 用法规范</a><a href="#design-examples">03 组合案例<ArrowUpRight size={13}/></a></nav></div>
      </header>

      <section className="design-section" aria-labelledby="design-tokens">
        <SectionHeading number="01" id="design-tokens" title="设计 token">先把共同语言说清楚。以下数值核对自站点代码，不另造一套视觉系统。</SectionHeading>
        <div className="design-subheading"><h3>黑 / 白两套配色</h3><p>来源：src/index.css 的 :root 与 :root[data-scheme="white"]。八位色值保留 alpha。</p></div>
        <div className="design-table-wrap"><table className="design-table design-theme-table"><caption className="sr-only">站点主题 CSS 变量</caption><thead><tr><th scope="col">变量名称</th><th scope="col">黑色方案</th><th scope="col">白色方案</th><th scope="col">用途</th></tr></thead><tbody>{themeTokens.map(([name, black, white, usage]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><Swatch value={black}/></td><td><Swatch value={white}/></td><td>{usage}</td></tr>)}</tbody></table></div>
        <div className="design-subheading"><h3>舞台与强调色盘</h3><p>舞台承载预览，强调色留在组件里；它们与站点的黑白界面各司其职。</p></div>
        <div className="design-stage-grid">{stageTokens.map(([name, value, usage]) => <div className="design-stage-token" key={name}><Swatch value={value}/><code>{name}</code><span>{usage}</span></div>)}</div>
        <p className="design-note"><code>--site-stage</code> / <code>--site-stage-ink</code>：默认分别引用深色舞台 / 深色 ink；白色方案引用浅色舞台 / 浅色 ink。详情页可单独切换舞台，不改变全站方案。</p>
        <div className="design-palette">{paletteTokens.map((value, index) => <div key={value}><div className="design-palette-swatch" style={{ background: value }}/><code>--color-{index + 1}</code><span>{value}</span><small>{['浅色光斑 / 渐变起点', '粉色高光', '紫色过渡', '紫色中间层', '深紫强调', '渐变深色端'][index]}</small></div>)}</div>
        <p className="design-note">来源：:root 与 .card-stage 的默认色盘。组件按自身样式消费这些颜色；背景组件也有各自的 palette 参数，详情页可选择配色。</p>
        <div className="design-token-columns"><TokenTable title="间距 · 从现有 CSS 归纳" rows={spacingTokens}/><TokenTable title="圆角 · 从现有 CSS 归纳" rows={radiusTokens}/></div>
        <p className="design-note">这些是实际使用档位，尚未定义为统一的 spacing / radius CSS 变量；并非穷举所有尺寸。</p>
        <TokenTable title="字号 · 标题、正文与辅助层级" rows={typeTokens}/>
        <p className="design-note">数值来自桌面基础规则，响应式规则会覆盖部分标题；rem 保留源码单位。站点字体栈为 "PingFang SC", "Microsoft YaHei", ui-sans-serif, system-ui, sans-serif。</p>
        <TokenTable title="动效 · 常用时长与减少动态" rows={[
          ['控件反馈', '.2s', '搜索框、分类按钮、复制按钮、主题色块的 transition'],
          ['卡片与主操作', '.25s', '目录卡片阴影 / 边框、首页按钮位移与背景的 transition'],
          ['减少动态 · 全站', '.01ms !important', 'prefers-reduced-motion: reduce 时，全局 transition-duration；scroll-behavior: auto'],
          ['减少动态 · 预览', 'animation: none / transition: none', '组件作用域的 reduce 规则关闭动画与过渡；保留操作结果。星点背景停止漂移，首页按钮取消位移'],
        ]}/>
        <p className="design-note">上述站点 transition 未显式指定缓动，使用 CSS 默认 ease；具体组件以其源码为准，不统一替换缓动曲线。</p>
      </section>

      <section className="design-section" aria-labelledby="design-guidelines">
        <SectionHeading number="02" id="design-guidelines" title="用法规范">按真实分类组织界面。先确定信息与操作，再挑选适合的动效。</SectionHeading>
        <div className="design-rules">{rules.map(([category, title, body], index) => <article key={category} className="design-rule"><div className="design-rule-meta"><span>0{index + 1} / {category}</span><Link to={`/?category=${encodeURIComponent(category)}#catalog`}>{catalog.filter(item => item.category === category).length} 个<ArrowUpRight size={13}/></Link></div><h3>{title}</h3><p>{body}</p></article>)}</div>
        <div className="design-common"><h3>从站点预览，接到你的项目</h3><ol>
          <li><strong>主题与舞台分开设置。</strong>顶栏黑 / 白切换保存在 <code>localStorage['starlynk-color-scheme']</code>，值为 black / white。详情舞台单独控制；提供 dark 属性的组件按该属性适配，其他组件以自身 API 为准。</li>
          <li><strong>先调参数，再复制。</strong>详情页参数台会同步当前预览、提示词与导出源码；宿主的回调演示记录仅用于本页，业务回调由你接入。</li>
          <li><strong>复制 JSX。</strong>详情选择 JSX 格式后复制源码，保存为 .jsx，在配置好 JSX 编译与 Tailwind CSS 的 React 项目中导入。按文件头的依赖、默认参数和用法接入，并让 Tailwind 扫描组件目录；保留随文件导出的 MIT 许可。</li>
          <li><strong>复制提示词。</strong>把详情页的当前提示词交给 AI 继续改造；生成后核对参数、交互与减少动态行为，再接入项目。</li>
          <li><strong>CLI 拉取。</strong>在本仓库根目录执行下方命令，默认写入 ./starlynk-components。CLI 目前未发布 npm；拉取的是原始 JSX，详情页调整的参数需在调用时传入。已有文件默认跳过，--force 可覆盖；依赖与 Tailwind 扫描要求同上。</li>
        </ol><pre tabIndex={0} aria-label="本地 CLI 接入命令">{'node packages/cli/bin/starlynk.js add btn-01\nnode packages/cli/bin/starlynk.js add 按钮 --dry-run'}</pre></div>
      </section>

      <section className="design-section" aria-labelledby="design-examples">
        <SectionHeading number="03" id="design-examples" title="组合案例">同一套组件，走进三个真实界面场景。预览可操作，组件名称可进入详情。</SectionHeading>
        <article className="design-example"><div className="design-example-heading"><div><span className="design-kicker">A / PREFERENCES</span><h3>一个安静的设置页</h3><p>开关负责启停，分段负责频率，按钮负责确认。保存仅在本次预览生效。</p></div><ComponentLinks ids={['int-01', 'cmp-03', 'btn-06', 'btn-01']}/></div><Scene label="设置页组合预览"><SettingsExample dark={dark}/></Scene></article>
        <article className="design-example"><div className="design-example-heading"><div><span className="design-kicker">B / INBOX</span><h3>让反馈落在消息旁</h3><p>卡片整理上下文，侧滑通知提供短反馈。点击「显示通知」可重播，右上角可关闭。</p></div><ComponentLinks ids={['card-01', 'cmp-02']}/></div><Scene className="design-inbox" label="通知列表组合预览"><div className="design-inbox-summary"><Preview id="card-01" dark={dark} title="今天的灵感收件箱" description="两条更新，一次新的开始。把值得留住的想法，放在这里。" symbol="✳"/></div><div className="design-inbox-content"><div className="design-demo-heading"><span>最近动态</span><small>02 UPDATES</small></div><ul className="design-inbox-list"><li><span>组件收藏已整理<small>保留下一次会用到的灵感</small></span><time>刚刚</time></li><li><span>本周灵感已就位<small>从一个小组件开始新的界面</small></span><time>今天</time></li></ul><div className="design-toast-slot"><Preview id="cmp-02" title="灵感已就位" description="这是一条本地演示通知。"/></div></div></Scene></article>
        <article className="design-example"><div className="design-example-heading"><div><span className="design-kicker">C / FIRST IMPRESSION</span><h3>给首页一个有呼吸的开场</h3><p>有高度的 relative 容器承载背景，标题和按钮在前景。点击按钮进入真实组件详情。</p></div><ComponentLinks ids={['bg-02', 'txt-01', 'btn-01']}/></div><Scene className="design-hero-scene" label="带背景的首页区块预览"><Preview id="bg-02" palette="墨"/><div className="design-hero-content"><span className="design-kicker">A LITTLE SPARK, A NEW START</span><div className="design-title-slot"><Preview id="txt-01" title="把下一束灵感，带进界面。"/></div><p>从细微的交互，开始一次新的创造。</p><div className="design-hero-button"><HeroButton/></div></div></Scene></article>
      </section>
      <div className="design-end"><span>312 个小组件，让每个想法都有起点。</span><Link to="/#catalog">去发现组件<ArrowUpRight size={15}/></Link></div>
    </div>
  </main>;
}
function HeroButton() {
  const navigate = useNavigate();
  return <Preview id="btn-01" onClick={() => navigate('/component/bg-02')}>开始探索</Preview>;
}
