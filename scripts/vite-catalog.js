import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const modules = ['virtual:catalog-metadata', 'virtual:catalog-prompts'];
const resolvedModules = modules.map(id => `\0${id}`);

// Both modules are derived on demand, so catalog.json stays the only editable data.
export default function catalogPlugin({ catalogPath = fileURLToPath(new URL('../src/data/catalog.json', import.meta.url)) } = {}) {
  return {
    name: 'starlynk-catalog',
    resolveId(id) {
      if (modules.includes(id)) return `\0${id}`;
    },
    async load(id) {
      if (!resolvedModules.includes(id)) return;
      this.addWatchFile(catalogPath);
      const catalog = JSON.parse(await readFile(catalogPath, 'utf8'));
      const data = id === resolvedModules[0]
        ? catalog.map(({ prompt, ...metadata }) => metadata)
        : Object.fromEntries(catalog.map(({ id, prompt }) => [id, prompt]));
      return `export default ${JSON.stringify(data)};`;
    },
    handleHotUpdate({ file, server }) {
      if (file !== catalogPath) return;
      return resolvedModules.map(id => server.moduleGraph.getModuleById(id)).filter(Boolean);
    },
  };
}
