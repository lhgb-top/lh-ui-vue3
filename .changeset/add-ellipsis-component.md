---
'@lh-ui/vue3': minor
---

新增 `LhEllipsis` 文本省略组件（新组件族批次 2）：

- **能力**：多行 CSS `line-clamp`（行数经 `--lh-ellipsis-rows` CSS 变量
  驱动）、`middle` 中间省略走 JS 截断（首尾 8 字符 + 中段省略号，全端
  一致）、`expandable` 展开 / 收起 action（受控 v-model 与非受控双形态）、
  自定义 actionText、Enter / Space 键盘操作、`aria-expanded` 同步
- 截断换算（`truncateMiddle` / `truncateEnd`）、行数规范化、展开态判定
  全部消费 `@lh-ui/share/core/ellipsis` 纯逻辑；语言包十语言新增
  `ellipsis.expand / collapse` 键
- docs 页同步登记；单测 10 例
