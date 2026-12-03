# NoticeBar 公告欄

跑馬燈公告播放：捲動幾何（多行拆分、溢位判定、速率換算時長、無縫循環
複製份數）全部來自 `@lh-ui/share/core/notice-bar` 的純函式，渲染層
web 優先 CSS animation（`@keyframes` 平移 -50% 無縫循環），不支援
CSS animation 的環境自動退回 rAF 驅動。

## 基礎用法

`text` 為播放文案（內容溢出容器才捲動，未溢出時靜態靠左）；
`mode="none"` 強制靜止：

<DemoBlock title="基礎用法">
  <LhNoticeBar text="春節假期（1 月 28 日 - 2 月 4 日）期間，客服將於 9:00-18:00 值守，出貨順延至節後第一個工作日。" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基礎用法 -->
  <LhNoticeBar text="春節假期期間客服 9:00-18:00 值守，出貨順延至節後。" />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 基礎用法 -->
  <LhNoticeBar text="春節假期期間客服 9:00-18:00 值守，出貨順延至節後。" />
</template>
```

## 多行播放與速率

文案以 `\n` 分隔多行時逐行播放：每完成一個循環拋 `replay` 並切到下一行
（空行自動過濾）；`speed` 為捲動速率（px/s，預設 60），`delay` 為首次
播放延遲（ms，預設 1000）：

<DemoBlock title="多行與速率">
  <LhNoticeBar
    text="第一條：會員日全館八折\n第二條：新人首單現折 30 元\n第三條：App 下單額外回饋點數"
    :speed="80"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 多行與速率 -->
  <LhNoticeBar
    text="第一條：會員日全館八折\n第二條：新人首單現折 30 元\n第三條：App 下單額外回饋點數"
    :speed="80"
  />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 多行與速率 -->
  <LhNoticeBar
    text="第一條：會員日全館八折\n第二條：新人首單現折 30 元\n第三條：App 下單額外回饋點數"
    :speed="80"
  />
</template>
```

## 圖示與關閉

`leftIcon` 傳 `lh-icon` 圖示名稱（公告圖示）；`closeable` 渲染右側關閉
按鈕，點擊拋 `close` 並整體卸載（文案變化後重新顯示）：

<DemoBlock title="圖示與關閉">
  <LhNoticeBar text="本站已完成 ICP 備案，詳見頁尾。" left-icon="notification" closeable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 圖示與關閉 -->
  <LhNoticeBar text="本站已完成 ICP 備案，詳見頁尾。" left-icon="notification" closeable />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 圖示與關閉 -->
  <LhNoticeBar text="本站已完成 ICP 備案，詳見頁尾。" left-icon="notification" closeable />
</template>
```

## API

### NoticeBar Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| text | 播放文案（`\n` 分隔多行時逐行播放） | `string` | — |
| mode | 播放模式（`roll` 跑馬燈 / `none` 靜止） | `'roll' \| 'none'` | `'roll'` |
| speed | 捲動速率（px/s） | `number` | `60` |
| delay | 首次播放延遲（ms） | `number` | `1000` |
| closeable | 右側關閉按鈕 | `boolean` | `false` |
| leftIcon | 左側公告圖示名稱 | `string` | — |
| label | 無障礙可達名稱（預設「lh-notice-bar」） | `string` | — |
| sx | sx 快速佈局屬性 | `LhSxProps` | — |

### NoticeBar Events

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| close | 點擊關閉按鈕（元件自行隱藏） | — |
| replay | 每完成一個捲動循環；多行文案同時切到下一行 | — |

### 無障礙

- 根節點 `aria-label` 預設為固定識別、可由 `label` 覆寫；播放文案本身即讀屏內容
- 關閉按鈕為真實的 `<button>`，`aria-label` 走 locales 的「關閉」
- 未溢出（內容寬度 ≤ 容器）時不捲動，避免無意義動畫

<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>
