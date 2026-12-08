// The same single-file contract is used by the detail page and export verification.
export const MIT_LICENSE = `MIT License
Copyright (c) 2026 StarLynk · 本站原创

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

// Split only at the signature's top level: defaults can contain arrays, objects,
// calls, quoted commas and aliases (e.g. 'aria-label': label = '动态效果').
export function splitTopLevel(text, separator) {
  let depth = 0, quote = '', escaped = false, start = 0;
  const parts = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === quote) quote = '';
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
    if ('([{'.includes(c)) depth++;
    if (')]}'.includes(c)) depth--;
    if (c === separator && depth === 0) {
      // A default expression may itself contain an arrow or equality operator.
      if (separator === '=') return [text.slice(0, i).trim(), text.slice(i + 1).trim()];
      parts.push(text.slice(start, i).trim()); start = i + 1;
    }
  }
  parts.push(text.slice(start).trim());
  return parts;
}

export function getExportApi(source) {
  const match = source.match(/export\s+default\s+function\s+(\w+)\s*\(/);
  if (!match) throw new Error('StarLynk export requires a named default function');
  const rest = source.slice(match.index + match[0].length).trimStart();
  const props = [];
  if (rest.startsWith('{')) {
    let depth = 0, quote = '', escaped = false, end = 0;
    for (; end < rest.length; end++) {
      const c = rest[end];
      if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = ''; continue; }
      if ('\'"`'.includes(c)) { quote = c; continue; }
      if (c === '{') depth++;
      if (c === '}' && --depth === 0) break;
    }
    for (const entry of splitTopLevel(rest.slice(1, end), ',')) {
      if (!entry) continue;
      const [binding, ...value] = splitTopLevel(entry, '=');
      const key = splitTopLevel(binding, ':')[0].replace(/^['"]|['"]$/g, '');
      props.push({ name: key, defaultValue: value.join(' = ') || 'undefined（可选）' });
    }
  }
  return { name: match[1], props };
}

export function trimUnusedReactImports(source) {
  return source.replace(/import\s*\{\s*([^}]+)\s*\}\s*from\s*['"]react['"]\s*;?/g, (full, names) => {
    const body = source.replace(full, '');
    const kept = names.split(',').map(n => n.trim()).filter(Boolean).filter(name => {
      const id = name.split(/\s+as\s+/).pop().trim();
      return new RegExp(`\\b${id}\\b`).test(body);
    });
    return kept.length ? `import { ${kept.join(', ')} } from 'react';` : '';
  });
}

// Values come from the console's safe literal model, never executable input.
export function serializePropValue(value) {
  if (value === undefined) return 'undefined';
  if (typeof value === 'number' && !Number.isFinite(value)) throw new Error('参数必须是有限数值');
  if (value !== null && !['string', 'number', 'boolean'].includes(typeof value) &&
      !(Array.isArray(value) && value.every(v => v === null || ['string', 'number', 'boolean'].includes(typeof v)))) {
    throw new Error('只支持文本、布尔值、有限数值或基础值数组');
  }
  if (Array.isArray(value) && value.some(v => typeof v === 'number' && !Number.isFinite(v))) throw new Error('参数必须是有限数值');
  // Keep usage examples safe inside the license header without changing text.
  return JSON.stringify(value).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').replace(/\*\//g, '*\\/');
}

export function rewriteExportDefaults(source, knobValues = {}) {
  // Optional runtime inputs stay optional. A fixed console state belongs to
  // the usage call site, otherwise importing the file silently controls it.
  const runtimeProps = new Set(getExportApi(source).props.filter(p => /^undefined/.test(p.defaultValue)).map(p => p.name));
  const match = source.match(/export\s+default\s+function\s+\w+\s*\(\s*\{/);
  if (!match) return source;
  const start = match.index + match[0].length;
  let depth = 1, quote = '', escaped = false, end = start;
  for (; end < source.length; end++) {
    const c = source[end];
    if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = ''; continue; }
    if ('\'"`'.includes(c)) { quote = c; continue; }
    if (c === '{') depth++;
    if (c === '}' && --depth === 0) break;
  }
  const entries = splitTopLevel(source.slice(start, end), ',').map(entry => {
    if (!entry) return entry;
    const [binding] = splitTopLevel(entry, '=');
    const key = splitTopLevel(binding, ':')[0].replace(/^['"]|['"]$/g, '');
    if (/^on[A-Z]/.test(key) || runtimeProps.has(key) || !Object.hasOwn(knobValues, key)) return entry;
    return `${binding} = ${serializePropValue(knobValues[key])}`;
  });
  return source.slice(0, start) + entries.join(', ') + source.slice(end);
}

export function buildUsageSnippet(item, source, knobValues = {}) {
  const { name, props } = getExportApi(source);
  const attributes = props.filter(p => !/^on[A-Z]/.test(p.name) && Object.hasOwn(knobValues, p.name) && knobValues[p.name] !== undefined)
    .map(p => ` ${p.name}={${serializePropValue(knobValues[p.name])}}`).join('');
  const usage = `<${name}${attributes} />`;
  return [
    `import ${name} from './${item.id}.jsx';`,
    item.category === '背景'
      ? `<div style={{ position: 'relative', height: 360, overflow: 'hidden' }}>${usage}</div>`
      : usage,
  ].join('\n');
}

// Keep restoration rules identical in the prompt appendix and file header.
export const EXPORT_PARAMETER_NOTES = [
  '签名保留：可选受控参数的签名默认值保持 undefined；禁止把当前固定的 checked/value 等值写成签名默认值。',
  '调用处固定：可选受控参数中非 undefined 的当前值，只能在「当前调用」/用法的 JSX 调用处显式传入；不得写入签名默认值，也不得只写入内部状态初始值。',
  '可写入签名默认的内容参数：普通文案、数值、非可选布尔值及 defaultChecked/defaultValue 等，签名默认值与当前调用均须匹配当前参数。',
  '受控交互：以参数 !== undefined 判定受控；受控点击只回调请求，不改变显示状态，等待父级更新。',
  '未固定：值为 undefined 的可选参数不传入 JSX 调用；省略受控参数才使用 defaultChecked/defaultValue 或内部初始值。',
];

export function getExportLayoutNotes(item) {
  return [
    '布局契约：根节点按内容尺寸；仅在宿主已有明确尺寸时，才可用 width/height:100% 或 absolute inset:0 填充宿主。',
    '视口禁用：禁止 min-height:100vh/100svh/100dvh、h-screen、min-h-screen 或 position:fixed 全视口根节点。',
    item.category === '背景'
      ? '背景仅在 relative 且有明确高度的父容器内 absolute inset:0 铺满，不占据浏览器视口；复制用法已包含明确高度的宿主。'
      : '舞台背景由宿主提供；组件根背景透明或 inherit，禁止在控件背后绘制整块紫色舞台面板；当前调用由页面宿主承载，不要另造 100vh 包装。',
    '整页接入：粘贴到整页路由时由页面设置宿主尺寸，组件本身不得占据浏览器视口。',
  ];
}

export function prepareExportSource(rawSource, item, { paletteRewriter, knobValues } = {}) {
  let source = typeof paletteRewriter === 'function' ? paletteRewriter(rawSource) : rawSource;
  if (knobValues) source = rewriteExportDefaults(source, knobValues);
  source = trimUnusedReactImports(source).replace(/\n{3,}/g, '\n\n').trim();
  const { props } = getExportApi(source);
  const imports = [...source.matchAll(/^\s*import\s+(?:[^;'"]+?\s+from\s*)?['"]([^'"]+)['"]/gm)].map(m => m[1]);
  const dependencies = [...new Set(['react', ...imports.filter(name => name !== 'react')])];
  if (dependencies.some(name => name.startsWith('.') || name.startsWith('/'))) throw new Error('单文件导出不能依赖本站文件');
  const notes = [
    `StarLynk · ${item.name}（${item.id}）`,
    `保存为 ${item.id}.jsx。依赖：${dependencies.join('、')}。宿主已配置 Tailwind CSS；无需 StarLynk 包。`,
    '用法（在宿主组件的 JSX 中渲染第二行）：',
    ...buildUsageSnippet(item, source, knobValues).split('\n'),
    `Props / 默认值：${props.length ? '' : '无；直接渲染。'}`,
    ...props.map(prop => `  ${prop.name} = ${prop.defaultValue}`),
    ...EXPORT_PARAMETER_NOTES,
    ...getExportLayoutNotes(item),
    /--color-[1-6]/.test(source) ? '配色：--color-1…6 可由父级覆盖，未设置时使用源码默认色。' : null,
    '样式已内联；保留焦点与 prefers-reduced-motion 降级规则。',
    '', MIT_LICENSE,
  ].filter(line => line !== null).join('\n');
  // Protect the enclosing comment if a caller supplies arbitrary catalog text.
  return `/**\n${notes.replace(/\*\//g, '* /').split('\n').map(line => ` * ${line}`).join('\n')}\n */\n${source}\n`;
}
