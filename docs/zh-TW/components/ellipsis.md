# Ellipsis 文本省略

文本省略：多行 CSS `line-clamp` 優先（行數經 `--lh-ellipsis-rows` CSS
變數驅動）、`middle` 中間省略走 JS 截斷（`truncateMiddle`，全端一致）；
服務「可展開 / 收合、中間省略、自訂 action」場景（純省略繼續用 Text
元件的 ellipsis）。截斷與狀態換算全部消費 `@lh-ui/share/core/ellipsis`
純邏輯。

## 基礎用法

<DemoBlock title="單行 / 多行省略（CSS line-clamp）">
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

## 中間省略（middle）

`position="middle"` 僅單行生效，走 JS 截斷保留首尾：

<DemoBlock title="中間省略">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## 可展開 / 收合

`expandable` 算繪 action；`expanded` 傳入即受控（v-model），點擊觸發
`change` / `clickAction` / `update:expanded`：

<DemoBlock title="展開收合（非受控 + action 文案走語言包）">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## API

### Ellipsis Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| content | 文本內容 | `string` | — |
| rows | 摺疊態顯示行數（≥1，非法值按 1） | `number` | `1` |
| expandable | 是否可展開（算繪 action） | `boolean` | `false` |
| expanded | 展開態（受控；不傳則非受控自管） | `boolean` | — |
| actionText | action 文案（未傳走語言包 ellipsis.expand/collapse） | `string` | — |
| position | 省略位置（`end` / `middle`；middle 僅單行） | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | 無障礙名稱（未傳取內容前 40 字元摘要） | `string` | — |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### Ellipsis Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:expanded | 展開態變化（受控回寫） | `expanded: boolean` |
| change | 展開態變化（action 點擊） | `expanded: boolean` |
| clickAction | action 被點擊（與 change 同時） | — |

### 無障礙

action 為獨立可聚焦元素（`role="button"` + `tabindex="0"`，
Enter / Space 觸發），`aria-expanded` 隨展開態同步；根節點
`aria-label` 取 `ellipsisLabel` 或內容摘要。

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui 是一個跨端元件庫家族，雙血脈架構，八倉齊發，文件站十站齊備，中表裡外共十倉。'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
