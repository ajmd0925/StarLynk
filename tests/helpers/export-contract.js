import { expect } from '@playwright/test';
import { getPropConsoleModel } from '../../src/utils/propConsole.js';
import { parse } from '@babel/parser';
import { prepareExportSource, getExportApi } from '../../src/utils/prepareExportSource.js';

export function expectExportContract(copied, raw, item, options = {}) {
  const model = getPropConsoleModel(raw, item.id);
  const knobValues = {...model.defaults};
  if (model.api.props.some(p => p.name === 'dark')) knobValues.dark = true;
  expect(copied).toBe(prepareExportSource(raw, item, {knobValues, ...options}));
  expect(copied).toContain('MIT License');
  expect(copied).toContain('Copyright (c) 2026 StarLynk');
  expect(copied).toContain(`from './${item.id}.jsx'`);
  expect(copied).toContain('Props / 默认值：');
  const ast = parse(copied, { sourceType: 'module', plugins: ['jsx'] });
  const exported = ast.program.body.find(n => n.type === 'ExportDefaultDeclaration');
  expect(exported.declaration.id.name).toBe(getExportApi(raw).name);
  expect(ast.program.body.filter(n => n.type === 'ImportDeclaration').every(n => n.source.value === 'react')).toBeTruthy();
}
