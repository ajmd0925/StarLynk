// MIT · Copyright (c) 2026 StarLynk · 本站原创
export function getNumberPresets(control) {
  if (control.type !== 'number') return [];
  const initial = Number(control.initialValue);
  if (!Number.isFinite(initial)) return [];
  const magnitude = Math.max(10, Math.abs(initial) * 2);
  const min = control.min ?? Math.min(0, -Math.abs(Math.min(initial, 0)) * 2);
  const max = control.max ?? Math.max(min + magnitude, initial * 2);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) return [];
  const step = control.step ?? (Number.isInteger(initial) ? 1 : 0.1);
  const middle = Math.min(max, Math.max(min, Number((min + Math.round(((max - min) / 2) / step) * step).toFixed(8))));
  return [{ label: '最小', value: min }, { label: '中间', value: middle }, { label: '最大', value: max }, { label: '默认', value: initial }];
}

export function getEmptyDemo(control) {
  if (control.type === 'text' || control.type === 'textarea') return { label: '清空内容', value: '' };
  if (control.type === 'array') return { label: '空数组', value: [] };
  if (control.type === 'select' && control.optional) return { label: '取消固定', value: undefined };
  return null;
}

// Take a bounded, synchronous snapshot; never retain DOM nodes or React events.
export function formatCallbackPayload(args) {
  const seen = new WeakSet();
  let budget = 30;
  function snapshot(value, depth = 0) {
    if (--budget < 0) return '…';
    if (typeof value === 'string') return value.length > 120 ? value.slice(0, 120) + '…' : value;
    if (value === null || typeof value === 'boolean' || typeof value === 'number') return value;
    if (value === undefined) return 'undefined';
    if (typeof value !== 'object') return `[${typeof value}]`;
    if (seen.has(value)) return '[循环引用]';
    if (depth > 2) return '…';
    seen.add(value);
    if (typeof value.type === 'string' && (value.target || value.currentTarget)) {
      const target = value.target || value.currentTarget;
      return { type: value.type, ...('value' in target ? { value: snapshot(target.value, depth + 1) } : {}), ...('checked' in target ? { checked: !!target.checked } : {}) };
    }
    if (Array.isArray(value)) return value.slice(0, 5).map(v => snapshot(v, depth + 1));
    return Object.fromEntries(Object.keys(value).slice(0, 5).map(key => [key, snapshot(value[key], depth + 1)]));
  }
  try {
    const output = args.length ? JSON.stringify(args.slice(0, 3).map(value => snapshot(value))) : '无参数';
    return output.length > 280 ? output.slice(0, 280) + '…' : output;
  } catch { return '载荷无法序列化'; }
}

export function createPreviewCallbacks(model, onEvent) {
  return Object.fromEntries((model?.api.props || []).filter(prop => /^on[A-Z]/.test(prop.name))
    .map(prop => [prop.name, (...args) => onEvent({ name: prop.name, payload: formatCallbackPayload(args) })]));
}
