// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { stat, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export async function findLibrary(env = process.env, cwd = process.cwd()) {
  const override = env.STARLYNK_LIBRARY;
  const libraryDir = override
    ? path.resolve(cwd, override)
    : fileURLToPath(new URL('../../../src/library/', import.meta.url));
  try {
    if (!(await stat(libraryDir)).isDirectory()) throw new Error('not a directory');
  } catch {
    throw new Error(`找不到组件库 / Library not found: ${libraryDir}. 设置 STARLYNK_LIBRARY 指向包含 JSX 的目录。`);
  }
  return libraryDir;
}

// Catalog is optional display metadata; file discovery always uses the library.
export async function readCatalog(libraryDir) {
  try {
    const data = JSON.parse(await readFile(path.join(libraryDir, '../data/catalog.json'), 'utf8'));
    return new Map(Array.isArray(data) ? data.map(item => [item.id, item]) : []);
  } catch {
    return new Map();
  }
}
