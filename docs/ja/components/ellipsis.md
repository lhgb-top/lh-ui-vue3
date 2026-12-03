# Ellipsis テキスト省略

テキストの省略：複数行では CSS `line-clamp` を優先（行数は `--lh-ellipsis-rows` CSS
変数で駆動）、`middle` の中間省略は JS による切り詰め（`truncateMiddle`、全端で一致）。
「展開 / 収縮、中間省略、カスタム action」のシナリオに対応します（単なる省略は引き続き Text
コンポーネントの ellipsis を使用）。切り詰めと状態の換算はすべて `@lh-ui/share/core/ellipsis`
の純粋なロジックを利用しています。

## 基本的な使い方

<DemoBlock title="単行 / 複数行の省略（CSS line-clamp）">
<div class="demo-row">
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui はクロスプラットフォームのコンポーネントライブラリファミリーで、二つの血脈アーキテクチャ、八リポジトリを同時展開'
</script>

<template>
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</template>
```

## 中間省略（middle）

`position="middle"` は単行のみ有効で、JS による切り詰めで先頭と末尾を保持します：

<DemoBlock title="中間省略">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## 展開 / 収縮

`expandable` は action をレンダリングします。`expanded` を渡すと制御付き（v-model）となり、クリックで
`change` / `clickAction` / `update:expanded` が発火します：

<DemoBlock title="展開・収縮（非制御 + action テキストは言語パックを使用）">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## API

### Ellipsis Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| content | テキスト内容 | `string` | — |
| rows | 収縮状態の表示行数（≥1、不正な値は 1 として扱う） | `number` | `1` |
| expandable | 展開可能かどうか（action をレンダリング） | `boolean` | `false` |
| expanded | 展開状態（制御付き。渡さない場合は非制御で自己管理） | `boolean` | — |
| actionText | action のテキスト（未指定時は言語パックの ellipsis.expand/collapse を使用） | `string` | — |
| position | 省略位置（`end` / `middle`。middle は単行のみ） | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | アクセシビリティ名（未指定時は内容の先頭 40 文字の要約を使用） | `string` | — |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### Ellipsis Events

| イベント | 説明 | コールバック |
| --- | --- | --- |
| update:expanded | 展開状態の変化（制御付きの書き戻し） | `expanded: boolean` |
| change | 展開状態の変化（action のクリック） | `expanded: boolean` |
| clickAction | action がクリックされた（change と同時に発火） | — |

### アクセシビリティ

action は独立したフォーカス可能要素（`role="button"` + `tabindex="0"`、
Enter / Space でトリガー）で、`aria-expanded` が展開状態と同期します。ルートノードの
`aria-label` は `ellipsisLabel` または内容の要約を使用します。

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui はクロスプラットフォームのコンポーネントライブラリファミリーで、二つの血脈アーキテクチャ、八リポジトリを同時展開、ドキュメントサイト十サイトが揃い、内外あわせて十リポジトリ。'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
