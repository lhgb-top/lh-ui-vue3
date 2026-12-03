# PullRefresh 下拉刷新

下拉刷新：手势状态机 pulling → loosing → loading → success，位移阻尼换算
（`dampenPull`）与顶判定（`canPull`）全部消费 `@lh-ui/share/core/pull-refresh`
纯逻辑。web 三端手写 touch 手势；uniapp/wxapp 用 scroll-view refresher
事件映射；alipay 页面级 onPullDownRefresh（登记页面级用法）。

## 基础用法

<DemoBlock title="下拉刷新（松手触发 + 成功提示）">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">条目 {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }} 条 · 已刷新 {{ times }} 次</p>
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
    refreshing.value = false // 拉完置 false，进入成功提示后自动复位
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">条目 {{ item }}</div>
  </LhPullRefresh>
</template>
```

## 自定义头部

`head` 具名插槽替换默认文案提示（作用域参数 `{ state }`）：

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">加载中…</span>
    <span v-else>{{ state === 'loosing' ? '松手刷新' : '下拉刷新' }}</span>
  </template>
  <div>内容</div>
</LhPullRefresh>
```

## 禁用

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 刷新中（受控，v-model；使用方拉完数据置 false） | `boolean` | `false` |
| headHeight | 头部高度 / 触发阈值 px | `number` | `50` |
| pullingText | 下拉提示（未传走语言包 pullRefresh.pulling） | `string` | — |
| loosingText | 释放提示（未传走语言包 pullRefresh.loosing） | `string` | — |
| loadingText | 刷新中提示（未传走语言包 pullRefresh.loading） | `string` | — |
| successText | 成功提示（未传走语言包 pullRefresh.success） | `string` | — |
| disabled | 禁用下拉 | `boolean` | `false` |
| sx | sx 快速布局属性 | `LhSxProps` | — |

## Events

| 事件 | 说明 | 载荷 |
| --- | --- | --- |
| update:modelValue | 刷新态变化（触发 / 结束刷新回写，v-model 路径） | `value: boolean` |
| refresh | 到顶下拉过阈值后释放：使用方拉数据后置 modelValue=false | — |

## Slots

| 名称 | 说明 |
| --- | --- |
| default | 页面内容 |
| head | 自定义头部（作用域参数 `{ state }`） |

## 无障碍

根元素 `aria-busy` 反映刷新中。

## 跨端差异

- web 三端：touch 手势（最近可滚动祖先自动探测，scrollTop 非 0 时让位滚动）；
  桌面端鼠标拖拽不做，命令式触发请直接置 `modelValue=true`
- uniapp / wxapp：scroll-view 的 `refresher-enabled` /
  `refresher-triggered` 事件映射（不手写手势）
- alipay：无 scroll-view refresher，页面级 `onPullDownRefresh`（登记页面级用法）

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
