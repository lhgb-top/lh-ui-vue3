# Watermark 浮水印

浮水印：單元 tile 由 canvas 離屏生成 dataURL 後以背景圖平鋪，覆蓋在受保護
內容之上（`pointer-events:none` + 防選取）。文字與圖片兩種模式；H5 端帶
MutationObserver 防篡改自癒。tile 平鋪換算（`computeWatermarkTile`）與
算繪判定全部消費 `@lh-ui/share/core/watermark` 純邏輯。

## 基礎用法

<DemoBlock title="文字浮水印（多行以 \\n 分隔）">
<div class="demo-row">
  <LhWatermark content="lh-ui 家族\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>受保護的內容：拖入圖片、文本或任何業務區塊。</p>
      <p class="demo-note">浮水印疊加在本區域之上，不阻斷互動。</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="lh-ui 家族" :font-size="16" :gap-x="120">
    <div>受保护的内容</div>
  </LhWatermark>
</script>
```

## 圖片浮水印與全螢幕

`image` 優先於 `content`；`fullscreen` 覆蓋視區（fixed 定位）：

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## API

### Watermark Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| content | 浮水印文字（多行以 `\n` 分隔）；image 未傳時生效 | `string` | — |
| image | 浮水印圖片位址；傳入時優先於 content | `string` | — |
| opacity | 整體不透明度（0-1） | `number` | `0.15` |
| rotate | 單元 tile 旋轉角度 | `number` | `-22` |
| gapX | 水平間距 px | `number` | `100` |
| gapY | 垂直間距 px（未傳取 gapX） | `number` | — |
| fontSize | 文字字級 px（未傳取 watermark.fontSize 令牌） | `number` | `14` |
| fontColor | 文字顏色（未傳取 color.text.primary 令牌） | `string` | — |
| zIndex | 浮水印層層級（未傳取 zIndex.normal） | `number` | `100` |
| fullscreen | true 全螢幕覆蓋；false 絕對定位於最近定位父級 | `boolean` | `false` |
| disabled | 關閉浮水印（不算繪浮水印層） | `boolean` | `false` |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### Watermark Slots

| 名稱 | 說明 |
| --- | --- |
| default | 受保護內容（浮水印疊加其上） |

### 無障礙

浮水印層 `aria-hidden="true"`；根節點 `aria-label="浮水印"`。

<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<style scoped>
.watermark-demo-content {
  min-height: 140px;
  padding: 16px;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  background: #fff;
}
</style>
