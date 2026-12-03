# ActionSheet アクションシート

モバイル向けボトムアクションメニュー：リスト型 `items`（隣接する同じ
`group` でグループ化、無効化項目はグレーアウト、`color: 'danger'` は
破壊的操作）、ヘッダータイトル、キャンセルボタン。表示は制御された
`modelValue`（dialog と同じ契約）。マスクとオーバーレイスタックは
本リポジトリの overlay 体系を再利用します（複数レイヤー重ね時の Esc
は最上位のみ、スクロールロック、フォーカストラップ）。

グループ化 / 無効化 / マスク閉じ判定とクラス名はすべて
`@lh-ui/share/core/action-sheet` の純粋関数から取得します。
`cancelText` 未指定時、キャンセルボタンのラベルは locales から取得します。

## 基本的な使い方

`items` にアクション項目を指定します（`name` 必須、`subname` は
補助説明）。有効な項目のクリックで `select`（項目の参照 + グローバル
インデックス）を emit して閉じます：

<DemoBlock title="基本的な使い方">
  <LhButton @click="visible1 = true">アクションシートを開く</LhButton>
  <LhActionSheet v-model="visible1" title="操作を選択" :items="baseItems" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible = ref(false)
const items = [
  { name: '撮影する', subname: 'カメラから' },
  { name: 'アルバムから選択' },
]
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhButton @click="visible = true">アクションシートを開く</LhButton>
  <LhActionSheet v-model="visible" title="操作を選択" :items="items" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: '撮影する', subname: 'カメラから' },
        { name: 'アルバムから選択' },
      ],
    }
  },
}
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhButton @click="visible = true">アクションシートを開く</LhButton>
  <LhActionSheet v-model="visible" title="操作を選択" :items="items" />
</template>
```

## グループ化 / 無効化 / 危険色

隣接する同じ `group` の項目が一組になり（組間にグレーの区切り帯）；
`disabled` はグレーアウトしクリックに反応しません；
`color: 'danger'` は危険色トークン、その他の色はインラインスタイルに
なります：

<DemoBlock title="グループ化と危険操作">
  <LhButton @click="visible2 = true">写真を削除</LhButton>
  <LhActionSheet
    v-model="visible2"
    :items="groupItems"
    cancel-text="キャンセル"
    @select="onSelect"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'
import type { LhActionSheetItem } from '@lh-ui/vue3'

const visible = ref(false)
const items: LhActionSheetItem[] = [
  { name: '壁紙に設定' },
  { name: 'マーカーを編集', group: 'edit' },
  { name: '回転と切り抜き', group: 'edit' },
  { name: '削除', color: 'danger' },
]

function onSelect(item: LhActionSheetItem, index: number) {
  console.log(item.name, index)
}
</script>

<template>
  <!-- グループ化と危険操作 -->
  <LhButton @click="visible = true">写真を削除</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="キャンセル" @select="onSelect" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: '壁紙に設定' },
        { name: 'マーカーを編集', group: 'edit' },
        { name: '回転と切り抜き', group: 'edit' },
        { name: '削除', color: 'danger' },
      ],
    }
  },
  methods: {
    onSelect(item, index) {
      console.log(item.name, index)
    },
  },
}
</script>

<template>
  <!-- グループ化と危険操作 -->
  <LhButton @click="visible = true">写真を削除</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="キャンセル" @select="onSelect" />
</template>
```

## 閉じる挙動

マスククリック（`closeOnClickMask`、デフォルト `true`）と Esc キー
（最上位レイヤーの時）が閉じ、`update:modelValue` を emit します。
キャンセルボタンは `cancel` を emit します
（`cancelText` に空文字で非表示）：

```vue
<!-- マスククリックで閉じない（項目 / キャンセル / Esc のみ有効） -->
<LhActionSheet v-model="visible" :items="items" :close-on-click-mask="false" />

<!-- キャンセルボタンを非表示 -->
<LhActionSheet v-model="visible" :items="items" cancel-text="" />
```

## API

### ActionSheet Props

| 属性 | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| modelValue | 表示（制御） | `boolean` | `false` |
| items | アクション項目リスト | `LhActionSheetItem[]` | `() => []` |
| title | ヘッダータイトル | `string` | — |
| cancelText | キャンセルボタンのラベル（空文字で非表示、未指定時は locales の「キャンセル」） | `string` | — |
| closeOnClickMask | マスククリックで閉じる | `boolean` | `true` |
| safeAreaInsetBottom | 底部セーフエリア | `boolean` | `true` |
| sx | sx クイックレイアウト属性（パネル本体に適用） | `LhSxProps` | — |

### ActionSheet Items

| 属性 | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| name | アクション名 | `string` | — |
| subname | 補助説明（灰色の二行目） | `string` | — |
| disabled | 項目を無効化（グレー、クリック不可） | `boolean` | `false` |
| color | 文字色（`'danger'` は危険色トークン、その他の値はインライン） | `string` | — |
| group | グループキー（同じキー同士が隣接で一組、未指定はデフォルト組） | `string` | — |

### ActionSheet Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| update:modelValue | 表示状態の変化 | `(value: boolean)` |
| select | 有効な項目のクリック時に発生（その後シートは閉じる） | `(item: LhActionSheetItem, index: number)` |
| cancel | キャンセルボタンクリック時に発生（その後シートは閉じる） | — |

### アクセシビリティ

- パネルのルートは `role="dialog"` + `aria-modal="true"`、`aria-label` は `title` または固定ラベル
- 開くとフォーカスがパネル内にトラップされ、閉じると元のフォーカスに戻ります（dialog / drawer と同一実装）
- 各項目は実際の `<button>`、無効化項目は `disabled` 属性を持ちます

<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible1 = ref(false)
const baseItems = [
  { name: '撮影する', subname: 'カメラから' },
  { name: 'アルバムから選択' },
]
const visible2 = ref(false)
const groupItems = [
  { name: '壁紙に設定' },
  { name: 'マーカーを編集', group: 'edit' },
  { name: '回転と切り抜き', group: 'edit' },
  { name: '削除', color: 'danger' },
]

function onSelect(item: { name: string }, index: number) {
  console.log(item.name, index)
}
</script>
