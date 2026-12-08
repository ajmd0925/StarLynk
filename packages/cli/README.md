# StarLynk CLI

MIT · Copyright (c) 2026 StarLynk · 本站原创

工作区包名 **`@ajmd/starlynk`**，命令名 **`starlynk`**。Node.js 20.19+。v1 为本地库复制工具，包设置为 private，尚未发布 npm；没有远程下载或注册表协议。

在仓库根目录即可运行，无需额外安装 CLI 依赖：

```bash
node packages/cli/bin/starlynk.js --help
node packages/cli/bin/starlynk.js add btn-01 --out /tmp/demo-starlynk
node packages/cli/bin/starlynk.js add btn --dry-run
node packages/cli/bin/starlynk.js add 按钮 -o ./src/components/starlynk
node packages/cli/bin/starlynk.js list
npm run cli -- add btn-01
npm run test:cli
```

根目录执行 `npm install` 后，npm 会链接工作区的 bin，可在本仓库使用 `npx --no-install starlynk add btn-01`。也可在根目录手动执行 `npm link ./packages/cli`，之后在其他项目目录使用 `starlynk add btn-01`。显式 Node 路径方式始终可用，且不依赖链接步骤。

未来若发布此包，调用形式为 `npx --package=@ajmd/starlynk starlynk add btn-01`；目前不要依赖公共 npm 上的同名命令。本任务不执行发布。

| 目标 | 行为 |
| --- | --- |
| `btn-01` | 精确复制一个文件 |
| `btn` / `按钮` | 复制全部 50 个按钮 |
| `txt` / `文字`、`bg` / `背景`、`card` / `卡片` | 按分类复制 |
| `load` / `加载`、`int` / `交互`、`cmp` / `组件` | 按分类复制 |

`add --help` 提供帮助。`--out <dir>` / `-o <dir>` 默认 `./starlynk-components`，相对调用时的当前目录。`--dry-run` 打印计划，不创建目录、不写文件。已有文件默认跳过并显示 `SKIP`；`--force` 覆盖。未知目标、错误参数、库缺失或读写失败退出码为 1；成功、dry run 和正常跳过退出码为 0。

每个 `{id}.jsx` 从库中直接读取，保留原实现和简短版权头，并在开头补齐与根 `LICENSE` 相同的完整 MIT 块注释。已有相同完整许可头不会重复添加。没有参数转换或 TSX / HTML 转换。接入项目仍需配置 React、JSX 编译与 Tailwind CSS（扫描输出目录）；背景等填充型组件需要有明确尺寸的父容器。CLI 不安装依赖或修改项目配置。

库路径与调用目录无关：默认从包内模块位置定位仓库 `src/library/`，支持当前仓库及本地链接。`STARLYNK_LIBRARY` 优先覆盖，值为直接包含 `{id}.jsx` 文件的目录；相对值以当前工作目录解析。例如：

```bash
STARLYNK_LIBRARY=/path/to/StarLynk/src/library starlynk add btn-01 -o ./components
```

列表可选读取库目录相邻的 `../data/catalog.json` 以显示名称，缺失时仍可复制和列出 ID。中文分类映射内置，文件列表是匹配依据；不会导入网站导出工具。包不复制或打包 300 个 JSX。单独移动/打包 CLI 时须设置 `STARLYNK_LIBRARY`；未来发布必须随包提供或另行下载库资源。

包内测试：`npm test --workspace=@ajmd/starlynk`，或在根目录运行 `node --test packages/cli/tests/*.mjs`。
