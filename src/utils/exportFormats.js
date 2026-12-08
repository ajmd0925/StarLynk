// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { parse } from '@babel/parser';
import { MIT_LICENSE, buildUsageSnippet } from './prepareExportSource.js';

export const EXPORT_FORMATS = [
  { id: 'jsx', label: 'JSX', ext: 'jsx', badge: 'JSX' },
  { id: 'tsx', label: 'TSX', ext: 'tsx', badge: 'TSX' },
  { id: 'html', label: 'HTML+CSS', ext: 'html', badge: 'HTML' },
];
export const HTML_LIMITATIONS = [
  '这是静态 HTML+CSS 快照，交互状态（如 useState 开关）按当前参数展开为静态结构',
  '高度依赖 React 的组件可能不完整；样式与结构仍可参考',
  '需要完整交互请改用 JSX/TSX',
  '保留 CSS 动画；常见 Tailwind 工具类已静态补齐，其余工具类或运行时效果可能需要手动调整。',
];
const readAst = source => parse(source, { sourceType: 'module', plugins: ['jsx'] });
const component = ast => ast.program.body.find(n => n.type === 'ExportDefaultDeclaration')?.declaration;
const properties = fn => (fn.params[0]?.left || fn.params[0])?.properties || [];
const propName = p => p.key.name ?? p.key.value;
const defaultNode = p => p.value.type === 'AssignmentPattern' ? p.value.right : null;

function literalType(node) {
  if (!node) return 'unknown';
  if (node.type === 'StringLiteral' || node.type === 'TemplateLiteral') return 'string';
  if (node.type === 'NumericLiteral' || node.type === 'UnaryExpression' && ['+', '-'].includes(node.operator)) return 'number';
  if (node.type === 'BooleanLiteral') return 'boolean';
  if (node.type === 'NullLiteral') return 'null';
  if (['ArrowFunctionExpression', 'FunctionExpression'].includes(node.type)) return '(...args: any[]) => void';
  if (node.type === 'ArrayExpression') return `Array<${[...new Set(node.elements.map(literalType))].join(' | ') || 'unknown'}>`;
  if (node.type === 'ObjectExpression' && node.properties.every(p => p.type === 'ObjectProperty' && !p.computed)) {
    return `{ ${node.properties.map(p => `${JSON.stringify(propName(p))}: ${literalType(p.value)}`).join('; ')} }`;
  }
  return 'unknown';
}

function toTsx(source, item, ast, knobValues) {
  const fn = component(ast), props = properties(fn), typeName = `${fn.id.name}Props`;
  const fields = props.map(p => {
    const name = propName(p), node = defaultNode(p);
    let type = literalType(node);
    if (/^on[A-Z]/.test(name)) type = '(...args: any[]) => void';
    else if (name === 'children') type = "import('react').ReactNode";
    else if (name === 'style') type = "import('react').CSSProperties";
    else if (type === 'unknown') {
      const partner = props.find(other => propName(other) === `default${name[0].toUpperCase()}${name.slice(1)}`);
      type = partner ? literalType(defaultNode(partner)) : knobValues[name] !== undefined ? typeof knobValues[name] : 'unknown';
      if (!['string', 'number', 'boolean'].includes(type) && !partner) type = 'unknown';
    }
    return `  ${JSON.stringify(name)}?: ${type};`;
  });
  const param = fn.params[0], pattern = param?.left || param;
  const declarationStart = ast.program.body.find(n => n.type === 'ExportDefaultDeclaration').start;
  const edits = [{ start: declarationStart, end: declarationStart, value: `export interface ${typeName} {\n${fields.join('\n')}\n}\n\n` }];
  if (pattern?.type === 'ObjectPattern') edits.push({ start: pattern.end, end: pattern.end, value: `: ${typeName}` });
  let result = source;
  for (const edit of edits.sort((a, b) => b.start - a.start)) result = result.slice(0, edit.start) + edit.value + result.slice(edit.end);
  const headerEnd = result.indexOf(' */');
  return result.slice(0, headerEnd).replaceAll(`${item.id}.jsx`, `${item.id}.tsx`).replace('依赖：', 'TypeScript React；依赖：').replace('宿主组件的 JSX', '宿主组件的 TSX') + result.slice(headerEnd);
}

// A bounded literal interpreter, not eval: only the expressions and pure helpers
// below are supported. Effects, event handlers and imported code never execute.
const UNKNOWN = Symbol('unresolved');
const isKnown = value => value !== UNKNOWN;
const safeKey = key => !['__proto__', 'constructor', 'prototype'].includes(String(key));
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const commentText = value => String(value).replace(/--/g, '—').replace(/>/g, '&gt;');
const walk = (node, visit) => {
  if (!node || typeof node !== 'object') return;
  if (node.type) visit(node);
  for (const [key, child] of Object.entries(node)) {
    if (['loc', 'start', 'end', 'comments', 'tokens'].includes(key)) continue;
    if (Array.isArray(child)) child.forEach(n => walk(n, visit));
    else if (child && typeof child === 'object') walk(child, visit);
  }
};

function snapshotInterpreter(item) {
  let budget = 40000, nextId = 0, unresolved = 0;
  const unknown = () => { unresolved++; return UNKNOWN; };
  function bind(pattern, value, env) {
    if (!pattern) return;
    if (pattern.type === 'Identifier') env[pattern.name] = value;
    else if (pattern.type === 'AssignmentPattern') bind(pattern.left, value === undefined ? evaluate(pattern.right, env) : value, env);
    else if (pattern.type === 'ArrayPattern') pattern.elements.forEach((p, i) => bind(p, value?.[i], env));
    else if (pattern.type === 'ObjectPattern') pattern.properties.forEach(p => { if (p.type === 'ObjectProperty') bind(p.value, value?.[propName(p)], env); });
  }
  function block(body, env) {
    for (const statement of body) {
      if (statement.type === 'VariableDeclaration') for (const declaration of statement.declarations) bind(declaration.id, evaluate(declaration.init, env), env);
      if (statement.type === 'ReturnStatement') return evaluate(statement.argument, env);
      if (statement.type === 'IfStatement') {
        const test = evaluate(statement.test, env);
        const branch = isKnown(test) && test ? statement.consequent : statement.alternate;
        if (branch) {
          const value = block(branch.type === 'BlockStatement' ? branch.body : [branch], Object.assign(Object.create(null), env));
          if (value !== UNKNOWN) return value;
        }
      }
    }
    return UNKNOWN;
  }
  function invoke(fn, args) {
    if (!fn?.ast) return unknown();
    const env = Object.assign(Object.create(null), fn.env);
    fn.ast.params.forEach((p, i) => bind(p, args[i], env));
    return fn.ast.body.type === 'BlockStatement' ? block(fn.ast.body.body, env) : evaluate(fn.ast.body, env);
  }
  function evaluate(node, env) {
    try { return evaluateNode(node, env); } catch { return unknown(); }
  }
  function evaluateNode(node, env) {
    if (!node) return undefined;
    if (--budget < 0) return unknown();
    switch (node.type) {
      case 'StringLiteral': case 'NumericLiteral': case 'BooleanLiteral': return node.value;
      case 'NullLiteral': return null;
      case 'Identifier': return node.name === 'undefined' ? undefined : Object.hasOwn(env, node.name) ? env[node.name] : unknown();
      case 'JSXElement': case 'JSXFragment': return { jsx: node, env };
      case 'ArrowFunctionExpression': case 'FunctionExpression': return { ast: node, env };
      case 'TemplateLiteral': {
        const values = node.expressions.map(n => evaluate(n, env));
        return values.some(v => !isKnown(v)) ? unknown() : node.quasis.map((q, i) => q.value.cooked + (i < values.length ? String(values[i]) : '')).join('');
      }
      case 'ArrayExpression': return node.elements.flatMap(n => n?.type === 'SpreadElement' ? evaluate(n.argument, env) : [evaluate(n, env)]).slice(0, 500);
      case 'ObjectExpression': {
        const value = Object.create(null);
        for (const p of node.properties) {
          if (p.type === 'SpreadElement') { const spread = evaluate(p.argument, env); if (spread && typeof spread === 'object') Object.assign(value, spread); }
          else if (p.type === 'ObjectProperty') { const key = p.computed ? evaluate(p.key, env) : propName(p); if (isKnown(key) && safeKey(key)) value[key] = evaluate(p.value, env); }
        }
        return value;
      }
      case 'MemberExpression': case 'OptionalMemberExpression': {
        const key = node.computed ? evaluate(node.property, env) : node.property.name;
        if (node.object.name === 'Math' && ['PI', 'E'].includes(key)) return Math[key];
        const object = evaluate(node.object, env);
        if (!isKnown(object) || !isKnown(key) || !safeKey(key)) return unknown();
        return object == null ? undefined : Object.hasOwn(Object(object), key) || key === 'length' ? object[key] : unknown();
      }
      case 'ConditionalExpression': { const test = evaluate(node.test, env); return evaluate(isKnown(test) && test ? node.consequent : node.alternate, env); }
      case 'LogicalExpression': {
        const left = evaluate(node.left, env);
        if (!isKnown(left)) return node.operator === '&&' ? false : evaluate(node.right, env);
        return node.operator === '&&' ? left && evaluate(node.right, env) : node.operator === '||' ? left || evaluate(node.right, env) : left ?? evaluate(node.right, env);
      }
      case 'UnaryExpression': {
        const value = evaluate(node.argument, env); if (!isKnown(value)) return unknown();
        return node.operator === '!' ? !value : node.operator === '-' ? -value : node.operator === '+' ? +value : node.operator === 'typeof' ? typeof value : unknown();
      }
      case 'BinaryExpression': {
        const a = evaluate(node.left, env), b = evaluate(node.right, env); if (!isKnown(a) || !isKnown(b)) return unknown();
        switch (node.operator) {
          case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return a / b; case '%': return a % b; case '**': return a ** b;
          case '===': return a === b; case '!==': return a !== b; case '==': return a == b; case '!=': return a != b;
          case '>': return a > b; case '<': return a < b; case '>=': return a >= b; case '<=': return a <= b; default: return unknown();
        }
      }
      case 'CallExpression': case 'OptionalCallExpression': {
        const callee = node.callee;
        const args = node.arguments.flatMap(a => a.type === 'SpreadElement' ? evaluate(a.argument, env) : [evaluate(a, env)]);
        if (callee.type === 'Identifier') {
          if (callee.name === 'useState') return [args[0]?.ast ? invoke(args[0], []) : args[0], UNKNOWN];
          if (callee.name === 'useRef') return { current: args[0] };
          if (callee.name === 'useMemo') return invoke(args[0], []);
          if (callee.name === 'useId') return `sl-${item.id}-${nextId++}`;
          if (['String', 'Number', 'Boolean', 'parseInt', 'parseFloat'].includes(callee.name) && args.every(isKnown)) return ({ String, Number, Boolean, parseInt, parseFloat })[callee.name](...args);
          return unknown();
        }
        if (callee.type !== 'MemberExpression' && callee.type !== 'OptionalMemberExpression') return unknown();
        const key = callee.computed ? evaluate(callee.property, env) : callee.property.name;
        const owner = callee.object.name;
        if (owner === 'Math' && ['max', 'min', 'round', 'floor', 'ceil', 'abs', 'sin', 'cos', 'sqrt', 'pow'].includes(key) && args.every(isKnown)) return Math[key](...args);
        if (owner === 'Number' && key === 'isFinite') return Number.isFinite(args[0]);
        if (owner === 'Object' && key === 'fromEntries' && Array.isArray(args[0])) return Object.fromEntries(args[0].filter(v => Array.isArray(v) && safeKey(v[0])));
        if (owner === 'Array' && key === 'from') {
          if (!isKnown(args[0])) return unknown();
          const array = typeof args[0] === 'string' ? Array.from(args[0]).slice(0, 500) : Array.from({ length: Math.min(500, Math.max(0, Number(args[0]?.length) || 0)) }, (_, i) => args[0]?.[i]);
          return args[1]?.ast ? array.map((v, i) => invoke(args[1], [v, i])) : array;
        }
        const object = evaluate(callee.object, env); if (!isKnown(object) || object == null) return unknown();
        if (Array.isArray(object) && ['map', 'filter', 'findIndex', 'find', 'some', 'every'].includes(key)) {
          const callback = (v, i) => { const result = invoke(args[0], [v, i]); return isKnown(result) ? result : key === 'map' ? UNKNOWN : false; };
          return object.slice(0, 500)[key](callback);
        }
        if ((Array.isArray(object) && ['join', 'slice', 'includes', 'indexOf'].includes(key) || typeof object === 'string' && ['slice', 'split', 'replaceAll', 'toUpperCase', 'toLowerCase', 'trim', 'includes', 'charAt'].includes(key)) && args.every(v => isKnown(v) && !v?.ast)) return object[key](...args);
        return unknown();
      }
      default: return unknown();
    }
  }
  return { evaluate, bind, block, get unresolved() { return unresolved; } };
}

const voidTags = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const booleanAttrs = new Set('disabled checked defaultChecked selected multiple required readOnly autoFocus hidden open controls loop muted autoPlay noValidate formNoValidate reversed'.split(' '));
const attrNames = { className: 'class', htmlFor: 'for', tabIndex: 'tabindex', defaultValue: 'value', defaultChecked: 'checked', strokeWidth: 'stroke-width', strokeLinecap: 'stroke-linecap', strokeLinejoin: 'stroke-linejoin', strokeDasharray: 'stroke-dasharray', strokeDashoffset: 'stroke-dashoffset', fillRule: 'fill-rule', clipRule: 'clip-rule', colorInterpolationFilters: 'color-interpolation-filters', stopColor: 'stop-color', stopOpacity: 'stop-opacity', fillOpacity: 'fill-opacity', strokeOpacity: 'stroke-opacity', strokeMiterlimit: 'stroke-miterlimit', clipPath: 'clip-path', xlinkHref: 'href' };
const unitless = new Set('opacity zIndex fontWeight lineHeight flex flexGrow flexShrink order scale animationIterationCount strokeWidth strokeDashoffset fillOpacity strokeOpacity aspectRatio gridColumn gridRow'.split(' '));
function inlineStyle(style) {
  return Object.entries(style || {}).filter(([, v]) => isKnown(v) && v != null && typeof v !== 'object' && typeof v !== 'boolean').map(([key, value]) => {
    const cssKey = key.startsWith('--') ? key : key.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`).replace(/^ms-/, '-ms-');
    return `${cssKey}:${typeof value === 'number' && value !== 0 && !unitless.has(key) && !key.startsWith('--') ? `${value}px` : value}`;
  }).join(';');
}

// Small scoped fallbacks for utilities used alongside the library's inline CSS.
// Unrecognised utilities remain in the markup and are disclosed in the header.
function utilityCss(classes, scope) {
  const fixed = { 'rounded-full': 'border-radius:9999px', 'font-medium': 'font-weight:500', 'font-semibold': 'font-weight:600', 'font-bold': 'font-weight:700', flex: 'display:flex', 'inline-flex': 'display:inline-flex', grid: 'display:grid', block: 'display:block', hidden: 'display:none', relative: 'position:relative', absolute: 'position:absolute', 'items-center': 'align-items:center', 'justify-center': 'justify-content:center', 'justify-between': 'justify-content:space-between', 'text-center': 'text-align:center', 'w-full': 'width:100%', 'h-full': 'height:100%', 'overflow-hidden': 'overflow:hidden' };
  return [...classes].map(name => {
    let rule = fixed[name];
    const spacing = name.match(/^(p[xytrbl]?|m[xytrbl]?|gap)-(\d+(?:\.\d+)?)$/);
    if (spacing) {
      const [, token, amount] = spacing, base = token[0] === 'p' ? 'padding' : 'margin';
      const sides = { x: ['left', 'right'], y: ['top', 'bottom'], t: ['top'], r: ['right'], b: ['bottom'], l: ['left'] }[token[1]];
      rule = (token === 'gap' ? ['gap'] : sides ? sides.map(s => `${base}-${s}`) : [base]).map(p => `${p}:${Number(amount) * .25}rem`).join(';');
    }
    return rule ? `.${scope} .${name.replace(/\./g, '\\.')}, .${scope}.${name.replace(/\./g, '\\.')} {${rule}}` : '';
  }).filter(Boolean).join('\n');
}

function toHtml(source, item, ast, knobValues) {
  const runtime = snapshotInterpreter(item), env = Object.create(null), css = new Set(), classes = new Set();
  let omitted = 0;
  function render(value) {
    if (Array.isArray(value)) return value.map(render).join('');
    if (value == null || !isKnown(value) || typeof value === 'boolean') return '';
    if (!value.jsx) return ['string', 'number'].includes(typeof value) ? escapeHtml(value) : '';
    const { jsx: node, env: local } = value;
    if (node.type === 'JSXFragment') return children(node.children, local);
    const tag = node.openingElement.name.name;
    if (tag === 'style') return '';
    if (!tag || !/^[a-z][a-z0-9-]*$/.test(tag) && !/^[a-z][A-Za-z0-9]*$/.test(tag) || ['script', 'iframe', 'object', 'embed', 'link', 'meta'].includes(tag)) { omitted++; return children(node.children, local); }
    const attrs = Object.create(null);
    for (const attr of node.openingElement.attributes) {
      if (attr.type === 'JSXSpreadAttribute') { const spread = runtime.evaluate(attr.argument, local); if (spread && typeof spread === 'object') Object.assign(attrs, spread); continue; }
      const key = attr.name.name; if (typeof key !== 'string') continue;
      attrs[key] = !attr.value ? true : attr.value.type === 'StringLiteral' ? attr.value.value : runtime.evaluate(attr.value.expression, local);
    }
    const serialized = Object.entries(attrs).map(([key, v]) => {
      if (/^on/i.test(key) || ['key', 'ref', 'dangerouslySetInnerHTML', 'suppressHydrationWarning'].includes(key) || !/^[\w:-]+$/.test(key) || !isKnown(v) || v == null) return '';
      if (booleanAttrs.has(key)) return v ? ` ${(attrNames[key] || key).toLowerCase()}` : '';
      if (key === 'style') { const style = inlineStyle(v); return style ? ` style="${escapeHtml(style)}"` : ''; }
      if (typeof v === 'object' || typeof v === 'boolean' && !/^(aria-|data-)/.test(key)) return '';
      if (/^(href|src|xlinkHref|formAction|action)$/i.test(key) && /^\s*(javascript|vbscript|data):/i.test(String(v))) return '';
      if (key === 'className') String(v).split(/\s+/).filter(Boolean).forEach(c => classes.add(c));
      return ` ${attrNames[key] || key}="${escapeHtml(v)}"`;
    }).join('');
    return `<${tag}${serialized}>${voidTags.has(tag) ? '' : `${children(node.children, local)}</${tag}>`}`;
  }
  function children(nodes, local) {
    return nodes.map(n => {
      if (n.type === 'JSXText') return escapeHtml(n.value.split(/\r?\n/).map((line, i, lines) => { let text = line.replace(/\t/g, ' '); if (i) text = text.trimStart(); if (i < lines.length - 1) text = text.trimEnd(); return text; }).filter(Boolean).join(' '));
      if (n.type === 'JSXExpressionContainer') return render(runtime.evaluate(n.expression, local));
      return render(runtime.evaluate(n, local));
    }).join('');
  }
  let markup = '', diagnostic = '';
  if (ast) {
    const fn = component(ast);
    for (const declaration of ast.program.body.filter(n => n.type === 'VariableDeclaration')) runtime.block([declaration], env);
    const values = Object.fromEntries(Object.entries(knobValues).filter(([key]) => !/^on[A-Z]/.test(key)));
    runtime.bind(fn.params[0], values, env);
    markup = render(runtime.block(fn.body.body, env));
    // Extract every inline style, including styles nested inside unresolved JSX.
    walk(ast, node => {
      if (node.type !== 'JSXElement' || node.openingElement.name.name !== 'style') return;
      for (const child of node.children) {
        const value = child.type === 'JSXText' ? child.value : runtime.evaluate(child.expression, env);
        if (typeof value === 'string') css.add(value);
      }
    });
    if (runtime.unresolved || omitted) diagnostic = '部分运行时表达式或自定义组件无法静态展开，已省略；请对照 JSX/TSX 调整。';
  } else diagnostic = '源码暂不支持完整静态解析，以下保留可提取的样式与参数文本。';
  if (!css.size) for (const match of source.matchAll(/<style>\s*\{\s*`([^`]*?)`\s*\}\s*<\/style>/g)) css.add(match[1]);
  if (!markup.trim()) markup = `<div class="ui-${escapeHtml(item.id)}">${escapeHtml(knobValues.children ?? knobValues.label ?? item.name)}</div>`;
  if (item.category === '背景') markup = `<div style="position:relative;height:360px;overflow:hidden">${markup}</div>`;
  const utility = utilityCss(classes, `ui-${item.id}`);
  const header = [MIT_LICENSE, '', ...HTML_LIMITATIONS, diagnostic].filter(Boolean).map(commentText).join('\n');
  return `<!doctype html>\n<!--\n${header}\n-->\n<html lang="zh-CN">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${escapeHtml(item.name)} · StarLynk</title>\n<style>\n${[utility, ...css].filter(Boolean).join('\n').replace(/</g, '\\3c ')}\n</style>\n</head>\n<body>\n${markup}\n</body>\n</html>\n`;
}

export function formatExport(preparedJsxSource, item, { format = 'jsx', knobValues = {} } = {}) {
  if (format === 'jsx') return preparedJsxSource;
  if (!EXPORT_FORMATS.some(entry => entry.id === format)) throw new Error(`不支持的导出格式：${format}`);
  let ast;
  try { ast = readAst(preparedJsxSource); } catch (error) { if (format !== 'html') throw error; }
  return format === 'tsx' ? toTsx(preparedJsxSource, item, ast, knobValues) : toHtml(preparedJsxSource, item, ast, knobValues);
}

export function buildFormatExports(preparedJsxSource, item, knobValues = {}, usageSnippet = buildUsageSnippet(item, preparedJsxSource, knobValues)) {
  const ast = readAst(preparedJsxSource);
  return {
    exports: { jsx: preparedJsxSource, tsx: toTsx(preparedJsxSource, item, ast, knobValues), html: toHtml(preparedJsxSource, item, ast, knobValues) },
    usageByFormat: {
      jsx: usageSnippet,
      tsx: usageSnippet.replace(`./${item.id}.jsx`, `./${item.id}.tsx`),
      html: `<!-- 保存为 ${commentText(item.id)}.html 后直接打开；也可将样式和 body 内结构粘贴到页面。 -->\n<iframe src="./${escapeHtml(item.id)}.html" title="${escapeHtml(item.name)}" style="width:100%;height:360px;border:0"></iframe>`,
    },
  };
}
