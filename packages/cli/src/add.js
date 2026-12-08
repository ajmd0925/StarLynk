// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { lstat, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { withMitLicense } from './license.js';
import { resolveTarget } from './resolve.js';

async function exists(file) {
  try {
    await lstat(file);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

export async function addComponents(target, { libraryDir, outDir, dryRun = false, force = false, log = console.log }) {
  const ids = await resolveTarget(target, libraryDir);
  let copied = 0;
  let skipped = 0;
  log(`匹配 / Matched ${ids.length} component(s) → ${outDir}`);
  if (!dryRun) await mkdir(outDir, { recursive: true });
  for (const id of ids) {
    const destination = path.join(outDir, `${id}.jsx`);
    if (await exists(destination) && !force) {
      log(`SKIP ${destination} (已存在；使用 --force 覆盖)`);
      skipped++;
      continue;
    }
    if (dryRun) {
      log(`WOULD COPY ${id}.jsx → ${destination}${force ? ' (--force)' : ''}`);
      copied++;
      continue;
    }
    const source = await readFile(path.join(libraryDir, `${id}.jsx`), 'utf8');
    try {
      await writeFile(destination, withMitLicense(source), { encoding: 'utf8', flag: force ? 'w' : 'wx' });
    } catch (error) {
      // Also preserve files created after the existence check.
      if (error.code !== 'EEXIST' || force) throw error;
      log(`SKIP ${destination} (已存在；使用 --force 覆盖)`);
      skipped++;
      continue;
    }
    log(`COPY ${destination}`);
    copied++;
  }
  log(`${dryRun ? 'Dry run: would copy' : 'Copied'} ${copied}; skipped ${skipped}.${dryRun ? ' 未写入任何文件。' : ''}`);
  return { matched: ids.length, copied, skipped };
}
