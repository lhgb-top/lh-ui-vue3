# CircleProgress 円形プログレス

リング型プログレス：`viewBox` が `size` に合わせて等比縮小します（progress コンポーネントの circle 形態のような固定
100×100 キャンバスではありません）。半径、周長、`stroke-dasharray` はすべて `@lh-ui/share/core/circle-progress`
の純粋なロジックで換算され（`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`）、
視覚的な分岐はありません。グラデーション（`color` 配列）、カスタム開始角（`startAngle`）、
反時計回り（`clockwise`）、ストロークの端点形状（`linecap`）、テキストのフォーマット（`format`）をサポートします。

## 基本的な使い方

<DemoBlock title="制御されたパーセンテージ">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// 完全に制御されたコンポーネント：自身はイベントを発火せず、パーセンテージは外部状態で駆動
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## グラデーション

`color` に配列（2 項目以上）を渡すと、コンポーネントは `defs` 内に単一の `linearGradient`
をレンダリングします（id はインスタンスの uid に基づくため、複数インスタンスでも名前衝突しません）。配列の両端がグラデーションの端点になります：

<DemoBlock title="グラデーションプログレスリング">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## 反時計回りと開始角

`clockwise=false` の場合、svg に `scaleX(-1)` のミラーリングを適用します。`startAngle` は 12 時方向を 0
度とし、時計回りを正とします（0 = 上、90 = 3 時、180 = 下、270 = 9 時）：

<DemoBlock title="方向と起点">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## カスタムテキストとトラック色

`format` がデフォルトテキストをフォーマットし、デフォルトスロットがテキスト全体を上書きします。`trackColor` はトラックのストローク色をそのまま渡し
（未指定時は `--lh-bg-color-disabled` トークンを使用）：

<DemoBlock title="テキストとトラック">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `完了 ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">進捗 {{ percentage }} 点</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| modelValue | 進捗のパーセンテージ 0-100（制御付き、デフォルト 0、範囲外は自動的にクランプ） | `number` | `0` |
| size | リングのサイズ px（直径） | `number` | `120` |
| strokeWidth | ストロークの太さ px | `number` | `6` |
| color | 進捗色：単色文字列またはグラデーション配列（配列が 2 項目以上の場合、両端がグラデーション端点） | `string \| string[]` | — |
| trackColor | トラック色（未指定時は lh-circle-progress-track トークンを使用） | `string` | — |
| clockwise | 時計回り（デフォルト true） | `boolean` | `true` |
| startAngle | 開始角度（度、0 = 12 時方向、時計回りを正とする） | `number` | `0` |
| showText | デフォルトのパーセンテージテキストを表示 | `boolean` | `true` |
| format | テキストのフォーマット（デフォルトは整数のパーセント） | `LhCircleProgressFormatter` | — |
| linecap | ストロークの端点形状（デフォルトは round） | `LhCircleProgressLinecap` | `'round'` |
| label | アクセシビリティ名 | `string` | — |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### CircleProgress Slots

| スロット名 | 説明 | スコープパラメータ |
| --- | --- | --- |
| default | デフォルトのパーセンテージテキストを上書き | `{ percentage: number }` |

### アクセシビリティ

ルートノードは `role="progressbar"` で、`aria-valuemin=0` / `aria-valuemax=100` /
`aria-valuenow=クランプ後のパーセンテージ` を持ちます。`label` がアクセシブル名になります（可視テキストがない場合は必須推奨）。
テキストコンテナは `pointer-events: none` で、操作の妨げになりません。

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
