# StarLynk 第四批交付：140 项

目录 JSON 解析通过：140 条唯一记录，与 `src/library/*.jsx` 的 140 个文件逐一对应。`displayCatalog` 已由 5 轮改为 20 轮交错展示。

| 分类 | 数量 |
| --- | ---: |
| 按钮 | 20 |
| 文字 | 20 |
| 背景 | 20 |
| 卡片 | 20 |
| 加载 | 20 |
| 交互 | 20 |
| 组件 | 20 |
| 合计 | 140 |

## 35 → 140 文件清单

- `src/pages/HomePage.jsx`：目录引导文案。
- `src/App.jsx`：页脚组件数量。
- `src/components/layout/CategoryBar.jsx`：全部分类徽标。
- `src/library/txt-04.jsx`：默认目标值。
- `src/data/catalog.json`：txt-04 描述与提示词中的示例／默认目标值。
- `index.html`：页面描述。
- `README.md`：组件与验证数量；补充每类 20 项。
- `tests/prototype.spec.js`：首页总数、详情测试标题、数字目标值；分类断言由 5 改为 20。扩容后「波浪」匹配多个条目，改用「点阵起伏」验证唯一搜索。
- `dist/index.html` 与构建 JS：由生产构建同步生成。

此外，`tests/background-theme.spec.js` 的背景分类断言与覆盖范围由 5 改为 20。AboutSection 当前没有「35」，保持原样。

## 一次性入场集合

`ComponentCard.jsx` 保留：`txt-02`、`txt-04`、`txt-07`、`txt-08`、`txt-10`、`txt-12`、`txt-14`、`txt-18`。

完整离场（intersectionRatio = 0）后卸载并重新待命；达到 20% 可见时重新挂载。在视口内移动不会反复重挂载，一次性效果没有改成循环。加载器原有循环保留。t293 remount 与 trail 逻辑保持原样。

## 新组件参考映射

只借鉴交互类型，使用独立中文布局、标记和样式；未复制参考源码。每条映射亦写入 catalog.json 的 description。

| 文件 | 原创名称 | 主要参考 | StarLynk 实现 |
| --- | --- | --- | --- |
| `cmp-06.jsx` | 星港收件台 | [React Bits · Animated List](https://reactbits.dev/components/animated-list) | 带序号的三条灵感收件按行展开，点击筛选未读或点选一行标记已读，计数即时更新。 |
| `cmp-07.jsx` | 折页风景集 | [React Bits · Accordion Gallery](https://reactbits.dev/components/accordion-gallery) | 三张抽象风景折页横向排列，选择后展开标题与说明，其他折成窄页；键盘方向键可切换。 |
| `cmp-08.jsx` | 灵感配额盘 | [React Bits · Counter](https://reactbits.dev/components/counter) | 票据式配额计数器，增减操作让数字单次落位，同步更新点状配额条，限制在 0 至 30。 |
| `cmp-09.jsx` | 周末灵感电台 | [React Bits · Carousel](https://reactbits.dev/components/carousel) | 三期灵感播单通过前后按钮和圆点切换，抽象唱片图案与节目说明同步更新，无自动轮播。 |
| `cmp-10.jsx` | 气泡工具岛 | [React Bits · Bubble Menu](https://reactbits.dev/components/bubble-menu) | 点击中央工具岛展开四枚错落气泡，选中后更新当前工作区；支持 Escape 收起并回到触发按钮。 |
| `cmp-11.jsx` | 折叠导航册 | [React Bits · Card Nav](https://reactbits.dev/components/card-nav) | 一张口袋导航册，展开后显示三张双色索引卡，选择索引更新页脚说明，关闭时保留选择。 |
| `cmp-12.jsx` | 来信地址签 | [Uiverse · 高浏览量输入框](https://uiverse.io/inputs?orderBy=views) | 信封式订阅表单，浮动邮箱标签、原生邮箱校验与成功回执；提交只在本地演示。 |
| `cmp-13.jsx` | 偏好采样盒 | [Uiverse · 高浏览量复选芯片](https://uiverse.io/checkboxes?orderBy=views) | 可多选的兴趣芯片带原生复选框，选中显示短勾与数量，支持一键清空；下方同步生成偏好摘要。 |
| `cmp-14.jsx` | 灵感速查窗 | [Uiverse · 高浏览量搜索输入](https://uiverse.io/inputs?orderBy=views) | 紧凑速查窗实时筛选三条中文资料，搜索结果可以点选，空查询和无结果都有明确提示。 |
| `cmp-15.jsx` | 四格通行码 | [Uiverse · 高浏览量表单输入](https://uiverse.io/inputs?orderBy=views) | 四格数字通行码支持逐格前进、退格返回、粘贴与首格自动填充；完整后可验证并显示本地成功回执。 |
| `cmp-16.jsx` | 密语安全尺 | [Uiverse · 高浏览量密码表单](https://uiverse.io/inputs?orderBy=views) | 密码输入框带显隐切换和四段安全尺，长度、大小写、数字、符号分别点亮一段；输入仅保留在组件内。 |
| `cmp-17.jsx` | 素材投递口 | [Uiverse · 高浏览量文件表单](https://uiverse.io/inputs?orderBy=views) | 虚线投递口支持点选或拖入单张图片，校验类型与 5MB 大小，展示文件名和移除按钮；不上传、不读取文件内容。 |
| `cmp-18.jsx` | 创作席位卡 | [Uiverse · 高浏览量单选表单](https://uiverse.io/radio-buttons?orderBy=views) | 双席位卡片用原生单选切换轻旅与远航计划，价格和权益清晰展示，下方按钮生成选择回执。 |
| `cmp-19.jsx` | 今日轻任务 | [React Bits · Animated List](https://reactbits.dev/components/animated-list) | 三条轻任务组成分段清单，完成时打勾、标题划线并更新进度，全部完成可重置；只在首次显示时错落入场。 |
| `cmp-20.jsx` | 留白预约簿 | [Uiverse · 高浏览量日期表单](https://uiverse.io/radio-buttons?orderBy=views) | 一周五天的留白预约条，原生单选日期与时间段，提交后生成本地预约回执；修改选项后可再次预约。 |

## 验证结果

- JSON、唯一 id、逐文件对应、7 类计数、MIT 头、CSS 变量与减少动态效果声明检查通过。
- 与开工哈希比较，既有 124 个 JSX 文件逐字节保持；txt-04 仅将默认值改为 140。
- `npm run build` 通过。Vite 提示入口块约 1.17 MB，沿用原有 eager 导入方式。
- Playwright 直接访问已有 5173 服务，未启动或重启 Vite。
- 全部 140 张卡片、各分类 20 项、锁定 hero 文案检查通过。
- txt-02 / txt-04 实测：视口内节点保持、完整离场卸载、重入节点更换；txt-04 落定为 140。
- cmp-06…20 的 15 项交互检查通过；390px 手机无页面或组件水平溢出，深色舞台、prefers-reduced-motion 检查通过；无 pageerror。
- 本次为轻量验证，没有运行全量 140 页剪贴板回归套件。

预览拼图：`../.playwright/batch4/contact-sheet.jpg`。
