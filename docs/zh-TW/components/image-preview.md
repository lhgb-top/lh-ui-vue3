# ImagePreview 圖片預覽

全螢幕圖片預覽元件（web 端自繪形態）：根節點 `Teleport` 到 `body` 的懸影遮罩，
下標走 `v-model` 受控（`-1` / 不傳 = 關閉），支援循環翻頁、下標指示、滾輪縮放、
放大態拖曳平移、原尺寸態水平滑動翻頁與鍵盤操作。下標換算、縮放鉗制、平移邊界、
文案與無障礙標籤全部由 `@lh-ui/share/core/image-preview` 純邏輯換算
（`resolveImagePreviewIndex` / `clampScale` / `clampPan` / `getImagePreviewIndexText`），
本元件只寫響應式膠水與手勢繫結。

與 `Image` 元件內嵌 viewer 的邊界：`Image` 的 `preview` + `preview-src-list`
是「點圖即看」的輕量內嵌形態（工具列按鈕縮放 / 旋轉，無 `v-model` 下標）；
`ImagePreview` 是獨立的受控預覽層，自己持有圖片列表與當前下標，適合列表 /
瀑布流等「圖不算繪在頁面上」的場景。兩者互不依賴，可按場景擇用，也可以把
`Image` 的預覽入口替換為 `ImagePreview`（自行接管 `@click` 與 `images`）。

## 基礎用法

兩種驅動形態：`v-model` 綁定下標（外部狀態控制開合），或拿 `ref` 呼叫
`open()` / `close()`（元件內部態兜底，未綁定時同樣可用）。

<DemoBlock title="受控下標">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">開啟第一張</LhButton>
  <LhButton size="small" @click="index = 2">開啟第三張</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / 不傳 = 關閉；>= 0 為當前下標
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">打开第一张</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="方法呼叫">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">方法 open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">方法 open(2)</LhButton>
</div>
<LhImagePreview ref="preview" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="preview?.open(0)">方法 open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## 手勢與鍵盤

- **滾輪縮放**：在圖片上捲動滾輪即縮放（無需 Ctrl 組合鍵），範圍
  `minZoom`–`maxZoom`（預設 1–3），由 `clampScale` 鉗制
- **拖曳平移**：`scale > 1` 時按住拖曳平移圖片，邊界由 `clampPan` 兜底
  （不露出黑邊）；鬆手後按 `swipeDuration` 回彈
- **水平滑動翻頁**：`scale == 1` 時左右滑動超過 50px 切換上 / 下一張，
  窄螢幕（≤768px）下桌面翻頁按鈕自動隱藏，手勢接管
- **鍵盤**：開啟期間 `←` / `→` 翻頁、`Escape` 關閉（視窗級監聽，焦點不在
  元件內也可操作）
- 點擊遮罩關閉可由 `closeOnPressOverlay` 關閉

<DemoBlock title="循環與非循環">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">開啟（循環）</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">開啟（非循環）</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## API

### ImagePreview Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| images | 圖片位址列表（空值自動過濾） | `string[]` | — |
| modelValue | 當前下標（受控；-1 或不傳 = 關閉） | `number` | — |
| loop | 循環翻頁（預設 true） | `boolean` | `true` |
| showIndex | 顯示下標指示（預設 true） | `boolean` | `true` |
| swipeDuration | 滑動動畫時長 ms（預設 300） | `number` | `300` |
| closeOnPressOverlay | 點擊遮罩關閉（預設 true） | `boolean` | `true` |
| showClose | 桌面端顯示關閉按鈕（預設 true） | `boolean` | `true` |
| minZoom | 縮放下限（預設 1） | `number` | `1` |
| maxZoom | 縮放上限（預設 3） | `number` | `3` |
| label | 無障礙可達名稱（預設「圖片預覽 第 i / N 張」） | `string` | — |

### ImagePreview Events

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:modelValue | 當前下標回寫（含關閉態 `-1`） | `(index: number)` |
| change | 使用者互動切換下標時觸發（開啟 / 上一張 / 下一張 / 滑動 / 鍵盤） | `(index: number)` |
| close | 關閉時觸發 | — |

### ImagePreview 方法

透過 `ref` 可以呼叫元件暴露的方法：

| 方法名 | 說明 | 參數 |
| --- | --- | --- |
| open | 開啟預覽（下標經 core 歸一：loop 取模回繞、非 loop 鉗到邊界；預設 0） | `(index?: number)` |
| close | 關閉預覽（下標置 `-1` 並拋 `close`） | — |

### 無障礙

- 根節點為 `role="dialog"` + `aria-modal="true"`，可達名稱預設
  「圖片預覽 第 i / N 張」，可由 `label` 覆寫
- 關閉與翻頁按鈕全部帶 `aria-label`（關閉 / 上一張 / 下一張）
- 鍵盤可達：`←` / `→` 翻頁、`Escape` 關閉，無需聚焦元件內部
- 關閉態不算繪圖片（`v-if`），DOM 中無殘留媒體節點

<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const index = ref(-1)
const loopIndex = ref(-1)
const noloopIndex = ref(-1)
const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}
</style>
