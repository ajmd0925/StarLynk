import fs from 'node:fs';
import { parse } from '@babel/parser';
import traverseModule from '@babel/traverse';
import { getExportApi } from '../src/utils/prepareExportSource.js';
const traverse = traverseModule.default;
const fix = process.argv.includes('--fix');
const catalog = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));
const results = [];
for (const item of catalog) {
  const file = `src/library/${item.id}.jsx`;
  const original = fs.readFileSync(file, 'utf8');
  const ast = parse(original, { sourceType: 'module', plugins: ['jsx'] });
  const edits = [], changes = [];
  traverse(ast, {
    ImportDeclaration(path) {
      if (path.node.source.value !== 'react') return;
      const kept = path.node.specifiers.filter(spec => path.scope.getBinding(spec.local.name)?.referenced);
      if (kept.length === path.node.specifiers.length) return;
      changes.push('unusedReactImports');
      edits.push([path.node.start, path.node.end, kept.length ? `import { ${kept.map(s => s.imported.name === s.local.name ? s.local.name : `${s.imported.name} as ${s.local.name}`).join(', ')} } from 'react';` : '']);
    },
    ExportDefaultDeclaration(path) {
      const fn = path.node.declaration;
      if (fn.type !== 'FunctionDeclaration') return;
      const param = fn.params[0];
      if (param?.type === 'ObjectPattern') {
        edits.push([param.end, param.end, ' = {}']); changes.push('propsObjectDefault');
      }
      const obj = param?.type === 'AssignmentPattern' ? param.left : param;
      for (const prop of obj?.properties || []) {
        if (prop.type === 'ObjectProperty' && prop.value.type === 'Identifier') {
          edits.push([prop.value.end, prop.value.end, ' = undefined']); changes.push('optionalPropDefault');
        }
      }
    },
    JSXOpeningElement(path) {
      if (path.node.name.name === 'button' && !path.node.attributes.some(a => a.name?.name === 'type')) {
        edits.push([path.node.name.end, path.node.name.end, ' type="button"']); changes.push('buttonType');
      }
    },
  });
  let source = original;
  for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0])) source = source.slice(0, start) + value + source.slice(end);
  const interactive = /<(button|input|select|textarea|a)\b|tabIndex=/.test(source);
  if (interactive && !source.includes('focus-visible')) {
    const rule = `.ui-${item.id} :focus-visible{outline:2px solid #E86AFD;outline-offset:4px}`;
    source = source.replace('<style>{`', '<style>{`' + rule); changes.push('focusVisible');
  }
  // Include the root and its pseudo elements, which descendant-only media rules miss.
  const rootRule = `@media(prefers-reduced-motion:reduce){.ui-${item.id},.ui-${item.id}::before,.ui-${item.id}::after,.ui-${item.id} *,.ui-${item.id} *::before,.ui-${item.id} *::after{animation:none!important;transition:none!important}}`;
  if (!source.includes(rootRule)) { source = source.replace('`}</style>', rootRule + '`}</style>'); changes.push('rootReducedMotion'); }
  if (fix && source !== original) fs.writeFileSync(file, source);
  const checked = fix ? source : original;
  parse(checked, { sourceType: 'module', plugins: ['jsx'] });
  const gaps = fix ? [] : changes.map(change => `pending safe fix: ${change}`);
  if (!checked.includes('prefers-reduced-motion')) gaps.push('missing reduced motion');
  if (interactive && !checked.includes('focus-visible')) gaps.push('missing focus');
  if (/from ['"](?!react['"])/.test(checked)) gaps.push('non-React import');
  for (const section of ['舞台','外观','文案/内容','动效/交互','禁止','验收']) if (!item.prompt.includes(`【${section}】`)) gaps.push(`prompt ${section}`);
  const reviewCandidates = {
    jsLoopWithoutLiveMediaSubscription: /(requestAnimationFrame|setInterval)\(/.test(checked) && !/addEventListener\(['"]change['"]/.test(checked),
    cssLayoutTransition: /transition:[^;{}]*(?:\btop\b|\bleft\b|\bwidth\b|\bheight\b|grid-template)/.test(checked),
  };
  results.push({ id: item.id, category: item.category, changes: [...new Set(changes)], props: getExportApi(checked).props, gaps, reviewCandidates });
}
const summary = Object.fromEntries([...new Set(catalog.map(i => i.category))].map(category => {
  const group = results.filter(i => i.category === category);
  return [category, { total: group.length, changed: group.filter(i => i.changes.length).length, gaps: group.filter(i => i.gaps.length).length, jsLoopReviewCandidates: group.filter(i => i.reviewCandidates.jsLoopWithoutLiveMediaSubscription).length, layoutTransitionReviewCandidates: group.filter(i => i.reviewCandidates.cssLayoutTransition).length }];
}));
console.log(JSON.stringify({ mode: fix ? 'fix' : 'audit', summary, results }, null, 2));
if (results.some(i => i.gaps.length)) process.exitCode = 1;
