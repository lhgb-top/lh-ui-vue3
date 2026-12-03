---
'@lh-ui/vue3': minor
---

新增 `LhWatermark` 水印组件（新组件族批次 2 首件）：

- **能力**：文字水印（多行 `\n` 分隔）/ 图片水印（image 优先于 content）、
  单元 tile canvas 离屏生成 dataURL 背景图平铺、`gapX/gapY` 平铺换算、
  `rotate` 旋转、`opacity` 不透明度、`zIndex` 层级、`fullscreen` 全屏覆盖、
  `disabled` 关闭、H5 端 MutationObserver 防篡改自愈（样式被改写回，
  重入守卫防循环）
- tile 平铺换算（`computeWatermarkTile`）与渲染判定消费
  `@lh-ui/share/core/watermark` 纯逻辑（core 单测 15 例唯一一份在 share 仓）
- docs 页同步登记；单测 10 例（jsdom 桩 canvas getContext/toDataURL）
