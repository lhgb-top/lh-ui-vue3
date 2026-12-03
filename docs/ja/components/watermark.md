# Watermark ウォーターマーク

ウォーターマーク：単位タイルは canvas のオフスクリーンで dataURL を生成し、背景画像としてタイル状に敷き詰め、保護対象の
コンテンツの上に重ねます（`pointer-events:none` + 選択防止）。テキストと画像の 2 つのモードがあります。H5 端では
MutationObserver による改ざん防止と自己修復を備えます。タイルの敷き詰め換算（`computeWatermarkTile`）と
描画判定はすべて `@lh-ui/share/core/watermark` の純粋なロジックを利用します。

## 基本的な使い方

<DemoBlock title="テキストウォーターマーク（複数行は \\n で区切り）">
<div class="demo-row">
  <LhWatermark content="lh-ui ファミリー\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>保護されたコンテンツ：画像、テキスト、任意の業務ブロックをドラッグインできます。</p>
      <p class="demo-note">ウォーターマークはこの領域の上に重なりますが、操作を妨げません。</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="lh-ui ファミリー" :font-size="16" :gap-x="120">
    <div>保護されたコンテンツ</div>
  </LhWatermark>
</script>
```

## 画像ウォーターマークとフルスクリーン

`image` は `content` より優先されます。`fullscreen` はビューポートを覆います（fixed 配置）：

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## API

### Watermark Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| content | ウォーターマークのテキスト（複数行は `\n` で区切り）。image が未指定時に有効 | `string` | — |
| image | ウォーターマーク画像のアドレス。指定時は content より優先 | `string` | — |
| opacity | 全体の不透明度（0-1） | `number` | `0.15` |
| rotate | 単位タイルの回転角度 | `number` | `-22` |
| gapX | 水平間隔 px | `number` | `100` |
| gapY | 垂直間隔 px（未指定時は gapX を使用） | `number` | — |
| fontSize | テキストのフォントサイズ px（未指定時は watermark.fontSize トークンを使用） | `number` | `14` |
| fontColor | テキストの色（未指定時は color.text.primary トークンを使用） | `string` | — |
| zIndex | ウォーターマーク層の重なり順（未指定時は zIndex.normal を使用） | `number` | `100` |
| fullscreen | true で全画面を覆い、false で最も近い位置指定済みの親に絶対配置 | `boolean` | `false` |
| disabled | ウォーターマークをオフにする（ウォーターマーク層をレンダリングしない） | `boolean` | `false` |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### Watermark Slots

| スロット名 | 説明 |
| --- | --- |
| default | 保護対象のコンテンツ（ウォーターマークがその上に重なる） |

### アクセシビリティ

ウォーターマーク層は `aria-hidden="true"`。ルートノードは `aria-label="ウォーターマーク"`。

<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<style scoped>
.watermark-demo-content {
  min-height: 140px;
  padding: 16px;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  background: #fff;
}
</style>
