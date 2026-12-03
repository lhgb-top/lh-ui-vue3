# Barcode バーコード

バーコードコンポーネント（web SVG 形態）：テキストは
`@lh-ui/share/core/barcode` の自作純 JS エンコーダでモジュールビット配列
（`encodeBarcode`）に変換され、`barcodeToSvgPath` がバー（黒い帯）の
path 文字列に変換して `<svg>` に描画します（qrcode コンポーネントと
同じ形態）。**エンコーダは自作の純 JS でサードパーティの依存はゼロ**：
CODE128（A/B/C サブセットの自動選択 + mod 103 チェックディジット）と
EAN-13（12 桁入力にチェックディジットを補完 / 13 桁入力を検証）。

バーの高さ、クワイエットゾーン、前景 / 背景色、可読数字に対応します。
空の `value` やエンコード不可の入力（CODE128 の非 ASCII、EAN13 の
チェックディジット不一致）は空状態にダウングレードされ
（svg を描画せず `console.warn` に記録）、エンコードエラーが描画層に
波及することはありません。

## 基本的な使い方

`value` がエンコード対象、`type` がシンボル体系（デフォルト
`CODE128`）です：

<DemoBlock title="基本的な使い方">
  <div class="demo-row">
    <LhBarcode value="LH-UI-2026" show-text />
    <LhBarcode value="690123456789" type="EAN13" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

EAN-13：12 桁の入力にはチェックディジットが自動補完され
（例：`690123456789` → `6901234567892`）、13 桁の入力はチェック
ディジットが一致しないとエラーになり空状態にダウングレードされます。

## 高さとクワイエットゾーン

`height` はバーの高さ（px、デフォルト 64）、`margin` は左右の
クワイエットゾーン（モジュール数、デフォルト 10、スキャン認識の
下限）、`showText` はバーの下に等幅フォントの可読数字を描画します：

<DemoBlock title="高さとクワイエットゾーン">
  <div class="demo-row">
    <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
    <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 高さとクワイエットゾーン -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 高さとクワイエットゾーン -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

## カスタムカラー

`color` はバーの前景色（未指定時は `--lh-text-primary` トークン）、
`bgColor` は背景 rect を描画します（未指定時は透明、スタイルシートの
トークンを使用）：

<DemoBlock title="カラー">
  <div class="demo-row">
    <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
    <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- カラー -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- カラー -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

## API

### Barcode Props

| 属性 | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | エンコード内容（EAN13 は 12 桁または 13 桁の数字） | `string` | `''` |
| type | シンボル体系 | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | バーの高さ（px） | `number` | `64` |
| margin | 左右クワイエットゾーン（モジュール数） | `number` | `10` |
| color | 前景色（バー） | `string` | — |
| bgColor | 背景色（空白） | `string` | — |
| showText | バー下部の可読数字 | `boolean` | `false` |
| label | アクセシブル名（デフォルト「バーコード」） | `string` | — |
| sx | sx クイックレイアウト属性 | `LhSxProps` | — |

### アクセシビリティ

- ルートは `role="img"`。アクセシブル名はデフォルト「バーコード」、`label` で上書き可
- 空状態（空の `value` / エンコード失敗のダウングレード）は svg を描画せず、DOM に残渣ノードを残しません
- エンコード失敗は `console.warn` に記録され空状態にダウングレード、例外は送出されません

**エンコーダは自作の純 JS（CODE128 / EAN-13 標準データ）で、サードパーティ依存はゼロです。**

<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 640px;
}
</style>
