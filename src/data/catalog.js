import { createElement, lazy, Suspense } from 'react';
import items from 'virtual:catalog-metadata';
const modules = import.meta.glob('../library/*.jsx');
const sources = import.meta.glob('../library/*.jsx', { query: '?raw', import: 'default' });
export const categories = ['全部', '按钮', '文字', '背景', '卡片', '加载', '交互', '组件'];
export const catalog = items.map(item => {
  const Preview = lazy(modules[`../library/${item.id}.jsx`]);
  function Component(props) {
    return createElement(Suspense, { fallback: createElement('span', { role: 'status', className: 'preview-loading' }, '预览准备中…') }, createElement(Preview, props));
  }
  let sourceRequest;
  function loadSource() {
    sourceRequest ??= sources[`../library/${item.id}.jsx`]().catch(error => {
      sourceRequest = undefined;
      throw error;
    });
    return sourceRequest;
  }
  return { ...item, Component, loadSource };
});
// Interleave categories so the complete collection shows its variety immediately.
const order = ['btn', 'txt', 'bg', 'card', 'load', 'int', 'cmp'];
const groups = order.map(prefix => catalog.filter(item => item.id.startsWith(`${prefix}-`))
  .sort((a, b) => Number(a.id.split('-')[1]) - Number(b.id.split('-')[1])));
export const displayCatalog = Array.from({ length: Math.max(...groups.map(group => group.length)) }, (_, i) => groups.map(group => group[i])).flat().filter(Boolean);
