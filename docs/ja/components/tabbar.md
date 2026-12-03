# Tabbar タブバー

アプリレベルのボトムナビゲーション：アクティブ項目のインデックス
（制御 `modelValue`、未指定時は内部状態にフォールバック）、アイコン /
アクティブアイコン、バッジ（数字オーバーフロー `99+` / ドット）。
ルート統合は意図的に行わず（select + `update:modelValue` を emit する
だけ、ナビゲーションは利用側で接続します）。

アクティブ状態の換算（範囲外クリップ）、バッジのフォーマット、
クラス名とアクセシビリティラベルはすべて `@lh-ui/share/core/tabbar`
の純粋関数から取得します。

## 基本的な使い方

`items` にタブ項目を指定します（`text` 必須、`icon` / `activeIcon` は
任意）。デモではインライン表示のため `:fixed="false"` を使用していますが、
実際のアプリでは `fixed` がビューポート下部に固定します：

<DemoBlock title="基本的な使い方">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'ホーム', icon: 'home' },
  { text: '発見', icon: 'search' },
  { text: 'マイ', icon: 'user' },
]
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'ホーム', icon: 'home' },
        { text: '発見', icon: 'search' },
        { text: 'マイ', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

切替時に `update:modelValue`（新しいインデックス）と `select`
（アクティブ項目のインデックス、五端契約と一致）を emit します。`v-model` をバインドすれば
制御となり、未バインド時は内部状態を使用します：

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## バッジと無効化

`badge` は数字（`>99` で `99+`）または `true`（ドット）；
`dot` はドットヒントで `badge` と同時指定時は `badge` が優先されます；
`disabled` は項目をグレーアウトしクリックを無効化します：

<DemoBlock title="バッジと無効化">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'メッセージ', icon: 'message', badge: 5 },
  { text: 'タスク', icon: 'task', badge: 120 },
  { text: 'アクティビティ', icon: 'star', dot: true },
  { text: 'マイ', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- バッジと無効化 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'メッセージ', icon: 'message', badge: 5 },
        { text: 'タスク', icon: 'task', badge: 120 },
        { text: 'アクティビティ', icon: 'star', dot: true },
        { text: 'マイ', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- バッジと無効化 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## 下部固定とセーフエリア

`fixed`（デフォルト `true`）でビューポート下部に固定します
（z-index 1050、navbar より上、オーバーレイスタックより下）。
`placeholder`（デフォルト `true`）は同率のプレースホルダーを描画して
コンテンツの塌落を防ぎます；`safeAreaInsetBottom`（デフォルト `true`）
はノッチ画面で底部にセーフエリアを確保します：

```vue
<LhTabbar :items="items" v-model="active" />
<!-- デフォルトと等価：fixed + placeholder + safe-area-inset-bottom すべて有効 -->
```

## API

### Tabbar Props

| 属性 | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| modelValue | アクティブ項目のインデックス（制御、未指定時は内部状態） | `number` | — |
| items | タブ項目リスト | `LhTabbarItem[]` | `() => []` |
| fixed | 下部固定 | `boolean` | `true` |
| placeholder | fixed 時の塌落防止 | `boolean` | `true` |
| safeAreaInsetBottom | 底部セーフエリア | `boolean` | `true` |
| label | アクセシブル名（デフォルト「lh-tabbar」） | `string` | — |
| sx | sx クイックレイアウト属性 | `LhSxProps` | — |

### Tabbar Items

| 属性 | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| text | タブラベル | `string` | — |
| icon | アイコン名 | `string` | — |
| activeIcon | アクティブ状態のアイコン名（未指定時は icon にフォールバック） | `string` | — |
| dot | ドットヒント（badge と排他：badge が優先） | `boolean` | `false` |
| badge | 数字バッジ（>99 で 99+、true はドット） | `number \| true` | — |
| disabled | 項目を無効化 | `boolean` | `false` |

### Tabbar Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| update:modelValue | アクティブインデックスの変化 | `(index: number)` |
| select | 無効化されていない項目のクリック時に発生 | `(index: number)` |

### アクセシビリティ

- 各項目は実際の `<button>`。`aria-label` はデフォルトで「{text}、第 {n} 項」、アクティブ項目には「現在」を付加
- アクティブ項目は `aria-current="true"` を持ち、無効化項目は `disabled` 属性でクリックを遮断
- 範囲外の `modelValue` は有効な範囲にクリップされます（core の clampTabbarIndex）

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: 'ホーム', icon: 'home' },
  { text: '発見', icon: 'search' },
  { text: 'マイ', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: 'メッセージ', icon: 'message', badge: 5 },
  { text: 'タスク', icon: 'task', badge: 120 },
  { text: 'アクティビティ', icon: 'star', dot: true },
  { text: 'マイ', icon: 'user', disabled: true },
]
</script>
