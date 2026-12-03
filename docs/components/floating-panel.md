# FloatingPanel 悬浮面板

fixed 底部悬浮面板：锚点（`anchors`）支持数值 px 与 `'百分比'` 字符串
（按视口高度换算），头部 / 内容区（`contentDraggable`）拖拽跟手
（`computeDragHeight` + `--dragging` 关过渡），松手按最近锚点吸附
（`resolveSnapIndex`）。档位下标支持受控 `modelValue`，非受控时内部态回退。

## 基础用法

默认锚点 `[60, '40%']`（40% 按视口高度换算），拖拽把手在最低与最高档
之间吸附：

<DemoBlock title="基础悬浮面板">
<LhFloatingPanel>
  <div class="panel-body">面板内容：往上拖可展开到 40% 视口高度</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// 非受控：档位由组件内部维护，change 回调拿档位下标
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>面板内容</div>
  </LhFloatingPanel>
</template>
```

## 受控档位（v-model）

传入 `modelValue` 即受控：拖拽松手只抛 `update:modelValue` / `change`，
档位由使用方控制；使用方不更新则面板回弹到当前档位：

<DemoBlock title="受控档位">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">当前第 2 档（40% 视口高度）</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## 自定义锚点

数值与百分比可混用，内部自动换算 + 升序 + 去重：

<DemoBlock title="自定义锚点">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">三档锚点：80px / 30% / 70% 视口高度</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## 头部插槽与配置项

`header` 插槽覆盖默认把手（拖拽手势仍在头部生效）；`contentDraggable=false`
时仅头部可拖、内容区正常滚动；`safeAreaInsetBottom=false` 去掉底部安全区
留白；`disabled` 禁用拖拽：

<DemoBlock title="自定义头部">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">拖我展开</div>
  </template>
  <div class="panel-body">仅头部可拖（content-draggable=false）</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">拖我展开</div>
  </template>
  <div>内容</div>
</LhFloatingPanel>
```

## API

### FloatingPanel Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| anchors | 吸附高度数组（数值 px 或 '百分比' 字符串，自动换算 / 升序 / 去重） | `(number \| string)[]` | `[60, '40%']` |
| modelValue | 当前吸附档位下标（受控；不传走内部态） | `number` | — |
| contentDraggable | 内容区可拖拽（false 时仅头部拖拽） | `boolean` | `true` |
| safeAreaInsetBottom | 底部安全区留白（加 `--safe-area` 修饰） | `boolean` | `true` |
| disabled | 禁用拖拽 | `boolean` | `false` |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### FloatingPanel Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | 吸附档位变化（v-model 挂钩） | `(index: number)` |
| change | 松手吸附后档位变化 | `(anchorIndex: number)` |
| heightChange | 面板高度变化（拖拽跟手 + 吸附两口径） | `(height: number)` |

### FloatingPanel Slots

| 插槽名 | 说明 | 作用域参数 |
| --- | --- | --- |
| header | 拖拽把手区（默认渲染 `__handle` 指示条，拖拽手势始终绑定在头部） | — |
| default | 面板内容 | — |

### 无障碍

根节点 `aria-label` 由 `getFloatingPanelAria` 生成（自定义优先，否则
「悬浮面板 第 i / N 档」）；`disabled` 时加 `--disabled` 修饰切断指针事件。

<script setup lang="ts">
import { LhFloatingPanel } from '@lh-ui/vue3'
</script>

<style scoped>
.panel-body {
  padding: 12px 16px;
  color: var(--lh-text-primary, #1D2129);
}
.custom-handle {
  padding: 8px 16px;
  font-size: 13px;
  color: var(--lh-text-secondary, #4E5969);
}
</style>
