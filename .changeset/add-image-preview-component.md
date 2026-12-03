---
'@lh-ui/vue3': minor
---

新增 `LhImagePreview` 图片预览组件（新组件族批次 2，与 image 组件内嵌的
`LhImageViewer` 并行存在、互不影响）：

- **能力**：`images` 图片列表（空值自动过滤）、`modelValue` 受控下标
  （`-1` / 不传 = 关闭）、`loop` 循环翻页（默认 true）、`showIndex` 下标指示
  （「1 / 5」）、`swipeDuration` 滑动动画时长、`closeOnPressOverlay` 点击遮罩
  关闭、`showClose` 桌面端关闭按钮、`minZoom` / `maxZoom` 缩放域（默认 1–3）、
  `label` 无障碍可达名称
- **手势（web 端自绘形态）**：滚轮缩放（`clampScale` 钳制）、放大态拖拽平移
  （`clampPan` 边界兜底）、原尺寸态水平滑动翻页（50px 阈值）、键盘
  `←` / `→` 翻页与 `Escape` 关闭（打开期间窗口级监听）
- **方法**：`open(index?)`（下标经 core 归一：loop 取模回绕、非 loop 钳到边界，
  默认 0）、`close()`（置 -1 并抛 close）
- 下标换算 / 缩放钳制 / 平移边界 / 根类名 / 下标文案 / 无障碍标签全部消费
  `@lh-ui/share/core/image-preview` 纯逻辑，本仓只写响应式胶水与手势绑定；
  根节点 `Teleport` 到 body，关闭态不渲染图片
- docs 页同步登记（反馈组件分组，紧随 Image）；与 `LhImageViewer` 的
  场景边界已在文档登记；单测 19 例
