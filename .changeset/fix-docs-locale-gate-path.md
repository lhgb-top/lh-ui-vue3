---
'@lh-ui/vue3': patch
---

- 修复文档站 locale 内容门禁路径错误：`buildLocales()` 的检查 `resolve(__dirname, l.key)` 漏了「..」，永远解析到不存在的 `docs/.vitepress/<key>`，导致除 root 外所有 locale 被静默过滤——locale 页丢失 nav/sidebar/lang/lastUpdated 等 themeConfig，`<html lang>` 回退中文。修正为 `resolve(__dirname, '..', l.key)`。
- 文档站构建烤入 8GB Node 堆：`pnpm docs:build` 默认 4GB 堆构建 684 页（58 组件 × 9 语言活渲染）会 OOM（`Ineffective mark-compacts near heap limit`），改用 `node --max-old-space-size=8192 ./node_modules/vitepress/bin/vitepress.js build docs` 直接调 bin，任何调用方（含根级 `scripts/build-docs-all.mjs` 批量构建）都无需手动传 NODE_OPTIONS。
