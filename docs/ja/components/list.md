# List リスト

スクロールリストの底部到達による読み込み：底部到達の判定とステートマシン（idle → loading → finished / error）はすべて
`@lh-ui/share/core/list` を利用します。スクロールコンテナは自動的に検出され（最も近いスクロール可能な祖先、なければ window）、
rAF でスロットリングしながら毎フレーム判定します。loading インジケーターは spinner コンポーネントを再利用します。

## 基本的な使い方

<DemoBlock title="基本的な使い方（底部到達で読み込み + これ以上なし）">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">注文 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">{{ items.length }} 件読み込み済み。一番下までスクロールすると load を発火（1 ページ 8 件、全 20 件）</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) {
      items.value.push(items.value.length + 1)
    }
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">注文 {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { items: [], loading: false, finished: false, error: false }
  },
  methods: {
    onLoad() {
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">注文 {{ item }}</div>
  </LhList>
</div>
</template>
```

## エラーと空状態

<DemoBlock title="読み込み失敗（クリックで再試行）と空状態のテキスト">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="注文はありません" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">注文 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">最初の底部到達で失敗をシミュレート（「再試行」をクリックで復帰）。データが空の場合は emptyText を表示</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)
const attempts = ref(0)

function onFailLoad() {
  attempts.value += 1
  if (attempts.value === 1) {
    failError.value = true
    return
  }
  failFinished.value = true
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="注文はありません" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">注文 {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { failItems: [], failError: false, failFinished: false, attempts: 0 }
  },
  methods: {
    onFailLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.failError = true
        return
      }
      this.failFinished = true
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="注文はありません" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">注文 {{ item }}</div>
  </LhList>
</div>
</template>
```

## List API

### Props

| プロパティ名 | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| loading | 読み込み中（データ取得前に true に、完了後に false に設定） | `boolean` | `false` |
| finished | これ以上なし（底部に言語パックのテキストまたは finished スロットをレンダリング） | `boolean` | `false` |
| error | 読み込み失敗（底部に再試行入口をレンダリング） | `boolean` | `false` |
| offset | 底部到達の余裕分 px | `number` | `100` |
| immediateCheck | マウント後に直ちに一度だけ底部到達チェックを実行 | `boolean` | `true` |
| emptyText | 空状態のテキスト（finished かつ内容がない時にレンダリング） | `string` | — |
| ariaLabel | アクセシビリティ名 | `string` | — |
| sx | クイックレイアウトプロパティ | `LhSxProps` | — |

### Events

| イベント名 | 説明 | 型 |
| --- | --- | --- |
| load | 底部到達（利用側がデータを取得した後で loading / finished を更新） | `[]` |
| update:error | 再試行クリックの書き戻し（error を制御付きでクリア） | `(value: boolean)` |

### Slots

| スロット名 | 説明 |
| --- | --- |
| default | リストの内容 |
| loading | 読み込み中のインジケーター（デフォルトは spinner） |
| finished | 「これ以上ありません」テキスト（デフォルトは言語パック `list.finished` を使用） |
| error | エラー領域（デフォルトは「読み込み失敗。再試行」の再試行入口） |
| empty | 空状態（デフォルトは emptyText をレンダリング） |

### アクセシビリティ

- ルート要素の `aria-busy` が読み込み中を反映。アクセシブル名は `ariaLabel` を使用

<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) items.value.push(items.value.length + 1)
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)

function onFailLoad() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    if (!failError.value && !failFinished.value) {
      // 最初の一回は失敗をシミュレート、再試行後に空データで完了
      failError.value = true
    } else if (!failFinished.value) {
      failError.value = false
      failFinished.value = true
    }
  }, 500)
}
</script>

<style scoped>
.list-demo-scroll {
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.list-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
