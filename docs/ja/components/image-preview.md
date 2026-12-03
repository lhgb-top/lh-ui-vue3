# ImagePreview 画像プレビュー

フルスクリーンの画像プレビューコンポーネント（web 端の自研形態）：ルートノードは `Teleport` で `body` に送られる影付きオーバーレイで、
インデックスは `v-model` で制御（`-1` / 未指定 = 閉じる）します。ループめくり、インデックス表示、ホイールズーム、
拡大状態のドラッグパン、原寸状態の水平スワイプめくり、キーボード操作をサポートします。インデックスの換算、ズームのクランプ、パンの境界、
テキストとアクセシビリティラベルはすべて `@lh-ui/share/core/image-preview` の純粋なロジックで換算され
（`resolveImagePreviewIndex` / `clampScale` / `clampPan` / `getImagePreviewIndexText`）、
このコンポーネントはリアクティブなグルーコードとジェスチャーバインディングのみを記述します。

`Image` コンポーネント内蔵 viewer との境界：`Image` の `preview` + `preview-src-list`
は「画像をタップしてすぐ見る」軽量な内蔵形態（ツールバーボタンでズーム / 回転、`v-model` インデックスなし）です。
`ImagePreview` は独立した制御付きプレビュー層で、自身が画像リストと現在のインデックスを保持し、リスト /
ウォーターフォールなど「画像がページ上にレンダリングされない」シナリオに適しています。両者は互いに依存せず、シナリオに応じて選択可能です。
`Image` のプレビュー入口を `ImagePreview` に置き換えることもできます（`@click` と `images` を自身で管理）。

## 基本的な使い方

2 つの駆動形態：`v-model` でインデックスをバインド（外部状態で開閉を制御）、または `ref` から
`open()` / `close()` を呼び出し（コンポーネントの内部状態でフォールバック、未バインドでも利用可能）。

<DemoBlock title="制御付きインデックス">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">1 枚目を開く</LhButton>
  <LhButton size="small" @click="index = 2">3 枚目を開く</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / 未指定 = 閉じる。>= 0 が現在のインデックス
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">1 枚目を開く</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="メソッド呼び出し">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">メソッド open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">メソッド open(2)</LhButton>
</div>
<LhImagePreview ref="preview" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="preview?.open(0)">メソッド open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## ジェスチャーとキーボード

- **ホイールズーム**：画像上でホイールをスクロールするとズーム（Ctrl の同時押しは不要）。範囲は
  `minZoom`–`maxZoom`（デフォルト 1–3）で、`clampScale` がクランプします
- **ドラッグパン**：`scale > 1` の時に押しながらドラッグして画像をパン。境界は `clampPan` がフォールバックし
  （黒い縁を露出しない）、指を離すと `swipeDuration` に従って戻ります
- **水平スワイプめくり**：`scale == 1` の時に左右へ 50px 以上スワイプすると前 / 次の画像に切り替えます。
  狭画面（≤768px）ではデスクトップのめくりボタンが自動的に非表示になり、ジェスチャーが担当します
- **キーボード**：開いている間 `←` / `→` でめくり、`Escape` で閉じます（ウィンドウレベルのリスナーで、フォーカスが
  コンポーネント内になくても操作可能）
- オーバーレイクリックで閉じる挙動は `closeOnPressOverlay` で無効化できます

<DemoBlock title="ループと非ループ">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">開く（ループ）</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">開く（非ループ）</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## API

### ImagePreview Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| images | 画像アドレスのリスト（空値は自動的にフィルタ） | `string[]` | — |
| modelValue | 現在のインデックス（制御付き。-1 または未指定 = 閉じる） | `number` | — |
| loop | ループめくり（デフォルト true） | `boolean` | `true` |
| showIndex | インデックス表示（デフォルト true） | `boolean` | `true` |
| swipeDuration | スワイプアニメーションの長さ ms（デフォルト 300） | `number` | `300` |
| closeOnPressOverlay | オーバーレイクリックで閉じる（デフォルト true） | `boolean` | `true` |
| showClose | デスクトップ端で閉じるボタンを表示（デフォルト true） | `boolean` | `true` |
| minZoom | ズーム下限（デフォルト 1） | `number` | `1` |
| maxZoom | ズーム上限（デフォルト 3） | `number` | `3` |
| label | アクセシビリティ名（デフォルト「画像プレビュー 第 i / N 枚」） | `string` | — |

### ImagePreview Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| update:modelValue | 現在のインデックスの書き戻し（閉じた状態の `-1` を含む） | `(index: number)` |
| change | ユーザー操作でインデックスが切り替わった時に発火（開く / 前へ / 次へ / スワイプ / キーボード） | `(index: number)` |
| close | 閉じた時に発火 | — |

### ImagePreview メソッド

`ref` を通じてコンポーネントが公開するメソッドを呼び出せます：

| メソッド名 | 説明 | パラメータ |
| --- | --- | --- |
| open | プレビューを開く（インデックスは core で正規化：loop は剰余で折り返し、非 loop は境界にクランプ。デフォルト 0） | `(index?: number)` |
| close | プレビューを閉じる（インデックスを `-1` にして `close` を発火） | — |

### アクセシビリティ

- ルートノードは `role="dialog"` + `aria-modal="true"`。アクセシブル名のデフォルトは
  「画像プレビュー 第 i / N 枚」で、`label` で上書き可能
- 閉じる / めくりボタンにはすべて `aria-label` を付与（閉じる / 前へ / 次へ）
- キーボードで操作可能：`←` / `→` でめくり、`Escape` で閉じる。コンポーネント内部にフォーカスする必要なし
- 閉じた状態では画像をレンダリングせず（`v-if`）、DOM にメディアノードが残らない

<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const index = ref(-1)
const loopIndex = ref(-1)
const noloopIndex = ref(-1)
const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}
</style>
