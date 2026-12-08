优化 StarLynk 的黑 / 白页面配色方案（不要改默认粉紫 pink，除非共享结构必须动）。

事实：
- 方案存在 `document.documentElement.dataset.scheme`：pink | black | white，localStorage 键 `starlynk-color-scheme`。
- 页面地色是代码背景：`PageBackground` 用 `library/bg-01` PinkMist，读 CSS 变量 `--color-1…6`；`.page-background` 在 `src/index.css`。
- 黑白方案 token 在 `src/index.css` 的 `:root[data-scheme="black"]` / `white`，以及 `TopBar.jsx` 的 schemes 渐变预览。

问题：
- 白方案不够亮，偏灰脏。
- 黑方案不够黑，偏泥炭灰。

要求：
1. 白：真亮洁白（接近 #FFFFFF 主地），轻冷灰仅作细边/次要面，文字深且可读；hero/catalog/chrome 一起收拾，不要发灰。
2. 黑：允许真正黑/近黑作为主地（可深于现在的 #101319，可用 #000 / #050508 一带），高光用很克制的冷灰，不要糊成炭灰墙。粉紫方案禁止把近黑当默认主地的旧约束，不阻碍黑方案。
3. 保持编码背景（CSS），保留 prefers-reduced-motion；不要视频/照片。
4. 不要重做组件库视觉；详情页预览舞台可读即可。
5. 更新 TopBar 黑白 swatch 渐变与 theme-color，使调色盘预览和真实页面一致。

改完后自检：切换 black/white，首页与 /component/btn-02 文字对比正常。不要跑耗时测试套件，除非很快。
