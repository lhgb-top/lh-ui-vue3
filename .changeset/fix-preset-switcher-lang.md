---
'@lh-ui/plus': patch
---

文档站预设色板切换器语言判断修复：
- page.lang 恒为 undefined（VitePress PageData 无此字段），切换器在所有
  外语页固定显示中文标题与中文预设名；改用 useData().lang（按当前路由
  解析 locale lang，如 /en/ → en-US），外语页正确显示「Theme preset」
  解析 locale lang，如 /en/ → en-US），外语页正确显示「Theme preset」
  与英文预设名（Pine Green 等）。
- 顺带修复构建阻塞：扩编新增的 179 个组件文档页里的裸 `<script setup>`
  块带 TS 类型注解，VitePress 按 SFC 编译时缺 `lang="ts"` 报错，
  统一补 `lang="ts">`（docs:build 恢复通过，仅余非致命的 SSR
  window 未定义警告，来自 Demo 基建既有代码）。
