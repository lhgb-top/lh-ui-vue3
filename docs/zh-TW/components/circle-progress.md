# CircleProgress 環形進度

環形進度：`viewBox` 跟隨 `size` 等比縮放（不再是 progress 元件 circle 形態的固定
100×100 畫布），半徑、周長、`stroke-dasharray` 全部由 `@lh-ui/share/core/circle-progress`
純邏輯換算（`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`），
視覺零分叉。支援漸層色（`color` 陣列）、自訂起始角（`startAngle`）、
逆時針（`clockwise`）、描邊端點（`linecap`）與文案格式化（`format`）。

## 基礎用法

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

// 純受控元件：自身不發射事件，百分比由外部狀態驅動
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## 漸層色

`color` 傳陣列（≥2 項）時，元件算繪 `defs` 內唯一的 `linearGradient`
（id 基於實例 uid，多實例不撞名），首尾對齊陣列端點：

<DemoBlock title="漸層進度環">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## 逆時針與起始角

`clockwise=false` 時 svg 追加 `scaleX(-1)` 鏡像；`startAngle` 以 12 點鐘方向為 0
度、順時針為正（0 = 頂部、90 = 3 點鐘、180 = 底部、270 = 9 點鐘）：

<DemoBlock title="方向與起點">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## 自訂文案與軌道色

`format` 格式化預設文案；預設插槽覆寫整段文案；`trackColor` 透傳軌道描邊色
（未傳走 `--lh-bg-color-disabled` 令牌）：

<DemoBlock title="文案與軌道">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `已完成 ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">進度 {{ percentage }} 分</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| modelValue | 進度百分比 0-100（受控，預設 0，超出自動鉗制） | `number` | `0` |
| size | 環尺寸 px（直徑） | `number` | `120` |
| strokeWidth | 描邊寬度 px | `number` | `6` |
| color | 進度色：單色字串或漸層色陣列（陣列 ≥2 項首尾作漸層端點） | `string \| string[]` | — |
| trackColor | 軌道色（未傳走 lh-circle-progress-track 令牌） | `string` | — |
| clockwise | 順時針（預設 true） | `boolean` | `true` |
| startAngle | 起始角度（度，0 = 12 點鐘方向，順時針為正） | `number` | `0` |
| showText | 顯示預設百分比文案 | `boolean` | `true` |
| format | 文案格式化（預設取整百分號） | `LhCircleProgressFormatter` | — |
| linecap | 描邊端點形狀（預設 round） | `LhCircleProgressLinecap` | `'round'` |
| label | 無障礙可達名稱 | `string` | — |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### CircleProgress Slots

| 插槽名 | 說明 | 作用域參數 |
| --- | --- | --- |
| default | 覆寫預設百分比文案 | `{ percentage: number }` |

### 無障礙

根節點為 `role="progressbar"`，帶 `aria-valuemin=0` / `aria-valuemax=100` /
`aria-valuenow=鉗制後的百分比`；`label` 作為可達名稱（無可見文案時建議必傳）。
文案容器 `pointer-events: none`，不干擾互動。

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
