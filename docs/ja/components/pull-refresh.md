# PullRefresh プルリフレッシュ

プルリフレッシュ：ジェスチャーのステートマシンは pulling → loosing → loading → success となり、変位のダンピング換算
（`dampenPull`）とプル可否の判定（`canPull`）はすべて `@lh-ui/share/core/pull-refresh`
の純粋なロジックを利用します。web の 3 端では touch ジェスチャーを自前実装し、uniapp/wxapp は scroll-view の refresher
イベントにマッピング、alipay ではページレベルの onPullDownRefresh（ページレベルの用法として登録）を使用します。

## 基本的な使い方

<DemoBlock title="プルリフレッシュ（指を離すと発火 + 成功メッセージ）">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">項目 {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }} 件 · {{ times }} 回更新済み</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false // 取得完了したら false に設定。成功メッセージ表示後に自動的に復帰
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">項目 {{ item }}</div>
  </LhPullRefresh>
</template>
```

## カスタムヘッダー

`head` 名前付きスロットがデフォルトのテキストヒントを置き換えます（スコープパラメータ `{ state }`）：

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">読み込み中…</span>
    <span v-else>{{ state === 'loosing' ? '離して更新' : '引っ張って更新' }}</span>
  </template>
  <div>内容</div>
</LhPullRefresh>
```

## 無効化

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| modelValue | 更新中（制御付き、v-model。利用側はデータ取得後に false を設定） | `boolean` | `false` |
| headHeight | ヘッダーの高さ / 発火のしきい値 px | `number` | `50` |
| pullingText | プル中のヒント（未指定時は言語パック pullRefresh.pulling を使用） | `string` | — |
| loosingText | 释放のヒント（未指定時は言語パック pullRefresh.loosing を使用） | `string` | — |
| loadingText | 更新中のヒント（未指定時は言語パック pullRefresh.loading を使用） | `string` | — |
| successText | 成功メッセージ（未指定時は言語パック pullRefresh.success を使用） | `string` | — |
| disabled | プルダウンを無効化 | `boolean` | `false` |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

## Events

| イベント | 説明 | ペイロード |
| --- | --- | --- |
| update:modelValue | 更新状態の変化（更新の発火 / 終了の書き戻し、v-model パス） | `value: boolean` |
| refresh | 先頭までプルしてしきい値を超えた後に離した時：利用側はデータ取得後に modelValue=false を設定 | — |

## Slots

| スロット名 | 説明 |
| --- | --- |
| default | ページの内容 |
| head | カスタムヘッダー（スコープパラメータ `{ state }`） |

## アクセシビリティ

ルート要素の `aria-busy` が更新中を反映します。

## 端末間の差異

- web の 3 端：touch ジェスチャー（最も近いスクロール可能な祖先を自動検出。scrollTop が 0 でない場合はスクロールを優先）。
  デスクトップ端でのマウスドラッグは行わず、命令的に発火させる場合は直接 `modelValue=true` を設定してください
- uniapp / wxapp：scroll-view の `refresher-enabled` /
  `refresher-triggered` のイベントマッピング（ジェスチャーを自前実装しない）
- alipay：scroll-view の refresher はなく、ページレベルの `onPullDownRefresh`（ページレベルの用法として登録）

<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref<number[]>([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false
  }, 800)
}
</script>

<style scoped>
.pull-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.pull-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
