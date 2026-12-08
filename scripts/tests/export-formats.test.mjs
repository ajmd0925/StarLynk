// MIT · Copyright (c) 2026 StarLynk · 本站原创
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse } from '@babel/parser';
import { transform } from 'esbuild';
import { createLiveExport, getPropConsoleModel } from '../../src/utils/propConsole.js';
import { EXPORT_FORMATS, HTML_LIMITATIONS, formatExport } from '../../src/utils/exportFormats.js';
import { prepareExportSource, getExportApi } from '../../src/utils/prepareExportSource.js';
import { rewriteBackgroundSource } from '../../src/utils/backgroundPaletteText.js';
import { backgroundPalettes } from '../../src/data/backgroundPalettes.js';

const items = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));
const raw = id => fs.readFileSync(`src/library/${id}.jsx`, 'utf8');
function live(id, knobValues = {}, extra = {}) {
  const source = raw(id), item = items.find(item => item.id === id);
  return createLiveExport({ source, item, model: getPropConsoleModel(source, id), knobValues, dark: false, ...extra });
}
const body = html => html.split('<body>')[1].split('</body>')[0];

test('all 300 formats retain MIT, JSX compatibility, parseable TSX and useful HTML with scoped CSS', async () => {
  assert.deepEqual(EXPORT_FORMATS.map(f => f.id), ['jsx', 'tsx', 'html']);
  for (const item of items) {
    const snapshot = live(item.id);
    assert.equal(snapshot.exports.jsx, snapshot.exportedSource, item.id);
    assert.equal(snapshot.usageByFormat.jsx, snapshot.usageSnippet, item.id);
    assert.equal(formatExport(snapshot.exportedSource, item), snapshot.exportedSource);
    for (const source of Object.values(snapshot.exports)) {
      assert.ok(source.includes('MIT License'), item.id);
      assert.ok(source.includes('Copyright (c) 2026 StarLynk'), item.id);
    }
    const ast = parse(snapshot.exports.tsx, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
    assert.ok(ast.program.body.some(n => n.type === 'ExportNamedDeclaration' && n.declaration.type === 'TSInterfaceDeclaration'), item.id);
    await transform(snapshot.exports.tsx, { loader: 'tsx', jsx: 'automatic' });
    assert.ok(snapshot.exports.tsx.includes(`保存为 ${item.id}.tsx`), item.id);
    assert.ok(snapshot.usageByFormat.tsx.includes(`./${item.id}.tsx`), item.id);
    assert.ok(snapshot.exports.html.includes(`.ui-${item.id}`), item.id);
    assert.match(body(snapshot.exports.html), /<(div|button|span|svg)/, item.id);
    assert.doesNotMatch(body(snapshot.exports.html), /\b(?:className|onClick|useState|undefined（可选）)\b/, item.id);
    for (const note of HTML_LIMITATIONS.slice(0, 3)) assert.ok(snapshot.exports.html.includes(note), item.id);
  }
});

test('button text, booleans and callbacks use the same knobs across all outputs', () => {
  const snapshot = live('btn-01', { children: '当前按钮文案', disabled: true });
  for (const source of Object.values(snapshot.exports)) assert.ok(source.includes('当前按钮文案'));
  assert.ok(snapshot.exports.tsx.includes('"disabled"?: boolean'));
  assert.ok(snapshot.exports.tsx.includes('"onClick"?: (...args: any[]) => void'));
  assert.ok(snapshot.exports.tsx.includes("\"children\"?: import('react').ReactNode"));
  assert.ok(snapshot.usageByFormat.tsx.includes('children={"当前按钮文案"} disabled={true}'));
  assert.match(body(snapshot.exports.html), /<button[^>]* disabled[^>]*>当前按钮文案<\/button>/);
  assert.ok(snapshot.exports.html.includes('padding-left:1.5rem;padding-right:1.5rem'));
  assert.ok(snapshot.exports.html.includes('border-radius:9999px'));
});

test('loader snapshot resolves numeric bounds, CSS variables, SVG attributes and ARIA', () => {
  const snapshot = live('load-01', { size: 72, duration: 640, color: '#123456', label: '自定义加载', paused: true });
  const html = body(snapshot.exports.html);
  for (const text of ['width="72"', 'height="72"', '--orbit-duration:640ms', '--inner-duration:960ms', 'stroke="#123456"', 'aria-label="自定义加载"', 'data-paused="true"', 'stroke-width="2"']) assert.ok(html.includes(text), text);
  assert.ok(snapshot.exports.tsx.includes('size = 72'));
});

test('controlled toggles keep optional signatures and snapshot both fixed and initial states', () => {
  for (const [checked, defaultChecked, active] of [[true, false, true], [false, true, false], [undefined, true, true], [undefined, false, false]]) {
    const snapshot = live('int-01', { checked, defaultChecked, 'aria-label': '当前开关' });
    assert.equal(getExportApi(snapshot.exports.jsx).props.find(p => p.name === 'checked').defaultValue, 'undefined');
    assert.ok(snapshot.exports.tsx.includes('"checked"?: boolean'));
    assert.match(snapshot.exports.tsx, /checked = undefined/);
    assert.equal(snapshot.usageByFormat.tsx.includes('checked={'), checked !== undefined);
    const html = body(snapshot.exports.html);
    assert.ok(html.includes(`aria-checked="${active}"`));
    assert.ok(html.includes(active ? '已开启' : '已关闭'));
    assert.ok(html.includes('aria-label="当前开关"'));
    assert.equal(html.includes('class="toggle on"'), active);
  }
});

test('background snapshot resolves palettes, finite speed, intensity and deterministic useId', () => {
  const palette = backgroundPalettes.find(p => p.label === '青');
  const options = { paletteRewriter: source => rewriteBackgroundSource(source, palette) };
  const snapshot = live('bg-01', { palette: '青', speed: 2, intensity: .7, paused: true }, options);
  const html = snapshot.exports.html;
  for (const text of ['position:relative;height:360px', '--color-1:#BDF5FA', '--motion-speed:2', '--bg-intensity:0.7', 'data-paused="true"', 'mist-sl-bg-01-0', '<feTurbulence']) assert.ok(html.includes(text), text);
  assert.equal(html, live('bg-01', { palette: '青', speed: 2, intensity: .7, paused: true }, options).exports.html);
  assert.ok(live('bg-08', { speed: 3 }).exports.html.includes('--size:'));
});

test('HTML escapes text, attributes, style terminators and strips events without executing source', () => {
  const text = '</style><script>alert("x")</script> & */ <!--';
  const snapshot = live('btn-01', { children: text, disabled: false });
  assert.ok(body(snapshot.exports.html).includes('&lt;/style&gt;&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; */ &lt;!--'));
  assert.doesNotMatch(body(snapshot.exports.html), /<script| disabled|onClick/);
  const item = { id: 'demo', name: '示例 --> <script>', category: '组件' };
  const source = prepareExportSource(`export default function Demo({ label='初始', items=['甲','乙'], count=3, onChange=undefined }={}) {
    const [active]=useState(true); useEffect(()=>{throw new Error('must not execute')},[]);
    const mystery = unsupported();
    const unresolvedList = [mystery].join(',');
    return <div className="ui-demo" style={{padding:count,opacity:.5}} onClick={()=>alert('no')}><input disabled={false} aria-checked={false} defaultChecked={true}/>{items.map((text,i)=><span key={i}>{text}</span>)}{active?'开启':'关闭'}{mystery}<style>{\`.ui-demo{color:red}\`}</style></div>;
  }`, item);
  const html = formatExport(source, item, { format: 'html' });
  for (const text of ['甲', '乙', '开启', 'padding:3px;opacity:0.5', 'aria-checked="false" checked', '部分运行时表达式']) assert.ok(html.includes(text), text);
  assert.doesNotMatch(body(html), /onClick|disabled|script/);
  const fallback = formatExport('invalid JSX <style>{`.ui-demo{color:red}`}</style>', item, { format: 'html', knobValues: { label: '保底文案' } });
  for (const text of ['保底文案', '.ui-demo{color:red}', '暂不支持完整静态解析', 'MIT License']) assert.ok(fallback.includes(text));
  assert.throws(() => formatExport(source, item, { format: 'bad' }), /不支持/);
});

test('TSX types cover aliases, primitive arrays, callbacks and unsupported defaults', () => {
  const item = { id: 'demo', name: '示例', category: '组件' };
  const source = prepareExportSource(`export default function Demo({'aria-label':label='标题', words=['甲','乙'], flags=[true,false], nums=[1,2], mixed=[1,'甲'], onChange=()=>{}, complex=helper()}={}) {return <div aria-label={label}/>}`, item);
  const tsx = formatExport(source, item, { format: 'tsx' });
  for (const text of ['"aria-label"?: string', '"words"?: Array<string>', '"flags"?: Array<boolean>', '"nums"?: Array<number>', '"mixed"?: Array<number | string>', '"complex"?: unknown']) assert.ok(tsx.includes(text), text);
  parse(tsx, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
});
