# Qrcode 二維碼

二維碼元件（web 端 SVG 形態）：文本經 `@lh-ui/share/core/qrcode` 的自研純 JS
編碼器生成模組矩陣（`encodeQrcode`），再由 `qrcodeToSvgPath` 轉成深色模組 path
串算繪進 `<svg>`。**編碼器為自研純 JS，零第三方依賴，v1-40 全支援**（位元組模式、
UTF-8 中文、四檔糾錯、自動遮罩擇優）。支援糾錯級別、版本與靜默區透傳，
顏色 / 尺寸自訂；空 `value` 與超容量文本降級為空態（不算繪 svg，`console.warn`
記錄），絕不讓編碼錯誤冒泡到算繪層。

與 `Watermark` 的邊界：`Watermark` 是給頁面打浮水印（qr 浮水印是其子能力）；
`Qrcode` 是獨立的純展示二維碼元件，無事件無插槽，只消費 props。

## 基礎用法

`value` 為編碼文本（UTF-8，支援中文）；`size` 控制算繪像素尺寸（預設 120，
viewBox 跟隨模組數 + 靜默區等比縮放，任意尺寸不失真）：

<DemoBlock title="基礎用法">
<div class="demo-row">
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
</script>

<template>
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</template>
```

## 糾錯級別

`level` 四檔（`L` 7% / `M` 15% / `Q` 25% / `H` 30% 容錯），級別越高相同文本的
矩陣越密；掃碼場景建議 `M`（預設），海報 / 包裝等易污損場景建議 `H`：

<DemoBlock title="糾錯級別">
<div class="demo-row">
  <LhQrcode :value="text" level="L" />
  <LhQrcode :value="text" level="M" />
  <LhQrcode :value="text" level="Q" />
  <LhQrcode :value="text" level="H" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" level="H" />
```

`version`（1-40，預設 0 = 自動選最小可容納版本）與 `margin`（靜默區模組數，
預設 4，掃碼識別的下限）可直接透傳給編碼器；包圍式排版建議保持 4 以上。

## 自訂顏色與尺寸

`color` 覆寫模組前景色（未傳走 `--lh-text-primary` 令牌 / 預設深色），
`bgColor` 算繪背景 rect（未傳為透明、走樣式表 `--lh-bg-color` 令牌）：

<DemoBlock title="顏色與尺寸">
<div class="demo-row">
  <LhQrcode :value="text" color="#2B4C7C" :size="140" />
  <LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
  <LhQrcode :value="text" :size="140" :margin="2" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" color="#2B4C7C" :size="140" />
<LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
```

## API

### Qrcode Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| value | 編碼文本（UTF-8 支援中文；空值算繪空態） | `string` | `''` |
| level | 糾錯級別（L 7% / M 15% / Q 25% / H 30% 容錯） | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | 版本 1-40；0 = 自動選最小可容納版本 | `number` | `0` |
| margin | 靜默區模組數（預設 4，spec 最小值） | `number` | `4` |
| color | 模組前景色（未傳走 lh-qrcode 令牌 / 預設深色） | `string` | — |
| bgColor | 背景色（未傳不算繪背景 rect，走樣式表令牌） | `string` | — |
| size | 算繪像素尺寸 | `number` | `120` |
| label | 無障礙可達名稱 | `string` | — |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### 無障礙

- 根節點為 `role="img"`，可達名稱預設「二維碼」，可由 `label` 覆寫
- 空態（空 `value` / 超容量降級）不算繪 svg，DOM 中無殘留節點
- 編碼失敗時 `console.warn` 記錄並降級為空態，不拋錯

**編碼器為自研純 JS，零第三方依賴，v1-40 全支援。**

<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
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
