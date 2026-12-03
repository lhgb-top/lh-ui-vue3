# Barcode 條碼

條碼元件（web SVG 形態）：文字經 `@lh-ui/share/core/barcode` 的自製純 JS
編碼器產生模組位元陣列（`encodeBarcode`），再由 `barcodeToSvgPath` 轉成
條模組 path 字串渲染進 `<svg>`（對齊 qrcode 元件形態）。**編碼器為自制
純 JS，零第三方相依**：CODE128（A/B/C 子集自動擇優 + mod 103 檢查碼）
與 EAN-13（12 位補檢查碼 / 13 位驗證）。

支援條高、靜區、前景 / 背景色與可讀數字；空 `value` 與不可編碼輸入
（CODE128 非 ASCII、EAN13 檢查碼不吻合）降級為空狀態（不渲染 svg，
`console.warn` 記錄），絕不讓編碼錯誤冒泡到渲染層。

## 基礎用法

`value` 為編碼內容；`type` 選擇編碼制度（預設 `CODE128`）：

<DemoBlock title="基礎用法">
  <div class="demo-row">
    <LhBarcode value="LH-UI-2026" show-text />
    <LhBarcode value="690123456789" type="EAN13" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基礎用法 -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 基礎用法 -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

EAN-13：12 位輸入自動補檢查碼（如 `690123456789` → `6901234567892`），
13 位輸入檢查碼不吻合時拋錯並降級為空狀態。

## 高度與靜區

`height` 為條高（預設 64px），`margin` 為左右靜區模組數（預設 10，
掃碼辨識的下限）；`showText` 在條碼下方渲染等寬字型可讀數字：

<DemoBlock title="高度與靜區">
  <div class="demo-row">
    <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
    <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 高度與靜區 -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 高度與靜區 -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

## 自訂顏色

`color` 覆寫條模組前景色（未傳走 `--lh-text-primary` 權杖），
`bgColor` 繪製背景 rect（未傳為透明、走樣式表權杖）：

<DemoBlock title="顏色">
  <div class="demo-row">
    <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
    <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 顏色 -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 顏色 -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

## API

### Barcode Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 編碼內容（EAN13 為 12 或 13 位數字） | `string` | `''` |
| type | 編碼制度 | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | 條高（px） | `number` | `64` |
| margin | 左右靜區（模組數） | `number` | `10` |
| color | 前景色（條） | `string` | — |
| bgColor | 背景色（空白） | `string` | — |
| showText | 底部可讀數字 | `boolean` | `false` |
| label | 無障礙可達名稱（預設「條碼」） | `string` | — |
| sx | sx 快速佈局屬性 | `LhSxProps` | — |

### 無障礙

- 根節點為 `role="img"`，可達名稱預設為「條碼」，可由 `label` 覆寫
- 空狀態（空 `value` / 不可編碼降級）不渲染 svg，DOM 中無殘留節點
- 編碼失敗時以 `console.warn` 記錄並降級為空狀態，不拋錯

**編碼器為自制純 JS（CODE128 / EAN-13 標準資料），零第三方相依。**

<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 640px;
}
</style>
