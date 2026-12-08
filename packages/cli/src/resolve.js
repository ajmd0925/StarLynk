// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { readdir } from 'node:fs/promises';

export const CATEGORIES = Object.freeze({
  btn: '按钮', txt: '文字', bg: '背景', card: '卡片',
  load: '加载', int: '交互', cmp: '组件',
});

export async function listIds(libraryDir) {
  const entries = await readdir(libraryDir, { withFileTypes: true });
  return entries
    .filter(entry => entry.isFile() && /^(btn|txt|bg|card|load|int|cmp)-\d+\.jsx$/.test(entry.name))
    .map(entry => entry.name.slice(0, -4))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

export async function resolveTarget(target, libraryDir) {
  const ids = await listIds(libraryDir);
  if (ids.includes(target)) return [target];
  const prefix = Object.hasOwn(CATEGORIES, target)
    ? target
    : Object.keys(CATEGORIES).find(key => CATEGORIES[key] === target);
  const matches = prefix ? ids.filter(id => id.startsWith(`${prefix}-`)) : [];
  if (!matches.length) {
    throw new Error(`未知目标 / Unknown target: ${target}. 使用 starlynk list 查看组件；支持 btn-01、btn、按钮等。`);
  }
  return matches;
}
