# PullRefresh 下拉重新整理

下拉重新整理：手勢狀態機 pulling → loosing → loading → success，位移阻尼換算
（`dampenPull`）與頂判定（`canPull`）全部消費 `@lh-ui/share/core/pull-refresh`
純邏輯。web 三端手寫 touch 手勢；uniapp/wxapp 用 scroll-view refresher
事件映射；alipay 頁面級 onPullDownRefresh（登記頁面級用法）。

## 基礎用法

<DemoBlock title="下拉重新整理（鬆手觸發 + 成功提示）">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">條目 {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }} 條 · 已重新整理 {{ times }} 次</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false // 拉完置 false，進入成功提示後自動復位
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">条目 {{ item }}</div>
  </LhPullRefresh>
</template>
```

## 自訂頭部

`head` 具名插槽替換預設文案提示（作用域參數 `{ state }`）：

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">加载中…</span>
    <span v-else>{{ state === 'loosing' ? '松手刷新' : '下拉刷新' }}</span>
  </template>
  <div>内容</div>
</LhPullRefresh>
```

## 停用

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| modelValue | 重新整理中（受控，v-model；使用方拉完資料置 false） | `boolean` | `false` |
| headHeight | 頭部高度 / 觸發閾值 px | `number` | `50` |
| pullingText | 下拉提示（未傳走語言包 pullRefresh.pulling） | `string` | — |
| loosingText | 釋放提示（未傳走語言包 pullRefresh.loosing） | `string` | — |
| loadingText | 重新整理中提示（未傳走語言包 pullRefresh.loading） | `string` | — |
| successText | 成功提示（未傳走語言包 pullRefresh.success） | `string` | — |
| disabled | 停用下拉 | `boolean` | `false` |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

## Events

| 事件 | 說明 | 載荷 |
| --- | --- | --- |
| update:modelValue | 重新整理態變化（觸發 / 結束重新整理回寫，v-model 路徑） | `value: boolean` |
| refresh | 到頂下拉過閾值後釋放：使用方拉資料後置 modelValue=false | — |

## Slots

| 名稱 | 說明 |
| --- | --- |
| default | 頁面內容 |
| head | 自訂頭部（作用域參數 `{ state }`） |

## 無障礙

根元素 `aria-busy` 反映重新整理中。

## 跨端差異

- web 三端：touch 手勢（最近可捲動祖先自動探測，scrollTop 非 0 時讓位捲動）；
  桌面端滑鼠拖曳不做，命令式觸發請直接置 `modelValue=true`
- uniapp / wxapp：scroll-view 的 `refresher-enabled` /
  `refresher-triggered` 事件映射（不手寫手勢）
- alipay：無 scroll-view refresher，頁面級 `onPullDownRefresh`（登記頁面級用法）

<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref<number[]>([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false
  }, 800)
}
</script>

<style scoped>
.pull-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.pull-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
