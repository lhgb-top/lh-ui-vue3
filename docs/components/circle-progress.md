# CircleProgress 进度环

环形进度：`viewBox` 跟随 `size` 等比缩放（不再是 progress 组件 circle 形态的固定
100×100 画布），半径、周长、`stroke-dasharray` 全部由 `@lh-ui/share/core/circle-progress`
纯逻辑换算（`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`），
视觉零分叉。支持渐变色（`color` 数组）、自定义起始角（`startAngle`）、
逆时针（`clockwise`）、描边端点（`linecap`）与文案格式化（`format`）。

## 基础用法

<DemoBlock title="受控百分比">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// 纯受控组件：自身不发射事件，百分比由外部状态驱动
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## 渐变色

`color` 传数组（≥2 项）时，组件渲染 `defs` 内唯一的 `linearGradient`
（id 基于实例 uid，多实例不撞名），首尾对齐数组端点：

<DemoBlock title="渐变进度环">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## 逆时针与起始角

`clockwise=false` 时 svg 追加 `scaleX(-1)` 镜像；`startAngle` 以 12 点钟方向为 0
度、顺时针为正（0 = 顶部、90 = 3 点钟、180 = 底部、270 = 9 点钟）：

<DemoBlock title="方向与起点">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## 自定义文案与轨道色

`format` 格式化默认文案；默认插槽覆盖整段文案；`trackColor` 透传轨道描边色
（未传走 `--lh-bg-color-disabled` 令牌）：

<DemoBlock title="文案与轨道">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `已完成 ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">进度 {{ percentage }} 分</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 进度百分比 0-100（受控，默认 0，超出自动钳制） | `number` | `0` |
| size | 环尺寸 px（直径） | `number` | `120` |
| strokeWidth | 描边宽度 px | `number` | `6` |
| color | 进度色：单色字符串或渐变色数组（数组 ≥2 项首尾作渐变端点） | `string \| string[]` | — |
| trackColor | 轨道色（未传走 lh-circle-progress-track 令牌） | `string` | — |
| clockwise | 顺时针（默认 true） | `boolean` | `true` |
| startAngle | 起始角度（度，0 = 12 点钟方向，顺时针为正） | `number` | `0` |
| showText | 展示默认百分比文案 | `boolean` | `true` |
| format | 文案格式化（默认取整百分号） | `LhCircleProgressFormatter` | — |
| linecap | 描边端点形状（默认 round） | `LhCircleProgressLinecap` | `'round'` |
| label | 无障碍可达名称 | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### CircleProgress Slots

| 插槽名 | 说明 | 作用域参数 |
| --- | --- | --- |
| default | 覆盖默认百分比文案 | `{ percentage: number }` |

### 无障碍

根节点为 `role="progressbar"`，带 `aria-valuemin=0` / `aria-valuemax=100` /
`aria-valuenow=钳制后的百分比`；`label` 作为可达名称（无可见文案时建议必传）。
文案容器 `pointer-events: none`，不干扰交互。

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
