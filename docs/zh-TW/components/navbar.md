# Navbar 頂部導覽列

應用級頂部導覽列：中間標題 + 左右操作區（文字 / 圖示可同顯），支援
`fixed` 固定頂部與佔位防塌陷。渲染判定（兩側是否渲染、類別名稱、無障礙
標籤）全部來自 `@lh-ui/share/core/navbar` 的純函式，左側按鈕的讀屏文案
走 locales 的「返回」。

與 `Menu` 的邊界：`Menu` 是頁面內導覽選單（多級 / 垂直）；
`Navbar` 是行動應用式頂部列（返回 + 標題 + 操作）。

## 基礎用法

`title` 為中間標題（兩側用 `flex: 1` 置中，長文案自動省略）；
`leftText` / `rightText` 控制左右按鈕，點擊分別拋 `left-click` /
`right-click`：

<DemoBlock title="基礎用法">
  <LhNavbar title="訂單詳情" left-text="返回" right-text="更多" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基礎用法 -->
  <LhNavbar title="訂單詳情" left-text="返回" right-text="更多" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 基礎用法 -->
  <LhNavbar title="訂單詳情" left-text="返回" right-text="更多" />
</template>
```

## 圖示按鈕

`leftIcon` / `rightIcon` 傳 `lh-icon` 圖示名稱，與文字可同顯（按鈕間距
由樣式表 `--lh-spacing-xs` 控制）；不傳文字時，左側按鈕的讀屏文案回退
locales 的「返回」：

<DemoBlock title="圖示按鈕">
  <LhNavbar title="訊息" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 圖示按鈕 -->
  <LhNavbar title="訊息" left-icon="arrow-left" right-icon="more" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 圖示按鈕 -->
  <LhNavbar title="訊息" left-icon="arrow-left" right-icon="more" />
</template>
```

## 無分隔線與插槽

`bordered` 預設 `true`（底部分隔線隨權杖），設為 `false` 可去除；
`title` / `left` / `right` 三個插槽可覆寫 props：

<DemoBlock title="無分隔線與插槽">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">自訂左側</span>
    </template>
    <template #title>自訂標題</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 無分隔線與插槽 -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>自訂左側</span>
    </template>
    <template #title>自訂標題</template>
  </LhNavbar>
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 無分隔線與插槽 -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>自訂左側</span>
    </template>
    <template #title>自訂標題</template>
  </LhNavbar>
</template>
```

## 固定頂部

`fixed` 固定到可視區頂部（z-index 1000，低於彈層堆疊），`placeholder`
預設隨 `fixed` 渲染等高佔位塊以防止內容塌陷：

```vue
<LhNavbar title="固定導覽" fixed />
<!-- 等同於明確宣告：fixed + placeholder -->
<LhNavbar title="固定導覽" fixed :placeholder="true" />
```

## API

### Navbar Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 中間標題 | `string` | — |
| leftText | 左側按鈕文字（可與 leftIcon 同顯） | `string` | — |
| leftIcon | 左側圖示名稱 | `string` | — |
| rightText | 右側按鈕文字（可與 rightIcon 同顯） | `string` | — |
| rightIcon | 右側圖示名稱 | `string` | — |
| bordered | 底部分隔線 | `boolean` | `true` |
| fixed | 固定頂部 | `boolean` | `false` |
| placeholder | fixed 時佔位防塌陷（預設同 fixed） | `boolean` | — |
| label | 無障礙可達名稱（預設「lh-navbar」） | `string` | — |
| sx | sx 快速佈局屬性 | `LhSxProps` | — |

### Navbar Events

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| left-click | 點擊左側按鈕（返回語意） | `(event: MouseEvent)` |
| right-click | 點擊右側按鈕（操作語意） | `(event: MouseEvent)` |

### Navbar Slots

| 插槽名 | 說明 |
| --- | --- |
| title | 中間標題（覆寫 title prop） |
| left | 左側按鈕內容（存在即渲染左側區域，覆寫 leftText/leftIcon） |
| right | 右側按鈕內容（存在即渲染右側區域，覆寫 rightText/rightIcon） |

### 無障礙

- 根節點為語意化 `<nav>`，`aria-label` 預設為固定識別、可由 `label` 覆寫
- 左右按鈕為真實的 `<button>`，左側讀屏文案為 `leftText` 或 locales 的「返回」
- 高度對齊原生 navbar 權杖（44px），`focus-visible` 描邊可達

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
