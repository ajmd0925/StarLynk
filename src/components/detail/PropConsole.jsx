import { useEffect, useId, useRef, useState } from 'react';
import { isHexColor, validateControlValue } from '../../utils/propConsole.js';

import { getEmptyDemo, getNumberPresets } from '../../utils/propDemos.js';

const format = value => Array.isArray(value) ? JSON.stringify(value, null, 2) : String(value ?? '');
function PropControl({ control, value, values, onChange }) {
  const id = useId(), { name, label, type, optional } = control;
  const [draft, setDraft] = useState(() => format(value)), [error, setError] = useState('');
  const accepted = useRef(value);
  useEffect(() => {
    if (accepted.current !== value) { setDraft(format(value)); setError(''); accepted.current = value; }
  }, [value]);
  const presets = getNumberPresets(control), emptyDemo = getEmptyDemo(control);
  const inactive = optional && value === undefined;
  function change(input) {
    setDraft(input);
    const result = validateControlValue(control, input);
    if (!result.error && type === 'color' && !CSS.supports('color', input)) result.error = '请输入有效颜色，预览保留上次有效值。';
    setError(result.error || '');
    if (!result.error) { accepted.current = result.value; onChange(name, result.value); }
  }
  const props = { id, disabled: inactive, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-error` : undefined };
  const options = control.optionsFrom ? values[control.optionsFrom] || [] : control.options || [];
  const hex = isHexColor(value) ? value : '#000000';
  const color = hex.length <= 5 ? '#' + hex.slice(1, 4).split('').map(c => c + c).join('') : hex.slice(0, 7);
  return <div className="prop-field" data-prop={name}>
    <div className="prop-label"><label className="title-4" htmlFor={id}>{label}</label><code className="caption-5">{name}</code></div>
    {optional && <label className="prop-optional caption-5"><input type="checkbox" checked={!inactive} onChange={e => { setError(''); const next=control.optionsFrom ? options[0] : control.initialValue; onChange(name, e.target.checked ? next : undefined); }}/>启用{label}<span>启用后由参数固定，交互只请求变更；未启用使用内部状态</span></label>}
    {type === 'boolean' ? <label className="prop-checkbox caption-2"><input {...props} type="checkbox" checked={!!value} onChange={e => onChange(name, e.target.checked)}/><span>{value ? '已开启' : '已关闭'}</span></label>
      : type === 'select' ? <select {...props} className="prop-input caption-2" value={value ?? ''} onChange={e => onChange(name, e.target.value)}><option value="" disabled>请选择</option>{options.map(option => <option key={option} value={option}>{option}</option>)}</select>
      : type === 'array' || type === 'textarea' ? <textarea {...props} className="prop-input caption-2" rows={type === 'array' ? 3 : 2} value={draft} onChange={e => change(e.target.value)} spellCheck={false}/>
      : <div className="prop-input-row">{type === 'color' && <input type="color" className="prop-color" aria-label={`${label}取色`} disabled={inactive} value={color} onChange={e => change(e.target.value)}/>}
          <input {...props} className="prop-input caption-2" type={type === 'number' ? 'number' : 'text'} step={control.step ?? 'any'} min={control.min} max={control.max} value={draft} onChange={e => change(e.target.value)} spellCheck={false}/></div>}
    {(presets.length > 0 || emptyDemo) && <div className="prop-quick-actions" role="group" aria-label={`${label}演示`}>{presets.map(preset => <button type="button" key={preset.label} disabled={inactive} title={`${preset.label}：${preset.value}`} onClick={() => change(String(preset.value))}>{preset.label}<small>{preset.value}</small></button>)}{emptyDemo && <button type="button" disabled={inactive} onClick={() => { if (emptyDemo.value === undefined) { setError(''); onChange(name, undefined); } else change(format(emptyDemo.value)); }}>{emptyDemo.label}</button>}</div>}
    {presets.length > 0 && control.min === undefined && <span className="caption-5 prop-help">快捷值为演示范围，仍可手动输入其他有效数值。</span>}
    {type === 'array' && <span className="caption-5 prop-help">JSON 基础值数组，输入有效后即时预览</span>}
    {control.remount && <span className="caption-5 prop-help">更改后会重新播放预览</span>}
    {error && <span id={`${id}-error`} role="alert" className="caption-5 prop-error">{error}</span>}
  </div>;
}

export default function PropConsole({ model, values, onChange, onReset, resetKey, sourceError, onRetry, background = false }) {
  const callbacks = model?.skipped.filter(p => p.reason.startsWith('事件回调')) || [];
  return <section className="prop-console" aria-labelledby="prop-console-title" aria-busy={!model && !sourceError}>
    <div className="prop-console-heading"><div><div className="prop-console-title"><h2 id="prop-console-title" className="title-3">实时参数</h2>{model && <span className="prop-count caption-4">{model.controls.length} 项</span>}</div><p className="caption-2">调整即预览，复制带走当前参数。</p></div><button type="button" className="prop-reset button-sm" disabled={!model || (!model.controls.length && !model.api.props.some(p => p.name === 'dark'))} onClick={onReset}>{background ? '重置参数与配色' : '重置参数'}</button></div>
    {!model ? sourceError ? <p className="caption-2" role="alert">参数加载失败。<button type="button" className="prop-reset button-sm" onClick={onRetry}>重新加载</button></p> : <div className="prop-skeleton" role="status" aria-label="参数加载中"><span/><span/><span/></div>
      : model.controls.length ? <div className="prop-grid">{model.controls.map(control => <PropControl key={`${control.name}-${resetKey}`} control={control} value={values[control.name]} values={values} onChange={onChange}/>)}</div>
      : <p className="prop-empty caption-2">{model.api.props.some(p => p.name === 'dark') ? '此组件目前仅提供舞台参数，请使用上方浅色 / 深色切换。' : '此组件尚未提供可编辑的基础值参数，可继续预览与复制。'}</p>}
    {model && <div className="prop-console-notes caption-5">{model.api.props.some(p => p.name === 'dark') && <span>dark 随舞台切换，重置恢复签名默认值。</span>}{callbacks.length > 0 && <span>{callbacks.map(p => p.name).join('、')}：在预览中交互，查看上方回调记录</span>}{model.skipped.filter(p => p.reason === '没有可安全推断的基础值默认值').map(p => <span key={p.name}>{p.name}：复杂数据，暂不编辑</span>)}</div>}
    {model && <details className="prop-api"><summary>Props 文档 · {model.api.props.length} 项</summary><div className="prop-api-scroll" tabIndex={0} role="region" aria-label="Props 参数摘要"><table><thead><tr><th scope="col">参数</th><th scope="col">默认值</th><th scope="col">类型 / 说明</th></tr></thead><tbody>{model.api.props.map(prop => {
      const control = model.controls.find(c => c.name === prop.name), skipped = model.skipped.find(p => p.name === prop.name);
      const type = control?.type || (/^on[A-Z]/.test(prop.name) ? 'function · 预览内触发回调' : skipped?.reason || '未推断');
      return <tr key={prop.name}><th scope="row"><code>{prop.name}</code></th><td><code>{prop.defaultValue}</code></td><td>{type}{control?.optional ? ' · 可选，未固定时使用内部状态' : ''}</td></tr>;
    })}</tbody></table></div></details>}
  </section>;
}
