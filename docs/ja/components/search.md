# Search 検索

検索ボックス：input の検証セマンティクスを持つシェル（形状 + 検索キー + キャンセル）。デバウンス発火（ウィンドウ内の複数回入力を
1 回の `update:modelValue` に統合）、検索キーの判定（Enter / 小程序の confirm-type）、
クラス名とクリア表示の制御はすべて `@lh-ui/share/core/search` の純粋なロジックを利用します。クリアボタンは input
の `__clear` 視覚仕様を再利用します。

## 基本的な使い方

<DemoBlock title="基本的な使い方（デバウンス書き戻し + Enter 送信）">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value" placeholder="キーワードを入力" :aria-label="'商品を検索'" @search="onSearch" @clear="onClear">
    </LhSearch>
  </div>
  <p class="demo-note">現在の値：{{ value }}、{{ times }} 回送信済み（{{ last || 'まだ送信されていません' }}）</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const times = ref(0)
const last = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `「${v}」を送信`
}
function onClear() {
  last.value = 'クリア済み'
}
</script>

<template>
  <LhSearch v-model="value" placeholder="キーワードを入力" @search="onSearch" @clear="onClear" />
</template>
```

## 形状とキャンセルボタン

`shape="square"` でスクエア形状になり。`cancelText` に空でない文字列を渡した時のみキャンセルボタンをレンダリングします（クリックで
`cancel` イベントを発火。実装側はフォーカスを外してキーボードを収納する組み合わせがよく使われます）。

<DemoBlock title="スクエア + キャンセルボタン">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value2" shape="square" cancel-text="キャンセル" @cancel="onCancel">
    </LhSearch>
  </div>
  <p class="demo-note">{{ cancelTip }}</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value2 = ref('口紅')
const cancelTip = ref('')
function onCancel() {
  cancelTip.value = 'キャンセルをクリック'
}
</script>
```

## 無効化と読み取り専用

無効化するとフォーカスと操作ができません。読み取り専用はフォーカス可能ですが入力できません（クリアボタンはどちらの状態でも表示されません）。

```vue
<LhSearch model-value="固定ワード" disabled />
<LhSearch model-value="読み取り専用ワード" readonly />
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| modelValue | 検索ワード（制御付き、v-model） | `string` | `''` |
| placeholder | プレースホルダーテキスト | `string` | `''` |
| shape | 形状 | `"round" \| "square"` | `'round'` |
| clearable | 値がある時にクリアボタンを表示 | `boolean` | `true` |
| disabled | 無効 | `boolean` | `false` |
| readonly | 読み取り専用（フォーカス可能だが入力不可） | `boolean` | `false` |
| maxLength | 最大入力長 | `number` | — |
| cancelText | キャンセルボタンのテキスト（未指定 / 空文字 = レンダリングしない） | `string` | — |
| ariaLabel | アクセシビリティ名（未指定時は placeholder / 値でフォールバック） | `string` | — |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

## Events

| イベント | 説明 | ペイロード |
| --- | --- | --- |
| update:modelValue | 検索ワードの変化（デバウンス統合後のコールバック。v-model の書き戻しパス） | `value: string` |
| search | 検索の送信（Enter キー / 小程序の検索キー） | `value: string` |
| cancel | キャンセルボタンのクリック | — |
| clear | クリアボタンのクリック（クリア後に空文字を書き戻し） | — |
| focus | フォーカス | — |
| blur | フォーカス喪失（喪失前にデバウンス待機中の値をフラッシュ） | — |

## Slots

| スロット名 | 説明 |
| --- | --- |
| prefix | プレフィックス領域（デフォルトは検索アイコン ⌕） |

## アクセシビリティ

ルートノードの `aria-label` は未指定時、`ariaLabel > placeholder > 値` の順でフォールバックします。クリアボタンには
独立した `aria-label="クリア"` が付与され、入力要素自体は名前を重複して宣言しません。

## 端末間の差異

- web の 3 端：Enter で送信 + デバウンス書き戻し。uniapp / wxapp / alipay はネイティブ input の
  `confirm-type="search"` + `bindconfirm` を `search` イベントにマッピング
- 読み取り専用 / 無効状態では 3 つの小程序端でもクリアボタンを表示しない（純粋関数での導出を一致）

<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const value2 = ref('口紅')
const times = ref(0)
const last = ref('')
const cancelTip = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `「${v}」を送信`
}
function onClear() {
  last.value = 'クリア済み'
}
function onCancel() {
  cancelTip.value = 'キャンセルをクリック'
}
</script>

