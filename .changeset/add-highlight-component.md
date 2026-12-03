---
'@lh-ui/vue3': minor
---

新增 `LhHighlight` 文本高亮组件（新组件族批次 2）：

- **能力**：按关键词把内容切成普通文本与命中段，命中段渲染为
  `<mark class="lh-highlight__mark">`；支持单关键词 / 多关键词、
  大小写归一匹配（默认）与 `caseSensitive` 精确匹配、同位置重叠词最长
  匹配、`maxLength` 内容截断（追加 `…`，截断在切分前进行，省略号位置
  稳定）、`highlightClass` / `highlightStyle` 透传到 mark、
  `highlight` 作用域插槽（`{ keyword, index, segment }` 自定义命中段渲染）
- 切分（`splitByKeywords`）、关键词归一、根类名（整段无命中加
  `lh-highlight--plain` 修饰）、无障碍标签全部消费
  `@lh-ui/share/core/highlight` 纯逻辑，本仓只写响应式胶水
- docs 页同步登记；单测 12 例
