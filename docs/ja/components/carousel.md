# Carousel カルーセル

横方向カルーセル：タッチドラッグ（変位 / 速度のしきい値二重判定）、自動再生（ホバーとドラッグ中は一時停止）、
ループ折り返しと境界クランプの 2 モード、dots インジケーター（bottom 文書流 / overlay 重ね表示）とデスクトップ向け矢印をサポートします。
ページ序数の計算はすべて `@lh-ui/share/core/carousel` を利用しています。

## 基本的な使い方

<DemoBlock title="基本的な使い方（自動再生 + loop）">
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

## ループなし + デスクトップ矢印 + 制御

<DemoBlock title="ループなし（端で停止）+ 矢印 + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">ページ 1</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">ページ 2</div>
  </LhCarousel>
</div>
<p class="demo-note">現在のページ：{{ page }}</p>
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
    <div>ページ 1</div>
    <div>ページ 2</div>
  </LhCarousel>
</div>
<p>現在のページ：{{ page }}</p>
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
    <div>ページ 1</div>
    <div>ページ 2</div>
  </LhCarousel>
</div>
<p>現在のページ：{{ page }}</p>
</template>
```

## Carousel API

### Props

| プロパティ名 | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| v-model / modelValue | 現在のページ番号（制御付き。渡さない場合は非制御で自動動作） | `number` | — |
| autoplay | 自動再生の間隔 ms（0 / 未指定 = 自動再生しない） | `number` | `0` |
| loop | ループ折り返し | `boolean` | `true` |
| indicator | インジケーターの形態 | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | インジケーターの位置 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 高さ px | `number` | `200` |
| showArrow | 左右の矢印を表示（デスクトップ端） | `boolean` | `false` |
| disabled | 無効 | `boolean` | `false` |
| ariaLabel | アクセシビリティ名（未指定時はページ番号の読み上げを使用） | `string` | — |
| sx | クイックレイアウトプロパティ | `LhSxProps` | — |

### Events

| イベント名 | 説明 | 型 |
| --- | --- | --- |
| update:modelValue | 制御ページ番号の書き戻し | `(value: number)` |
| change | ページの切り替え | `(value: number)` |

### Slots

| スロット名 | 説明 |
| --- | --- |
| default | カルーセルページの内容（直接の子ノードごとに 1 ページ） |
| item | 名前付きページスロット `{ index }`（default と二択） |

### メソッド（ref）

| メソッド | 説明 |
| --- | --- |
| prev() / next() | 前のページ / 次のページ |
| goTo(index) | 指定ページへジャンプ |

### アクセシビリティ

- ルート要素に `role="region"` + `aria-roledescription="carousel"`。アクセシブル名は `ariaLabel`
  またはページ番号の読み上げテキスト。方向キー ←/→ でページめくり。非現在ページは `aria-hidden`

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
