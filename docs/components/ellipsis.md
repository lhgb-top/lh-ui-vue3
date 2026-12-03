# Ellipsis 文本省略

文本省略：多行 CSS `line-clamp` 优先（行数经 `--lh-ellipsis-rows` CSS
变量驱动）、`middle` 中间省略走 JS 截断（`truncateMiddle`，全端一致）；
服务「可展开 / 收起、中间省略、自定义 action」场景（纯省略继续用 Text
组件的 ellipsis）。截断与状态换算全部消费 `@lh-ui/share/core/ellipsis`
纯逻辑。

## 基础用法

<DemoBlock title="单行 / 多行省略（CSS line-clamp）">
<div class="demo-row">
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发'
</script>

<template>
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</template>
```

## 中间省略（middle）

`position="middle"` 仅单行生效，走 JS 截断保留首尾：

<DemoBlock title="中间省略">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## 可展开 / 收起

`expandable` 渲染 action；`expanded` 传入即受控（v-model），点击触发
`change` / `clickAction` / `update:expanded`：

<DemoBlock title="展开收起（非受控 + action 文案走语言包）">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## API

### Ellipsis Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 文本内容 | `string` | — |
| rows | 折叠态展示行数（≥1，非法值按 1） | `number` | `1` |
| expandable | 是否可展开（渲染 action） | `boolean` | `false` |
| expanded | 展开态（受控；不传则非受控自管） | `boolean` | — |
| actionText | action 文案（未传走语言包 ellipsis.expand/collapse） | `string` | — |
| position | 省略位置（`end` / `middle`；middle 仅单行） | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | 无障碍名称（未传取内容前 40 字符摘要） | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### Ellipsis Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:expanded | 展开态变化（受控回写） | `expanded: boolean` |
| change | 展开态变化（action 点击） | `expanded: boolean` |
| clickAction | action 被点击（与 change 同时） | — |

### 无障碍

action 为独立可聚焦元素（`role="button"` + `tabindex="0"`，
Enter / Space 触发），`aria-expanded` 随展开态同步；根节点
`aria-label` 取 `ellipsisLabel` 或内容摘要。

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备，中表里外共十仓。'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
