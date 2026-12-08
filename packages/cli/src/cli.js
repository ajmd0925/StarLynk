// MIT · Copyright (c) 2026 StarLynk · 本站原创
import path from 'node:path';
import { addComponents } from './add.js';
import { findLibrary, readCatalog } from './paths.js';
import { CATEGORIES, listIds } from './resolve.js';

const HELP = `StarLynk CLI — MIT · Copyright (c) 2026 StarLynk · 本站原创

用法 / Usage:
  starlynk add <id-or-prefix-or-category> [flags]
  starlynk list
  starlynk --help
  starlynk add --help

示例 / Examples:
  starlynk add btn-01 --out ./src/components
  starlynk add btn --dry-run
  starlynk add 按钮 -o ./starlynk-components

分类 / Categories: btn=按钮 txt=文字 bg=背景 card=卡片 load=加载 int=交互 cmp=组件

选项 / Flags (add):
  --out, -o <dir>  输出目录，默认 ./starlynk-components（相对当前工作目录）
  --dry-run        仅打印计划，不写文件或创建目录
  --force          覆盖已有文件；默认跳过
  --help, -h       显示帮助

STARLYNK_LIBRARY 可指定包含 {id}.jsx 的组件库目录。
直接复制原始 JSX 并补齐完整 MIT 许可；接入项目需 React 与 Tailwind CSS。
v1 使用本地库资源，尚未发布到 npm。`;

function parseAdd(args) {
  const options = { out: './starlynk-components', dryRun: false, force: false };
  let target;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--out' || arg === '-o') {
      const value = args[++i];
      if (!value || value.startsWith('-')) throw new Error(`${arg} 需要目录 / requires a directory`);
      options.out = value;
    } else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--force') options.force = true;
    else if (arg.startsWith('-')) throw new Error(`未知选项 / Unknown option: ${arg}`);
    else if (target) throw new Error('add 只接受一个目标 / accepts one target');
    else target = arg;
  }
  if (!target) throw new Error('缺少目标 / Missing target. 使用 starlynk add --help 查看用法。');
  return { target, ...options };
}

export async function runCli(args, { cwd = process.cwd(), env = process.env, log = console.log } = {}) {
  if (!args.length || args[0] === '--help' || args[0] === '-h' ||
      (args[0] === 'add' && args.some(arg => arg === '--help' || arg === '-h'))) {
    log(HELP);
    return;
  }
  const [command, ...rest] = args;
  if (command === 'add') {
    const { target, out, dryRun, force } = parseAdd(rest);
    const libraryDir = await findLibrary(env, cwd);
    return addComponents(target, { libraryDir, outDir: path.resolve(cwd, out), dryRun, force, log });
  }
  if (command === 'list') {
    if (rest.length) throw new Error('用法 / Usage: starlynk list');
    const libraryDir = await findLibrary(env, cwd);
    const ids = await listIds(libraryDir);
    const catalog = await readCatalog(libraryDir);
    for (const [prefix, category] of Object.entries(CATEGORIES)) {
      log(`${prefix}\t${category}\t${ids.filter(id => id.startsWith(`${prefix}-`)).length}`);
    }
    log('');
    for (const id of ids) log(`${id}\t${catalog.get(id)?.name ?? ''}`);
    return;
  }
  throw new Error(`未知命令 / Unknown command: ${command}. 使用 starlynk --help 查看用法。`);
}
