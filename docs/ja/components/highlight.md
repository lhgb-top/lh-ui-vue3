# Highlight ハイライト

キーワードハイライト：内容をキーワードで通常テキストと一致セグメントに切り分け（`splitByKeywords`）、一致セグメントは
`<mark class="lh-highlight__mark">` としてレンダリングします。大文字・小文字の正規化マッチ（デフォルト）、重複キーワードの
最長一致、正規表現メタ文字のエスケープ（キーワードは字面通りに扱う）はすべて `@lh-ui/share/core/highlight`
の純粋なロジックで完結し、視覚的な分岐はありません。セグション全体に一致がない場合、ルートノードに `lh-highlight--plain` 修飾子が付きます。

## 基本的な使い方

<DemoBlock title="単一キーワード / 複数キーワードのハイライト">
<div class="demo-row">
  <LhHighlight :content="content" keywords="クロスプラットフォーム" />
  <LhHighlight :content="content" :keywords="['二つの血脈', '八リポジトリ同時展開']" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui はクロスプラットフォームのコンポーネントライブラリファミリーで、二つの血脈アーキテクチャ、八リポジトリ同時展開'
</script>

<template>
  <LhHighlight :content="content" keywords="クロスプラットフォーム" />
  <LhHighlight :content="content" :keywords="['二つの血脈', '八リポジトリ同時展開']" />
</template>
```

## 大文字・小文字の区別

デフォルトでは大文字・小文字を正規化してマッチします（一致したテキストは字面通りに出力）。`caseSensitive` を有効にすると完全一致のみマッチします：

<DemoBlock title="大文字・小文字の区別">
<div class="demo-row">
  <LhHighlight content="LH-UI クロスプラットフォームコンポーネントライブラリ lh-ui" keywords="lh-ui" />
  <LhHighlight content="LH-UI クロスプラットフォームコンポーネントライブラリ lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## 内容の切り詰め

`maxLength > 0` の場合、先に内容を切り詰め（`…` を付加）てから切り分けるため、省略記号の位置が安定し、キーワードの
分布によって移動しません：

<DemoBlock title="maxLength 切り詰め">
<div class="demo-row">
  <LhHighlight :content="content" keywords="クロスプラットフォーム" :max-length="10" />
</div>
</DemoBlock>

## カスタム一致セグメントのスタイル

`highlightClass` / `highlightStyle` が各 `mark` にそのまま渡されます：

<DemoBlock title="クラス名とインラインスタイル">
<div class="demo-row">
  <LhHighlight
    :content="content"
    keywords="クロスプラットフォーム"
    highlight-class="custom-mark"
    highlight-style="text-decoration: underline;"
  />
</div>
</DemoBlock>

## スコープスロット

`highlight` スロットは `{ keyword, index, segment }` を受け取り、一致セグメントのカスタムレンダリングが可能です
（デフォルトの mark テキストを置き換えます）：

<DemoBlock title="highlight スコープスロット">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['二つの血脈', '八リポジトリ同時展開']">
    <template #highlight="{ keyword, index }">
      <b class="custom-hit">[{{ index }}]{{ keyword }}</b>
    </template>
  </LhHighlight>
</div>
</DemoBlock>

```vue
<LhHighlight :content="content" keywords="クロスプラットフォーム">
  <template #highlight="{ keyword, index, segment }">
    <b>{{ index }}: {{ keyword }}（{{ segment.text }}）</b>
  </template>
</LhHighlight>
```

## API

### Highlight Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| content | テキスト内容（必須） | `string` | — |
| keywords | ハイライトキーワード（単一または複数。同一位置の重複は最長一致を優先） | `string \| string[]` | — |
| caseSensitive | 大文字・小文字を区別（デフォルトは大文字・小文字を正規化してマッチ） | `boolean` | `false` |
| highlightClass | mark に追加するクラス名 | `string` | — |
| highlightStyle | mark のインラインスタイル文字列 | `string` | — |
| maxLength | 内容の最大長（>0 の場合切り詰めて `…` を付加してから切り分け） | `number` | — |
| highlightLabel | アクセシビリティ名（未指定時は内容の先頭 40 文字の要約を使用） | `string` | — |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### Highlight Slots

| スロット名 | 説明 | スコープパラメータ |
| --- | --- | --- |
| highlight | 一致セグメントのカスタムレンダリング（デフォルトの mark テキストを置き換え） | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### アクセシビリティ

ルートノードの `aria-label` は `highlightLabel` または内容の先頭 40 文字の要約を使用します。一致セグメントはセマンティックな
`<mark>` 要素です。

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui はクロスプラットフォームのコンポーネントライブラリファミリーで、二つの血脈アーキテクチャ、八リポジトリ同時展開、ドキュメントサイト十サイトが揃い'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 480px;
}

.demo-row :deep(.custom-mark) {
  text-decoration: underline;
}

.demo-row :deep(.custom-hit) {
  color: var(--lh-danger-color, #D9393B);
}
</style>
