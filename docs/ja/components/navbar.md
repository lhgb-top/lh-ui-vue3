# Navbar ナビゲーションバー

アプリレベルのトップナビゲーションバー：中央タイトルと左右の操作領域
（テキスト / アイコンの併用可）。`fixed` で上部固定、プレースホルダーで
塌落を防止。両側の表示判定、クラス名、アクセシビリティラベルはすべて
`@lh-ui/share/core/navbar` の純粋関数から取得します。左ボタンの読み上げ
ラベルは locales の「戻る」を使用します。

`Menu` との境界：`Menu` はページ内ナビゲーションメニュー（多段 / 縦置き）；
`Navbar` はモバイルアプリ式トップバー（戻る + タイトル + 操作）です。

## 基本的な使い方

`title` が中央タイトル（両側が `flex: 1` で中央寄せ、長いテキストは省略）。
`leftText` / `rightText` が左右のボタンを制御し、クリックでそれぞれ
`left-click` / `right-click` を emit します：

<DemoBlock title="基本的な使い方">
  <LhNavbar title="注文詳細" left-text="戻る" right-text="その他" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhNavbar title="注文詳細" left-text="戻る" right-text="その他" />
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
  <!-- 基本的な使い方 -->
  <LhNavbar title="注文詳細" left-text="戻る" right-text="その他" />
</template>
```

## アイコンボタン

`leftIcon` / `rightIcon` に `lh-icon` 名を指定します（テキストと併用可、
ボタン内の間隔はスタイルシートの `--lh-spacing-xs`）。テキスト未指定時、
左ボタンの読み上げラベルは locales の「戻る」にフォールバックします：

<DemoBlock title="アイコンボタン">
  <LhNavbar title="メッセージ" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- アイコンボタン -->
  <LhNavbar title="メッセージ" left-icon="arrow-left" right-icon="more" />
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
  <!-- アイコンボタン -->
  <LhNavbar title="メッセージ" left-icon="arrow-left" right-icon="more" />
</template>
```

## 境界線なしとスロット

`bordered` はデフォルト `true`（デザイントークンの下部区切り線）。
`false` で非表示にできます。`title` / `left` / `right` スロットが
props を上書きします：

<DemoBlock title="境界線なしとスロット">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">カスタム左</span>
    </template>
    <template #title>カスタムタイトル</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 境界線なしとスロット -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>カスタム左</span>
    </template>
    <template #title>カスタムタイトル</template>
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
  <!-- 境界線なしとスロット -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>カスタム左</span>
    </template>
    <template #title>カスタムタイトル</template>
  </LhNavbar>
</template>
```

## 上部固定

`fixed` でビューポート上部に固定します（z-index 1000、オーバーレイ
スタックより下）。`placeholder` はデフォルトで `fixed` に追従し、
同率のプレースホルダーを描画してコンテンツの塌落を防ぎます：

```vue
<LhNavbar title="固定ナビ" fixed />
<!-- 明示指定と等価：fixed + placeholder -->
<LhNavbar title="固定ナビ" fixed :placeholder="true" />
```

## API

### Navbar Props

| 属性 | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | 中央タイトル | `string` | — |
| leftText | 左ボタンテキスト（leftIcon と併用可） | `string` | — |
| leftIcon | 左アイコン名 | `string` | — |
| rightText | 右ボタンテキスト（rightIcon と併用可） | `string` | — |
| rightIcon | 右アイコン名 | `string` | — |
| bordered | 下部区切り線 | `boolean` | `true` |
| fixed | 上部固定 | `boolean` | `false` |
| placeholder | fixed 時の塌落防止（デフォルトは fixed に準ずる） | `boolean` | — |
| label | アクセシブル名（デフォルト「lh-navbar」） | `string` | — |
| sx | sx クイックレイアウト属性 | `LhSxProps` | — |

### Navbar Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| left-click | 左ボタンクリック（戻る semantics） | `(event: MouseEvent)` |
| right-click | 右ボタンクリック（操作 semantics） | `(event: MouseEvent)` |

### Navbar Slots

| スロット名 | 説明 |
| --- | --- |
| title | 中央タイトル（title prop を上書き） |
| left | 左ボタン内容（存在すれば左領域を描画、leftText/leftIcon を上書き） |
| right | 右ボタン内容（存在すれば右領域を描画、rightText/rightIcon を上書き） |

### アクセシビリティ

- ルートはセマンティックな `<nav>`。`aria-label` は固定ラベルがデフォルト、`label` で上書き可
- 左右のボタンは実際の `<button>` 要素です。左の読み上げラベルは `leftText` または locales の「戻る」です
- 高さはネイティブ navbar トークン（44px）に準拠、`focus-visible` でアウトライン表示

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
