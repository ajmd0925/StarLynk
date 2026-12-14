# StarLynk

原创 React + Tailwind UI 组件分享站：312 个可交互组件，实时预览，一键复制源码与 AI 提示词。

[在线体验](https://starlynk.pages.dev) · [GitHub 仓库](https://github.com/ajmd0925/StarLynk) · [MIT License](./LICENSE) · [设计体系（本地 /design）](/design)

设计体系页包含设计 token、7 类用法规范与组合案例；本地访问 `/design`，后续线上地址为 `https://starlynk.pages.dev/design`（本次仅本地实现，未上线）。

## 组件分类

共 7 类、312 个原创组件。以下用途依据目录中的实际组件名称整理；文件位于 `src/library/`，例如 `btn-01.jsx`。

| 中文分类名 | 文件前缀 | 数量 | 用途说明 |
| --- | --- | ---: | --- |
| 按钮 | `btn` | 52 | 按压、流光、长按蓄力与切换效果，为操作入口提供反馈。 |
| 文字 | `txt` | 49 | 逐字入场、扫光标题、数字变化与环形排字，呈现标题和重点文案。 |
| 背景 | `bg` | 20 | 渐变、网格、光斑与涟漪，为页面或区块营造动态氛围。 |
| 卡片 | `card` | 49 | 倾斜、揭层、层叠与翻面，展示图文、清单和数据信息。 |
| 加载 | `load` | 46 | 环形、点阵、骨架屏与进度动效，表达等待和加载状态。 |
| 交互 | `int` | 49 | 开关、滑杆、提示、折叠与指针反馈，探索细节交互。 |
| 组件 | `cmp` | 47 | 搜索、通知、步骤、标签、分页与表单，组合常见界面功能。 |

## 功能亮点

- **黑 / 白双配色**：全站配色切换，详情页另有浅色、深色预览舞台。
- **实时预览**：直接点击、悬停或聚焦体验交互；目录预览接近视口时按需加载，详情页支持重新播放。
- **参数控制台**：312 个组件均可在详情页调整参数（文本、数值、颜色、布尔值及基础值数组等），预览与复制内容同步更新。
- **复制源码**：一键获得独立 JSX，含 MIT 许可全文、所需依赖声明、默认参数和用法示例。
- **复制提示词**：复制组件的 AI 提示词，调整参数后也会同步当前设置，便于继续改造。
- **独立详情页**：每个组件都有 `/component/:id` 地址，可分享、放大体验并查看源码或提示词。
- **搜索与发现**：关键词、分类、精确标签（`?tag=`）和只看收藏（`?favorites=1`）可组合；热门标签支持「更多标签」内搜索，卡片与详情标签可点击。
- **本机收藏与推荐**：卡片和详情页爱心切换，使用 `localStorage` 的 `starlynk-favorites` 保存组件 ID；刷新保留，并同步同源标签页。详情推荐先按共同标签数排序，再按分类与 ID 稳定排序，显示推荐原因。
- **参数台深度**：数值提供最小 / 中间 / 最大 / 默认快捷值；文案、数组可清空，可选固定选项可取消。详情支持双实例独立交互、真实回调载荷记录与 Props 默认值摘要。所有有效参数仍同步预览、源码和提示词，演示回调仅留在宿主页。
- **交互适配**：支持主要键盘操作、触控降级和系统减少动态效果偏好。

验证搜索发现纯函数：`npm run test:discovery`；参数台与演示纯函数：`npm run test:props`。浏览器冒烟：`npx playwright test tests/midterm-discovery-props.spec.js`（Chromium）。

## 如何复制源码 / 提示词

1. 在[在线组件库](https://starlynk.pages.dev)搜索或选择分类，点击组件进入详情页。
2. 体验预览，按需调整参数或舞台颜色，点击「复制源码」或「复制提示词」。
3. 源码保存为 `.jsx` 文件，在已配置 Tailwind CSS 的 React 项目中导入；文件头提供具体用法。提示词可交给 AI 继续修改或生成你的版本。

背景组件需要放在**有明确高度、`position: relative` 的父容器**中。提供 `dark` 属性的组件可通过该属性适配舞台，按文件头默认参数和示例接入即可。

## CLI / 本地拉取组件

不打开网站也可直接复制原始 JSX。工作区包为 `@ajmd/starlynk`，命令为 `starlynk`；目前未发布 npm。在仓库根目录运行：

```bash
node packages/cli/bin/starlynk.js --help
node packages/cli/bin/starlynk.js add btn-01 --out /tmp/demo-starlynk
node packages/cli/bin/starlynk.js add btn --dry-run
node packages/cli/bin/starlynk.js add 按钮 -o ./starlynk-components
node packages/cli/bin/starlynk.js list
npm run cli -- add btn-01
npm run test:cli
```

支持精确 ID、分类前缀 `btn / txt / bg / card / load / int / cmp` 和中文分类名。`--out` / `-o` 默认输出到当前目录下的 `starlynk-components`；`--dry-run` 只打印计划；已有文件默认跳过，`--force` 可覆盖。每个文件前置完整 MIT 许可并保留原源码，接入项目需 React、JSX 编译与 Tailwind CSS，且需扫描组件输出目录。

默认按包位置读取本仓库 `src/library/`；可用 `STARLYNK_LIBRARY=/path/to/src/library` 覆盖。在根目录执行 `npm install` 链接工作区后，可使用 `npx --no-install starlynk add btn-01`。未来发布或单独分发仍需随包提供或下载库资源。更多说明见 [CLI README](./packages/cli/README.md)。

## 技术栈

- React 19 + React DOM 19
- Vite 7 + Tailwind CSS 3（PostCSS / Autoprefixer）
- React Router 7（`react-router-dom`，BrowserRouter）
- Lucide React 图标；Playwright 浏览器验证与 Node.js 测试
- Cloudflare Pages 静态部署，构建输出目录为 `dist/`

依赖版本以 [`package.json`](./package.json) 为准。部署时需将未知路由回退到 `index.html`，以支持直接访问组件详情页。

## 本地运行与构建

需要 Node.js **20.19+ 或 22.12+**。

```bash
git clone https://github.com/ajmd0925/StarLynk.git
cd StarLynk
npm install
npm run dev
```

默认访问 `http://localhost:5173`。构建与本地预览：

```bash
npm run build
npm run preview
```

`npm run preview` 用于检查 `dist/` 构建产物，默认访问 `http://localhost:4173`。

## 项目结构

```text
src/
├── App.jsx                  # 路由、全站布局与页脚
├── pages/                   # 首页、组件详情页
├── components/              # 导航、分类说明、预览卡片、参数控制台等
├── data/
│   ├── catalog.json         # 312 个组件的名称、分类、说明与提示词
│   ├── catalog.js           # 目录组织、预览与源码按需加载
│   └── propConsoleOverrides.js # 参数控制台的可选受控值 / 枚举配置
├── library/                 # 312 个独立 JSX 组件
├── utils/                   # 独立源码导出、实时参数、背景配色处理
└── index.css                # 全站样式、黑白配色变量与响应式布局
scripts/                     # 完整性审计、导出与参数验证、独立沙盒工具
tests/                       # Playwright 浏览器测试
public/                      # 静态资源
```

## 验证命令

```bash
npm run build
npm run audit:completeness
npm run test:exports
npm run test:props
node scripts/audit-prop-console.mjs
```

浏览器验证：

```bash
npx playwright install chromium
npm test
```

默认配置会启动或复用 5173 端口的 Vite，覆盖目录搜索与分类、详情页、两种复制内容、键盘操作、移动布局及减少动态效果等。若只想复用已启动的 Vite、不管理服务进程，可运行：

```bash
npx playwright test --config playwright.existing.config.js
```

配置优先使用本机 `/opt/google/chrome/chrome`（若存在），否则使用 Playwright Chromium；也可用 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 指定浏览器路径。

## 许可说明

项目采用 [MIT License](./LICENSE) · [设计体系（本地 /design）](/design)，版权为 **Copyright (c) 2026 StarLynk**。允许商业使用、修改与分发；使用或分发软件副本及其重要部分时，须保留版权与许可声明。复制出的 JSX 已包含 MIT 许可全文，请保留文件头声明。软件按「原样」提供，不作担保，具体条款见 LICENSE。

## 已知限制

- 搜索建议、通知等演示使用本地数据；业务接口与服务端能力需在接入项目中实现。
- 参数控制台侧重可安全编辑的基础值，事件回调和复杂对象等需在代码中调整；当前旋钮覆盖以参数审计结果为准。
- 已有 Chromium 桌面和移动视口验证；真实手机及 Safari / Firefox 的兼容性仍待验证。
- 剪贴板 API 不可用或页面不处于安全上下文时，会尝试传统复制；复制失败则展开原文，供手动复制。
- 静态部署需要配置 BrowserRouter 路由回退；组件接入后仍需结合实际父容器、业务与可访问性要求验证。

## 开发者说明

### Phase 1：完整性与独立导出

`audit:completeness` 审计七类 312 个文件的导入、默认参数、按钮类型、焦点、减少动态效果与提示词六段结构；`test:exports` 验证导出契约。`node scripts/audit-completeness.mjs --fix` 可应用安全修正（会写入文件）。

详情页通过 Vite `?raw` 读取同一组件文件，使用 `prepareExportSource` 生成含许可、实际依赖、默认参数和用法的独立 JSX；展示与复制共用导出链路。

独立导出沙盒可指定输出目录，便于在任意本地路径验证：

```bash
npm run sandbox:exports -- ../starlynk-export-sandbox
cd ../starlynk-export-sandbox
npm install
npm run build
npm run dev -- --host 127.0.0.1 --port 5187
```

保持沙盒运行，在另一个终端返回 StarLynk 仓库执行：

```bash
node scripts/verify-export-sandbox.mjs
```

验证脚本会在 Chromium 中挂载全部导出；可用 `STARLYNK_SANDBOX_URL` 指定地址。省略 `sandbox:exports` 的目录参数时，脚本默认输出到 `/workspace/starlynk-quality-phase1/export-sandbox/`。

### Phase 2：实时参数

当前 **312 / 312** 个组件均有可用旋钮，可运行 `node scripts/audit-prop-console.mjs` 复核各分类覆盖情况。

Phase 2 历史记录：当时 138 / 300 个组件有可用旋钮，按钮 50、文字 48、背景 20，卡片、加载、交互、组件各 5；当时其余 162 项中，147 项仅有舞台参数，15 项没有显式 API。

控制台根据 API 默认值推断类型，并通过 `propConsoleOverrides.js` 补充少量可选受控值和枚举。无效数字或 JSON 留在输入框并提示错误，预览和复制保留上次有效值。

`dark` 由舞台切换控制，不重复展示为旋钮；重置恢复签名默认值，包含 `dark`。重新播放保留当前参数，换组件恢复默认。可选受控值默认不启用；修改 `defaultChecked`、`defaultPressed`、`defaultValue` 时只重建预览，保留输入焦点。

`prepareExportSource` 接收 `knobValues`，同步更新解构默认值、文件头参数表和用法；提示词同步 API 描述并附上「当前参数」。`createLiveExport`（`src/utils/propConsole.js`）提供 `knobValues`、`generatedPrompt`、`exportedSource`、`usageSnippet`，供后续流程使用。

```bash
npm run test:props
node scripts/audit-prop-console.mjs
npx playwright test tests/quality-phase2.spec.js
```

参数覆盖审计可追加 JSON 输出路径（父目录需已存在）。Phase 1 / Phase 2 的检查聚焦默认导出契约和参数同步，不代表已完成 AI 还原准确率或所有修改后源码的可用性研究。

原交付环境的质量标准、精确覆盖清单、残余评审项、截图与日志归档在 `/workspace/starlynk-quality-phase1/` 和 `/workspace/starlynk-quality-phase2/`（其中含 `FIX_NOTES.md`）；这些是环境外部产物，本地克隆后可使用上述命令重新验证。
