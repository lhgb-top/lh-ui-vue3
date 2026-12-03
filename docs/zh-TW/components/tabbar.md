# Tabbar 底部標籤欄

應用級底部導覽：啟動項下標（受控 `modelValue`，非受控時內部狀態回退）、
圖示 / 啟動圖示、角標（數字溢位 `99+` / 圓點）。不整合路由
（DEV-F1 先例：僅拋 `select` + `update:modelValue`，導覽由使用方接線）。

啟動狀態換算（越界鉗制）、角標格式化、類別名稱與無障礙標籤全部來自
`@lh-ui/share/core/tabbar` 的純函式。

## 基礎用法

`items` 為標籤項（`text` 必填，`icon` / `activeIcon` 可選）。展示頁使用
`:fixed="false"` 內嵌顯示，行動應用情境預設 `fixed` 固定於可視區底部：

<DemoBlock title="基礎用法">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: '首頁', icon: 'home' },
  { text: '探索', icon: 'search' },
  { text: '我的', icon: 'user' },
]
</script>

<template>
  <!-- 基礎用法 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: '首頁', icon: 'home' },
        { text: '探索', icon: 'search' },
        { text: '我的', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- 基礎用法 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

切換時元件拋 `update:modelValue`（新下標）與 `select`（啟用項下標，
與五端契約一致）；綁定 `v-model` 即受控，不綁定時使用內部狀態：

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## 角標與停用

`badge` 為數字（`>99` 顯示 `99+`）或 `true`（圓點）；`dot` 為圓點提示，
與 `badge` 同時設定時以 `badge` 為優先；`disabled` 將該項灰化且點擊無效：

<DemoBlock title="角標與停用">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: '訊息', icon: 'message', badge: 5 },
  { text: '待辦', icon: 'task', badge: 120 },
  { text: '動態', icon: 'star', dot: true },
  { text: '我的', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- 角標與停用 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: '訊息', icon: 'message', badge: 5 },
        { text: '待辦', icon: 'task', badge: 120 },
        { text: '動態', icon: 'star', dot: true },
        { text: '我的', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- 角標與停用 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## 固定底部與安全區

`fixed`（預設 `true`）固定於可視區底部，z-index 1050（高於 navbar、
低於彈層堆疊）；`placeholder`（預設 `true`）渲染等高佔位塊防止內容
塌陷；`safeAreaInsetBottom`（預設 `true`）在瀏海機種底部加入安全區
留白：

```vue
<LhTabbar :items="items" v-model="active" />
<!-- 等同於預設：fixed + placeholder + safe-area-inset-bottom 全開 -->
```

## API

### Tabbar Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| modelValue | 啟動項下標（受控；不傳時內部狀態回退） | `number` | — |
| items | 標籤項清單 | `LhTabbarItem[]` | `() => []` |
| fixed | 固定底部 | `boolean` | `true` |
| placeholder | fixed 時佔位防塌陷 | `boolean` | `true` |
| safeAreaInsetBottom | 底部安全區留白 | `boolean` | `true` |
| label | 無障礙可達名稱（預設「lh-tabbar」） | `string` | — |
| sx | sx 快速佈局屬性 | `LhSxProps` | — |

### Tabbar Items

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| text | 標籤文案 | `string` | — |
| icon | 圖示名稱 | `string` | — |
| activeIcon | 啟動狀態圖示名稱（不傳則使用 icon） | `string` | — |
| dot | 圓點提示（與 badge 互斥：badge 優先） | `boolean` | `false` |
| badge | 數字角標（>99 顯示 99+；true 顯示圓點） | `number \| true` | — |
| disabled | 停用該項 | `boolean` | `false` |

### Tabbar Events

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:modelValue | 啟動下標變化 | `(index: number)` |
| select | 點擊非停用項時觸發 | `(index: number)` |

### 無障礙

- 每項為真實的 `<button>`，`aria-label` 預設為「{text}，第 {n} 項」，啟動項再加上「目前」
- 啟動項帶有 `aria-current="true"`，停用項以 `disabled` 屬性阻斷點擊
- 越界的 `modelValue` 會自動鉗制到合法區間（core 的 clampTabbarIndex）

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: '首頁', icon: 'home' },
  { text: '探索', icon: 'search' },
  { text: '我的', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: '訊息', icon: 'message', badge: 5 },
  { text: '待辦', icon: 'task', badge: 120 },
  { text: '動態', icon: 'star', dot: true },
  { text: '我的', icon: 'user', disabled: true },
]
</script>
