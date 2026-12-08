import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse } from '@babel/parser';
import { transform } from 'esbuild';
import { getExportApi, prepareExportSource, rewriteExportDefaults, buildUsageSnippet } from '../../src/utils/prepareExportSource.js';
const catalog = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));

test('all catalog exports: license, actual dependency set, defaults, complete JSX, isolated imports', async () => {
  for (const item of catalog) {
    const raw = fs.readFileSync(`src/library/${item.id}.jsx`, 'utf8');
    const source = prepareExportSource(raw, item);
    const api = getExportApi(raw);
    const ast = parse(raw, { sourceType: 'module', plugins: ['jsx'] });
    const fn = ast.program.body.find(n => n.type === 'ExportDefaultDeclaration').declaration;
    const obj = fn.params[0]?.left;
    assert.deepEqual(api.props.map(p => p.name), obj?.properties.map(p => p.key.name || p.key.value) || [], item.id);
    for (const [index, prop] of (obj?.properties || []).entries()) {
      assert.equal(api.props[index].defaultValue, raw.slice(prop.value.right.start, prop.value.right.end), item.id);
    }
    assert.ok(source.includes('Permission is hereby granted'));
    assert.ok(source.includes('Copyright (c) 2026 StarLynk'));
    assert.ok(source.includes('依赖：react。'));
    assert.ok(source.includes(buildUsageSnippet(item, raw).replace(/\n/g, '\n * ')));
    const exported = parse(source, { sourceType: 'module', plugins: ['jsx'] });
    const copyFn = exported.program.body.find(n => n.type === 'ExportDefaultDeclaration').declaration;
    assert.equal(source.slice(copyFn.start, copyFn.end), raw.slice(fn.start, fn.end), item.id + ' retains implementation');
    assert.ok(exported.program.body.filter(n => n.type === 'ImportDeclaration').every(n => n.source.value === 'react'));
    await transform(source, { loader: 'jsx', jsx: 'automatic' });
  }
});

test('nested defaults, quoted commas, aliases and actual peer dependency notes', () => {
  const raw = `import { useState, useId } from 'react';
import { Check } from 'lucide-react';
export default function Demo({items=[{title:'a,b', ids:[1,2]}], 'aria-label':label='标题', onChange=undefined, format=(v) => v === 'a=b' ? v : 'a,b'} = {}) {
 const id=useId();return <button id={id} onClick={onChange} aria-label={label}><Check/>{items[0].title}</button>;
}`;
  const source = prepareExportSource(raw, { id: 'demo', name: '示例', category: '组件' });
  assert.ok(!source.includes('useState'));
  assert.ok(source.includes('依赖：react、lucide-react。'));
  assert.deepEqual(getExportApi(raw).props, [
    { name:'items', defaultValue:"[{title:'a,b', ids:[1,2]}]" },
    { name:'aria-label', defaultValue:"'标题'" },
    { name:'onChange', defaultValue:'undefined' },
    { name:'format', defaultValue:"(v) => v === 'a=b' ? v : 'a,b'" },
  ]);
});

test('single-file export rejects site-local dependencies', () => {
  assert.throws(() => prepareExportSource("import helper from '../helper';export default function Demo(){return <div/>}", { id:'demo',name:'示例',category:'组件' }), /本站文件/);
});

test('rewrites skip optional runtime inputs and callbacks; usage keeps false, zero and empty strings', () => {
  const raw = `export default function Demo({checked=undefined, value, selection=undefined, runtime=undefined /* runtime input */, onChange=()=>true, enabled=true, count=7, text='旧文案', defaultChecked=true, defaultValue=7} = {}) {return <div>{text}</div>}`;
  const item = { id: 'demo', name: '示例', category: '组件' };
  const values = { checked: false, value: 0, selection: '', runtime: 1, onChange: 'ignore', enabled: false, count: 0, text: '', defaultChecked: false, defaultValue: 0 };
  const rewritten = rewriteExportDefaults(raw, values), api = getExportApi(rewritten);
  for (const name of ['checked', 'value', 'selection', 'runtime', 'onChange']) {
    assert.equal(api.props.find(p => p.name === name).defaultValue, getExportApi(raw).props.find(p => p.name === name).defaultValue, name);
  }
  for (const [name, value] of Object.entries(values).filter(([name]) => ['enabled', 'count', 'text', 'defaultChecked', 'defaultValue'].includes(name))) {
    assert.equal(api.props.find(p => p.name === name).defaultValue, JSON.stringify(value), name);
  }
  const usage = buildUsageSnippet(item, rewritten, values);
  for (const attribute of ['checked={false}', 'value={0}', 'selection={""}', 'enabled={false}', 'count={0}', 'text={""}', 'defaultChecked={false}', 'defaultValue={0}']) assert.ok(usage.includes(attribute), attribute);
  assert.ok(!usage.includes('onChange='));
  const disabled = { ...values, checked: undefined, value: undefined, selection: undefined, runtime: undefined };
  const disabledUsage = buildUsageSnippet(item, rewriteExportDefaults(raw, disabled), disabled);
  for (const name of ['checked', 'value', 'selection', 'runtime']) assert.ok(!disabledUsage.includes(` ${name}=`), name);
  parse(prepareExportSource(raw, item, { knobValues: disabled }), { sourceType: 'module', plugins: ['jsx'] });
});

test('official component sources stay free of viewport sizing utilities', () => {
  for (const item of catalog) {
    const raw = fs.readFileSync(`src/library/${item.id}.jsx`, 'utf8');
    assert.doesNotMatch(raw, /\b100(?:vh|svh|dvh)\b|\b(?:min-)?h-screen\b/, item.id);
  }
});
