---
'@lh-ui/vue3': minor
---

新增 `LhSignature` 签名组件（新组件族批次 3，与 FloatingPanel 同批）：

- **能力**：`penColor` 笔色（未传走令牌兜底深色 `#1D2129`，canvas 无法
  解析 CSS 变量故取令牌回退色字面值）、`lineWidth` 线宽（默认 3）、
  `backgroundColor` 背景色（设后画布填充该色）、`disabled` 禁用绘制、
  `guideline` 基准辅助线、`height` 画布高度（默认 200）、`eraser` 橡皮擦
- **事件**：`start`（一笔开始）/ `signing`（绘制中，携带归一后的
  `LhSignaturePoint`）/ `end`（一笔结束，pointerup 与 pointercancel 同口径）
- **方法（defineExpose）**：`toDataURL(type?, quality?)`（canvas.toDataURL
  包装）、`clear()`、`undo()`、`isEmpty()`
- **形态（canvas 2d 全端统一）**：根节点 `div.lh-signature`
  （`role="img"` + `aria-label`），pointer 事件经 core 的 `toSignaturePoint`
  归一（含 dpr 物理像素换算）后由 `drawSmoothSegment`（二次贝塞尔中点
  插值）增量绘制；undo 以笔迹快照（`LhSignatureStroke[]`）为栈，
  出栈后 `redrawSnapshot` 重绘；空态渲染 `__placeholder` 提示（有笔迹后隐去）
- **橡皮擦实现登记**：未设 `backgroundColor` 时以 `destination-out` 合成态
  即时擦透；设有 `backgroundColor` 时按背景色覆盖重绘。橡皮笔迹带平行
  标记存入快照，undo 同步撤销；重绘时普通笔迹走 core `redrawSnapshot`，
  橡皮笔迹按上述口径单独走擦除重绘
- `isEmpty` 双口径：快照空（`isSnapshotEmpty`）时再以画布像素复核
  （`isCanvasBlank` + 十六进制背景色 RGBA 参照）
- 坐标归一 / 平滑绘制 / 去抖 / 快照辅助 / 空白判定全部消费
  `@lh-ui/share/core/signature` 纯逻辑，本仓只写响应式胶水；
  样式消费 `@lh-ui/share/styles/signature`（BEM `lh-signature`）
- docs 页同步登记（表单组件分组）；单测 17 例
