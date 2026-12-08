import { backgroundPalettes, paletteCssVars } from '../data/backgroundPalettes.js';

// Match each original token once, so a replacement never gets recolored again.
// Keep alpha suffixes on bare palette colors; leave neutral/accent colors alone.
function replacePaletteColors(text, palette) {
  return text.replace(/var\(\s*--color-([1-6])\s*,\s*#[\da-f]{3,8}\s*\)|#[\da-f]{3,8}\b/gi, (token, slot) => {
    if (slot) return `var(--color-${slot}, ${palette.colors[Number(slot) - 1]})`;
    const index = backgroundPalettes[0].colors.indexOf(token.slice(0, 7).toUpperCase());
    return index < 0 ? token : palette.colors[index] + token.slice(7);
  });
}

export function rewriteBackgroundPrompt(prompt, palette) {
  return `${replacePaletteColors(prompt, palette)}\n\n当前预览配色：${palette.label}（${palette.colors.join('、')}）。按顺序使用 --color-1 至 --color-6，保持背景结构和动效不变。`;
}

export function rewriteBackgroundSource(source, palette) {
  // Palette-aware exports carry all six options; recoloring their map would
  // corrupt the other choices. prepareExportSource rewrites the palette prop.
  if (source.includes('const SL_BG_PALETTES =')) return source;
  const rewritten = replacePaletteColors(source, palette);
  const declarations = Object.entries(paletteCssVars(palette.colors))
    .map(([name, color]) => `${name}:${color};`).join('');
  // All current backgrounds start their style template with the component's
  // root class. Scope the palette there so pasted JSX needs no site CSS.
  const styleStart = /(<style>\s*\{\s*`\s*\.[\w-]+\s*\{)/;
  if (styleStart.test(rewritten)) {
    return rewritten.replace(styleStart, `$1/* StarLynk 当前预览配色：${palette.label} */${declarations}`);
  }
  // Keep an explicit palette block even if a future component changes format.
  return `/* StarLynk 当前预览配色：${palette.label}\n请在组件外层设置以下 CSS 变量：\n:root{${declarations}}\n*/\n${rewritten}`;
}
