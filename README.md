# StarLynk

星光落于按键之上，链路承载每一次相逢。

StarLynk 是一个 React + Tailwind 组件站。组件均为本站原创，许可为 **MIT · Copyright (c) 2026 StarLynk**。在详情页可以实时预览、调节参数，并一键复制提示词或完整源码，保存为 `.jsx` 后放进自己的 React + Tailwind 项目即可使用。

仓库：<https://github.com/ajmd0925/StarLynk>

线上地址尚未绑定（下一步接到 Cloudflare Pages）。

## 本地运行

需要 Node.js **20.19+** 或 **22.12+**。本仓库用 [`.node-version`](./.node-version) 指定 **22.23.5**。

```bash
npm ci
npm run dev
```

浏览器打开 <http://localhost:5173>。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

`npm run build` 输出到 `dist/`。Vite `base` 为 `/`，资源从站点根路径加载。

## 怎么用组件

1. 在首页浏览或搜索组件，进入 `/component/:id`。
2. 在预览下方调节实时参数（文本、数值、颜色、布尔等）；预览、复制源码和复制提示词使用同一组当前值。
3. **复制源码**：得到带用法、默认参数和 MIT 许可的完整 JSX。
4. **复制提示词**：得到更新后的 API 描述，并附上当前参数。
5. 把源码存成 `.jsx`，在 React + Tailwind 项目里引入。

商业使用请保留 MIT 版权与许可声明，全文见 [LICENSE](./LICENSE)。

## Cloudflare Pages

尚未部署。接入时使用：

| 项 | 值 |
| --- | --- |
| 构建命令 | `npm run build` |
| 输出目录 | `dist` |
| Node.js | `22.23.5`（见 `.node-version`） |
| 根路径 | `/` |

站点使用 `BrowserRouter`。不要在构建产物根目录放 `404.html`：Cloudflare Pages 在没有根级 `404.html` 时，会把未匹配路径回退到 `index.html`，详情页刷新才能继续由前端路由处理。

## English

StarLynk — *starlight on every keystroke, a link for every meeting.* Original React + Tailwind components, MIT · Copyright (c) 2026 StarLynk. Detail pages offer live parameter controls and one-click copy for the prompt or the full JSX source.

```bash
npm ci
npm run dev
```

Source: <https://github.com/ajmd0925/StarLynk>. No public URL yet; Cloudflare Pages is next (`npm run build`, output `dist`, Node `22.23.5`, base `/`).
