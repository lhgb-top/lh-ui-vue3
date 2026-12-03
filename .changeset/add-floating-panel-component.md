---
'@lh-ui/vue3': minor
---

新增 `LhFloatingPanel` 悬浮面板组件（新组件族批次 3，与 Signature 同批）：

- **能力**：`anchors` 吸附高度数组（数值 px 或 `'百分比'` 字符串，百分比
  按视口高度换算，自动升序 + 去重，默认 `[60, '40%']`）、`modelValue`
  受控档位下标（不传走内部态回退）、`contentDraggable`（默认 true，
  false 时仅头部可拖）、`safeAreaInsetBottom`（默认 true）、`disabled`
- **事件**：`update:modelValue`（v-model 挂钩）、`change`（松手吸附后的
  档位下标）、`heightChange`（面板高度变化，拖拽跟手 + 吸附两口径）
- **插槽**：`header`（拖拽把手区，默认渲染 `__handle` 指示条，拖拽手势
  始终绑定在头部）、`default`（面板内容）
- **形态**：fixed 底部面板（根类 `getFloatingPanelClassNames`，高度内联
  style = `anchorHeightAt(index, px)`）；头部 pointer 拖拽 →
  `computeDragHeight` 跟手（拖拽中加 `--dragging` 修饰关闭高度过渡）→
  松手 `resolveSnapIndex` 吸附最近锚点；`safeAreaInsetBottom` 加
  `--safe-area`；`aria-label` = `getFloatingPanelAria`（「悬浮面板 第 i/N 档」）
- **受控优先**：`modelValue` 传入时档位由使用方控制，松手只抛事件不改
  内部态（使用方不更新则面板回弹）；非受控时写内部档位
- 锚点换算 / 吸附 / 钳制 / 类名 / 无障碍全部消费
  `@lh-ui/share/core/floating-panel` 纯逻辑，本仓只写响应式胶水；
  样式消费 `@lh-ui/share/styles/floating-panel`（BEM `lh-floating-panel`）
- docs 页同步登记（反馈组件分组）；单测 17 例
