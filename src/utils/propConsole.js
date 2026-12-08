import { getExportApi, prepareExportSource, rewriteExportDefaults, buildUsageSnippet, serializePropValue, splitTopLevel, EXPORT_PARAMETER_NOTES, getExportLayoutNotes } from './prepareExportSource.js';
import { buildFormatExports } from './exportFormats.js';
import { propConsoleOverrides, propLabels } from '../data/propConsoleOverrides.js';

// Deliberately parse a literal subset. No eval/Function, imports, or client Babel.
export function parseDefaultLiteral(expression) {
  const text = expression.trim();
  if (text === 'undefined' || text === 'undefined（可选）') return { supported: true, value: undefined };
  if (text === 'true' || text === 'false') return { supported: true, value: text === 'true' };
  if (text === 'null') return { supported: true, value: null };
  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text) && Number.isFinite(Number(text))) return { supported: true, value: Number(text) };
  if (text.startsWith('[') && text.endsWith(']')) {
    const entries = text.slice(1, -1).trim() ? splitTopLevel(text.slice(1, -1), ',') : [];
    if (entries.at(-1) === '') entries.pop();
    const parsed = entries.map(parseDefaultLiteral);
    if (parsed.every(p => p.supported && p.value !== undefined && !Array.isArray(p.value))) return { supported: true, value: parsed.map(p => p.value) };
  }
  const quote = text[0];
  if ((quote === '"' || quote === "'" || quote === '`') && text.at(-1) === quote && !(quote === '`' && text.includes('${'))) {
    let value = '';
    for (let i = 1; i < text.length - 1; i++) {
      let c = text[i];
      if (c === quote || (c === '\n' && quote !== '`')) return { supported: false };
      if (c === '\\') {
        c = text[++i];
        if (i >= text.length - 1) return { supported: false };
        const escapes = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', '0': '\0' };
        if (c === 'u' || c === 'x') {
          const length = c === 'u' ? 4 : 2, hex = text.slice(i + 1, i + length + 1);
          if (!new RegExp(`^[0-9a-f]{${length}}$`, 'i').test(hex)) return { supported: false };
          value += String.fromCharCode(parseInt(hex, 16)); i += length; continue;
        }
        c = escapes[c] ?? c;
      }
      value += c;
    }
    return { supported: true, value };
  }
  return { supported: false };
}

export const isHexColor = value => typeof value === 'string' && /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(value);
export function getPropConsoleModel(source, id) {
  const api = getExportApi(source), overrides = propConsoleOverrides[id] || {};
  const controls = [], skipped = [], defaults = {};
  for (const prop of api.props) {
    const override = overrides[prop.name] || {};
    const parsed = parseDefaultLiteral(prop.defaultValue), value = parsed.value;
    let reason;
    if (/^on[A-Z]/.test(prop.name) || /=>|^function\b/.test(prop.defaultValue)) reason = '事件回调 · 预览中不可改';
    else if (prop.name === 'dark') reason = '由舞台切换控制';
    else if (prop.name === 'replay') reason = '由重新播放控制';
    else if (prop.name === 'className' || override.hide) reason = '布局或重复参数';
    else if (!parsed.supported || value === null || (value === undefined && !override.type)) reason = '没有可安全推断的基础值默认值';
    if (reason) { skipped.push({ ...prop, reason }); continue; }
    const sample = value === undefined ? override.initialValue : value;
    let type = Array.isArray(sample) ? 'array' : typeof sample;
    if (type === 'string') type = isHexColor(sample) || /color|colour|tint/i.test(prop.name) ? 'color' : sample.length > 60 || /\n/.test(sample) ? 'textarea' : 'text';
    if (override.options || override.optionsFrom) type = 'select';
    const control = { ...prop, type, label: propLabels[prop.name] || prop.name, optional: value === undefined,
      initialValue: sample, arrayTypes: type === 'array' ? [...new Set(sample.map(v => v === null ? 'null' : typeof v))] : undefined,
      remount: /^default[A-Z]/.test(prop.name), ...override };
    controls.push(control); defaults[prop.name] = value;
  }
  controls.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return { api, controls, skipped, defaults };
}

export function validateControlValue(control, input) {
  let value = input;
  if (control.type === 'number') {
    if (String(input).trim() === '') return { error: '请输入数值，预览保留上次有效值。' };
    value = Number(input);
    if (!Number.isFinite(value)) return { error: '请输入有限数值。' };
    if (control.min !== undefined && value < control.min) return { error: `最小值为 ${control.min}。` };
    if (control.max !== undefined && value > control.max) return { error: `最大值为 ${control.max}。` };
    if (control.step === 1 && !Number.isInteger(value)) return { error: '请输入整数。' };
  }
  if (control.type === 'array') {
    try { value = JSON.parse(input); } catch { return { error: '请输入有效 JSON 数组，例如 ["灵感","源码"]。' }; }
    if (!Array.isArray(value) || value.length > 100 || value.some(v => !control.arrayTypes.includes(v === null ? 'null' : typeof v) || (typeof v === 'number' && !Number.isFinite(v)))) return { error: '请保留原数组的基础值类型，最多 100 项，不支持对象或嵌套数组。' };
  }
  return { value };
}

// Pure handoff for Phase 3: current knobs, prompt text, complete source string.
// This assembles the current state only; it performs no restoration evaluation.
export function createLiveExport({ source, item, model, knobValues, dark, prompt = item.prompt, paletteRewriter }) {
  // A partial update still lists every authoritative knob. Explicit undefined
  // must win over defaults when an optional control is disabled again.
  const values = { ...model.defaults, ...knobValues };
  if (model.api.props.some(p => p.name === 'dark')) values.dark = dark;
  const current = Object.entries(values).map(([name, value]) => `${name} = ${serializePropValue(value)}`).join('\n');
  const apiLine = getExportApi(rewriteExportDefaults(source, values)).props.map(p => `${p.name}=${p.defaultValue}`).join('；');
  const updatedPrompt = prompt.replace(/\n*【当前参数】[\s\S]*$/, '').replace(/导出 API：[^\n]*/, () => `导出 API：${apiLine}。`);
  const usageSnippet = buildUsageSnippet(item, source, values);
  const exportedSource = prepareExportSource(source, item, { knobValues: values, paletteRewriter });
  return {
    knobValues: values,
    generatedPrompt: [
      updatedPrompt.trim(), '', '【当前参数】',
      '参数快照：以下参数优先于前文中的默认文案和数值，保留组件结构、动效与无障碍行为。',
      current || '无可编辑参数。', '',
      '还原规则：', ...EXPORT_PARAMETER_NOTES.map(note => `- ${note}`),
      '- 状态初值：固定受控值不得只写入 useState 初始值，必须在当前调用中显式传入。', '',
      '当前调用：', usageSnippet, '',
      ...getExportLayoutNotes(item),
      `舞台：${dark ? '深色' : '浅色'}。dark 由舞台切换控制；事件回调由接入方提供。`,
    ].join('\n'),
    exportedSource,
    ...buildFormatExports(exportedSource, item, values, usageSnippet),
    usageSnippet,
  };
}
