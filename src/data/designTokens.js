// Values audited against src/index.css. Layout scales describe existing uses,
// not a new global token API. Keep the source checks in design-system.spec.js.
export const themeTokens = [
  ['--site-ground', '#000000', '#FFFFFF', '页面底色'],
  ['--site-surface', '#101010', '#FFFFFF', '卡片、搜索框与工具栏表面'],
  ['--site-subtle', '#181818', '#F6F8FB', '次级表面、代码与控件底色'],
  ['--site-hover', '#272727', '#EDF1F6', '分类按钮悬停底色'],
  ['--site-ink', '#FFFFFF', '#27313D', '主要文字与键盘焦点'],
  ['--site-muted', '#B2B2B2', '#526170', '说明、标签与辅助文字'],
  ['--site-line', '#303030', '#DEE3EB', '卡片、分区与输入边框'],
  ['--site-line-strong', '#767676', '#778396', '强调边框与聚焦边界'],
  ['--site-chrome', '#000000ed', '#fffffff2', '带透明度的顶栏与页脚底色'],
  ['--site-action', '#FFFFFF', '#202833', '主要操作底色'],
  ['--site-action-ink', '#000000', '#FFFFFF', '主要操作文字'],
  ['--site-action-hover', '#E8E8E8', '#364150', '主要操作悬停底色'],
  ['--site-shadow', '#00000033', '#27313D0d', '卡片与操作阴影颜色'],
];
export const stageTokens = [
  ['--site-stage-dark', '#181818', '深色预览舞台'],
  ['--site-stage-dark-ink', '#FFFFFF', '深色舞台文字'],
  ['--site-stage-light', '#EEF2F6', '浅色预览舞台'],
  ['--site-stage-light-ink', '#27313D', '浅色舞台文字'],
];
export const paletteTokens = ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'];
export const spacingTokens = [
  ['紧密', '4px', '分类间距、分段与舞台切换器内边距'],
  ['标签内侧', '6px', '卡片分类标签水平内边距'],
  ['控件组', '8px', '参数输入框垂直内边距、接入步骤行间距'],
  ['搜索内侧', '9px', '搜索框垂直内边距'],
  ['常规', '12px', '搜索框水平内边距、详情标签间距'],
  ['操作间距', '14px', '首页主次按钮间距'],
  ['内容留白', '24px', '参数台内边距、组件网格列间距'],
];
export const radiusTokens = [
  ['微圆角', '4px', '搜索快捷键、分类计数与卡片标签'],
  ['提示圆角', '6px', '跳到主要内容链接'],
  ['控件圆角', '8px', '分类按钮、复制按钮与参数输入框'],
  ['搜索圆角', '9px', '搜索框与相关推荐链接'],
  ['区块圆角', '12px', '分类说明卡片、关于区图标'],
  ['预览圆角', '14px', '目录组件卡片与详情预览面板'],
  ['胶囊', '99px', '首页按钮、欢迎标签与主题切换器'],
];
export const typeTokens = [
  ['首页标题', 'clamp(28px,3.65vw,54px)', '首页主标题与副标题 · .hero h1 / .hero-subtitle'],
  ['详情标题', '38px', '桌面组件名称 · .detail-heading h1'],
  ['区块标题', '29px', '桌面目录与关于标题 · .catalog-heading h2 / .about-title h2'],
  ['接入标题', '1rem / 1.5rem', '字号 / 行高 · .title-3'],
  ['说明正文', '.875rem / 1.25rem', '字号 / 行高 · .caption-2'],
  ['站点正文', '12px', '搜索输入、分类按钮与分类说明正文'],
  ['辅助文字', '11px', '关于步骤说明、目录数量提示'],
  ['小标签', '10px', '眉题、详情标签与主题标签'],
];
