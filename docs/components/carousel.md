# Carousel 轮播

横向轮播：触摸拖拽（位移 / 速度双阈值）、自动轮播（hover 与拖拽期间暂停）、
循环回绕与边界钳制两种模式、dots 指示器（bottom 文档流 / overlay 叠加）与桌面箭头。
页序数学全部消费 `@lh-ui/share/core/carousel`。

## 基础用法

<DemoBlock title="基础用法（自动轮播 + loop）">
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

## 非循环 + 桌面箭头 + 受控

<DemoBlock title="非循环（到边停止）+ 箭头 + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">页一</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">页二</div>
  </LhCarousel>
</div>
<p class="demo-note">当前页：{{ page }}</p>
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

| 属性名 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model / modelValue | 当前页序号（受控；不传非受控自走） | `number` | — |
| autoplay | 自动轮播间隔 ms（0 / 不传 = 不自动） | `number` | `0` |
| loop | 循环回绕 | `boolean` | `true` |
| indicator | 指示器形态 | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | 指示器位置 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 高度 px | `number` | `200` |
| showArrow | 显示左右箭头（桌面端） | `boolean` | `false` |
| disabled | 禁用 | `boolean` | `false` |
| ariaLabel | 无障碍名称（未传取页码播报） | `string` | — |
| sx | 快速布局属性 | `LhSxProps` | — |

### Events

| 属性名 | 说明 | 类型 |
| --- | --- | --- |
| update:modelValue | 受控页序回写 | `(value: number)` |
| change | 页面切换 | `(value: number)` |

### Slots

| 属性名 | 说明 |
| --- | --- |
| default | 轮播页内容（每直接子节点一页） |
| item | 具名分页插槽 `{ index }`（与 default 二选一） |

### 方法（ref）

| 方法 | 说明 |
| --- | --- |
| prev() / next() | 上一页 / 下一页 |
| goTo(index) | 跳转到指定页 |

### 无障碍

- 根元素 `role="region"` + `aria-roledescription="carousel"`，可达名称取 `ariaLabel`
  或页码播报文案；方向键 ←/→ 翻页；非当前页 `aria-hidden`

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
