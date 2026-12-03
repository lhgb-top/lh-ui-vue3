---
'@lh-ui/vue3': minor
---

新增 `LhCircleProgress` 进度环组件（新组件族批次 2，与 progress 组件的 circle
形态并行存在、互不影响）：

- **能力**：`modelValue`（0-100，纯受控、无事件、越界自动钳制）、`size` /
  `strokeWidth` 自定义环几何（viewBox 跟随 size 等比缩放）、`color` 单色或
  渐变色组（数组 ≥2 项时渲染 defs 内唯一 `linearGradient`，id 基于实例 uid
  不撞名）、`trackColor` 轨道色透传、`clockwise` 逆时针（svg 追加
  `scaleX(-1)`）、`startAngle` 起始角（0 = 12 点钟方向，顺时针为正）、
  `showText` / `format` / 默认插槽三级文案控制、`linecap` 描边端点形状、
  `label` 无障碍名称
- 几何换算（半径 / 圆心 / 周长 / dasharray / 旋转角）、颜色归一
  （`resolveCircleColors`）、根类名（`showText=false` 加
  `lh-circle-progress--no-text` 修饰）、无障碍属性包全部消费
  `@lh-ui/share/core/circle-progress` 纯逻辑，本仓只写响应式胶水
- docs 页同步登记（数据展示分组）；单测 13 例
