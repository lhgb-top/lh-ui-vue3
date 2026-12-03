# Chart チャート

`LhChart` はサードパーティ依存ゼロの自研チャートコンポーネントです。折れ線、棒、面、円、ドーナツの 5 種類をサポートし、
内部はフレームワーク非依存の純 SVG レンダリングエンジン（`@lh-ui/share/core/chart`）です。系列色は `--lh-chart-*` CSS 変数を使用し、
ライト / ダークテーマや `ConfigProvider` のコンポーネントレベル上書きと自然に統一されます。サイズは ECharts の必要に応じた導入の約 6% です。

## 基本的な使い方（折れ線チャート）

<DemoBlock title="折れ線チャート type=「line」：カテゴリーラベル + 複数系列">
  <LhChart
    type="line"
    :data="{
      labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
      series: [
        { name: '売上', data: [30, 60, 45, 80, 65, 95] },
        { name: 'コスト', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
      series: [
        { name: '売上', data: [30, 60, 45, 80, 65, 95] },
        { name: 'コスト', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
      series: [
        { name: '売上', data: [30, 60, 45, 80, 65, 95] },
        { name: 'コスト', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

## 棒チャートと積み上げ

<DemoBlock title="棒チャート type=「bar」：stack で積み上げ、round で角丸柱">
  <LhChart
    type="bar"
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '華東', data: [120, 150, 140, 180] },
        { name: '華北', data: [80, 95, 110, 130] },
      ],
    }"
  />
  <LhChart
    type="bar"
    stack
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '華東', data: [120, 150, 140, 180] },
        { name: '華北', data: [80, 95, 110, 130] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '華東', data: [120, 150, 140, 180] },
        { name: '華北', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '華東', data: [120, 150, 140, 180] },
        { name: '華北', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

## 面チャートとスムーズ曲線

<DemoBlock title="面チャート type=「area」+ smooth：単調三次ベジェ、オーバーシュート防止">
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['月曜', '火曜', '水曜', '木曜', '金曜'],
      series: [{ name: 'アクティブユーザー', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['月曜', '火曜', '水曜', '木曜', '金曜'],
      series: [{ name: 'アクティブユーザー', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['月曜', '火曜', '水曜', '木曜', '金曜'],
      series: [{ name: 'アクティブユーザー', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

## 円チャートとドーナツチャート

<DemoBlock title="円 / ドーナツチャート type=「pie」「donut」：先頭系列を使用、扇区の割合は凡例クリックで非表示可能">
  <LhChart
    type="donut"
    :data="{
      labels: ['直接アクセス', '検索エンジン', '外部リンク', 'その他'],
      series: [{ name: 'アクセス元', data: [335, 310, 234, 135] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['直接アクセス', '検索エンジン', '外部リンク', 'その他'],
      series: [{ name: 'アクセス元', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['直接アクセス', '検索エンジン', '外部リンク', 'その他'],
      series: [{ name: 'アクセス元', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

## 空状態と読み込み

<DemoBlock title="loading 読み込みマスク。空データは空状態のプレースホルダーをレンダリング">
  <LhChart
    :loading="true"
    :data="{
      labels: ['1月', '2月'],
      series: [{ name: '売上', data: [30, 60] }],
    }"
  />
  <LhChart :data="{ labels: [], series: [] }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhChart } from '@lh-ui/vue3'

const loading = ref(true)
const data = ref({ labels: [], series: [] })
</script>

<template>
  <LhChart loading :data="data" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { loading: true, data: { labels: [], series: [] } }
  },
}
</script>

<template>
  <LhChart :loading="loading" :data="data" />
</template>
```

## API

### Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| type | チャートのタイプ | `'line' \| 'bar' \| 'area' \| 'pie' \| 'donut'` | `'line'` |
| data | チャートデータ（カテゴリーラベル + 系列。pie / donut は先頭系列を使用） | `LhChartData` | — |
| height | キャンバスの高さ px | `number` | `320` |
| smooth | 折れ線 / 面のスムーズ化（単調ベジェ、オーバーシュート防止） | `boolean` | `false` |
| stack | 積み上げ（bar / area のみ。負の値は 0 として計上） | `boolean` | `false` |
| round | 柱の角丸（bar のみ） | `boolean` | `false` |
| legend | 凡例（クリックで系列の表示 / 非表示を切替） | `boolean` | `true` |
| tooltip | ホバーツールチップ（カテゴリーに吸着） | `boolean` | `true` |
| grid | グリッド線と軸ラベル | `boolean` | `true` |
| animated | 入場アニメーション（初回レンダリング時のみ） | `boolean` | `true` |
| precision | 数値の小数点桁数上限 | `number` | `2` |
| innerRadius | 円チャートの内半径比率（donut のデフォルトは 0.6） | `number` | `0` |
| loading | 読み込みマスク | `boolean` | `false` |
| ariaLabel | アクセシビリティ名（未指定時はデータからフォールバック） | `string` | — |
| themeVars | コンポーネントレベルのテーマ変数（キーに自動で `--lh-` プレフィックスを付加） | `Record<string, string>` | — |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| legend-change | 凡例をクリックして系列の表示 / 非表示を切り替えた時に発火 | `(legend: { name: string; hidden: boolean }[])` |

### data データ構造

```ts
interface LhChartData {
  /** カテゴリーラベル。欠落時はインデックスでフォールバック */
  labels?: string[]
  /** データ系列。pie / donut は先頭系列を使用 */
  series: { name: string; data: number[]; color?: string }[]
}
```

### アクセシビリティ

- ルートノードに `role="img"` + `aria-label`（`ariaLabel` 未指定時はチャートタイプ + 系列名からフォールバック）
- 視覚的に隠れた生データテーブル（`.lh-chart__sr-table`）を内蔵し、スクリーンリーダーがすべての数値をそのまま読取可能
- 凡例項目はネイティブ `button` + `aria-pressed` でキーボード操作可能
- システムで「動きを減らす」が有効な場合、入場アニメーションをスキップ（`prefers-reduced-motion`）

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->
<!-- lh-types:end -->
