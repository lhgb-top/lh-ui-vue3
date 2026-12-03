# Signature サイン

手書きサインのキャンバスコンポーネント：canvas 2d で全端に共通の形態を提供します。pointer/touch イベントは
`@lh-ui/share/core/signature` の `toSignaturePoint` でキャンバス座標に正規化された後、`drawSmoothSegment`
（隣接 3 点の二次ベジェ中点補間）により増分描画され、視覚的に折れ線が残りません。
undo は筆跡スナップショット（`LhSignatureStroke[]`）をスタックとし、ポップした後に `redrawSnapshot` で再描画します。
消しゴム、基準ガイドライン、背景色、無効状態、空状態のヒントをサポートします。

## 基本的な使い方

<DemoBlock title="基本的なサイン">
<LhSignature />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSignature } from '@lh-ui/vue3'

const signatureRef = ref<InstanceType<typeof LhSignature>>()

function handleExport() {
  const dataUrl = signatureRef.value?.toDataURL('image/png')
  console.log(dataUrl)
}
</script>

<template>
  <LhSignature ref="signatureRef" @end="handleExport" />
</template>
```

## ペン色 / 線の太さ / 背景色 / ガイドライン

`penColor` は未指定時にトークンでフォールバックした深色を使用します（canvas は CSS 変数を解釈できないため、
`--lh-text-primary` トークンのフォールバック色 `#1D2129` を使用）。`backgroundColor` を設定するとキャンバスが
その色で塗り潰され、エクスポートされるビットマップに背景が含まれます。`guideline` はキャンバスの 2/3 の位置に基準の破線を描画します：

<DemoBlock title="外観のカスタマイズ">
<div class="demo-column">
  <LhSignature pen-color="#D9393B" :line-width="4" />
  <LhSignature background-color="#F5F5F5" guideline :height="160" />
</div>
</DemoBlock>

```vue
<LhSignature pen-color="#D9393B" :line-width="4" />
<LhSignature background-color="#F5F5F5" guideline :height="160" />
```

## 消しゴムと元に戻す

`eraser` で消しゴムモードを有効化します：**`backgroundColor` が未設定の場合は `destination-out`
合成で即座に消し、`backgroundColor` が設定されている場合は背景色で覆い描きします**（どちらの実装も
スナップショットに記録されるため、undo のポップで同期的に取り消せます）。`disabled` で描画を無効化します（`--disabled`
修飾子を付加し、スタイルシートでポインターイベントを切り離します）：

<DemoBlock title="消しゴム / 元に戻す / クリア">
<div class="demo-column">
  <LhSignature eraser />
</div>
</DemoBlock>

```vue
<LhSignature eraser />
```

メソッドの呼び出し（`ref` 上の `defineExpose`）：`toDataURL(type, quality)` でビットマップをエクスポート、
`clear()` でクリア、`undo()` で最後の一笔を取り消す、`isEmpty()` で空判定（スナップショットが空、またはピクセルが
すべて背景色）。

## API

### Signature Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| penColor | ペン色（未指定時はトークンでフォールバックした深色を使用） | `string` | — |
| lineWidth | 線の太さ px | `number` | `3` |
| backgroundColor | 背景色（設定するとキャンバスをその色で塗り潰し、消しゴムは背景色で覆い描き） | `string` | — |
| disabled | 描画を無効化 | `boolean` | `false` |
| guideline | ガイドライン（基準の破線、キャンバスの 2/3 の位置） | `boolean` | `false` |
| height | キャンバスの高さ px | `number` | `200` |
| eraser | 消しゴムモード（destination-out で消去、backgroundColor 設定時は背景色で覆い描き） | `boolean` | `false` |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### Signature Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| start | 一筆の開始（pointerdown） | — |
| signing | 描き込み中（pointermove）。正規化された筆跡ポイントを伴う | `(point: LhSignaturePoint)` |
| end | 一筆の終了（pointerup / pointercancel） | — |

### Signature メソッド（defineExpose）

| メソッド名 | 説明 | パラメータ |
| --- | --- | --- |
| toDataURL | キャンバスのビットマップをエクスポート（canvas.toDataURL のラッパー） | `(type?: string, quality?: number) => string` |
| clear | スナップショットとキャンバスをクリア（背景 / ガイドラインも一緒に再描画） | — |
| undo | 最後の一笔を取り消す（スナップショットのポップ + 再描画） | — |
| isEmpty | キャンバスが空かどうか（スナップショットが空、またはピクセルがすべて背景色） | `() => boolean` |

### アクセシビリティ

ルートノードは `role="img"` で、アクセシブル名は固定で「サインキャンバス」です。空状態のヒント
（`__placeholder`）は `pointer-events: none` かつ `aria-hidden` で、描画の妨げになりません。

<script setup lang="ts">
import { LhSignature } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
}
</style>
