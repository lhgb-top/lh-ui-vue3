# Carousel 輪播

橫向輪播：觸控拖曳（位移 / 速度雙閾值）、自動輪播（hover 與拖曳期間暫停）、
循環回繞與邊界鉗制兩種模式、dots 指示器（bottom 文件流 / overlay 疊加）與桌面箭頭。
頁序數學全部消費 `@lh-ui/share/core/carousel`。

## 基礎用法

<DemoBlock title="基礎用法（自動輪播 + loop）">
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">水墨</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">丹青</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">工笔</div>
  </LhCarousel>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCarousel } from '@lh-ui/vue3'
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>水墨</div>
    <div>丹青</div>
    <div>工笔</div>
  </LhCarousel>
</div>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>水墨</div>
    <div>丹青</div>
    <div>工笔</div>
  </LhCarousel>
</div>
</template>
```

## 非循環 + 桌面箭頭 + 受控

<DemoBlock title="非循環（到邊停止）+ 箭頭 + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">頁一</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">頁二</div>
  </LhCarousel>
</div>
<p class="demo-note">當前頁：{{ page }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>页一</div>
    <div>页二</div>
  </LhCarousel>
</div>
<p>当前页：{{ page }}</p>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
  data() {
    return { page: 0 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>页一</div>
    <div>页二</div>
  </LhCarousel>
</div>
<p>当前页：{{ page }}</p>
</template>
```

## Carousel API

### Props

| 屬性名 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| v-model / modelValue | 當前頁序號（受控；不傳非受控自走） | `number` | — |
| autoplay | 自動輪播間隔 ms（0 / 不傳 = 不自動） | `number` | `0` |
| loop | 循環回繞 | `boolean` | `true` |
| indicator | 指示器形態 | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | 指示器位置 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 高度 px | `number` | `200` |
| showArrow | 顯示左右箭頭（桌面端） | `boolean` | `false` |
| disabled | 停用 | `boolean` | `false` |
| ariaLabel | 無障礙名稱（未傳取頁碼播報） | `string` | — |
| sx | 快速版面配置屬性 | `LhSxProps` | — |

### Events

| 屬性名 | 說明 | 類型 |
| --- | --- | --- |
| update:modelValue | 受控頁序回寫 | `(value: number)` |
| change | 頁面切換 | `(value: number)` |

### Slots

| 屬性名 | 說明 |
| --- | --- |
| default | 輪播頁內容（每直接子節點一頁） |
| item | 具名分頁插槽 `{ index }`（與 default 二選一） |

### 方法（ref）

| 方法 | 說明 |
| --- | --- |
| prev() / next() | 上一頁 / 下一頁 |
| goTo(index) | 跳轉到指定頁 |

### 無障礙

- 根元素 `role="region"` + `aria-roledescription="carousel"`，可達名稱取 `ariaLabel`
  或頁碼播報文案；方向鍵 ←/→ 翻頁；非當前頁 `aria-hidden`

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
