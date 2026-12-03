# Qrcode QRコード

QRコードコンポーネント（web 端の SVG 形態）：テキストは `@lh-ui/share/core/qrcode` の自研純 JS
エンコーダーでモジュール行列を生成し（`encodeQrcode`）、`qrcodeToSvgPath` が深色モジュールの path
列に変換して `<svg>` にレンダリングします。**エンコーダーは自研の純 JS でサードパーティ依存ゼロ、v1-40 をすべてサポート**（バイトモード、
UTF-8 の中国語、4 段階の誤り訂正、自動マスク選択）。誤り訂正レベル、バージョン、クワイエットゾーンの引き渡し、
色 / サイズのカスタマイズをサポートします。空の `value` や容量超過のテキストは空状態にフォールバックし（svg をレンダリングせず、`console.warn`
で記録）、エンコードエラーがレンダリング層に波及することはありません。

`Watermark` との境界：`Watermark` はページにウォーターマークを付けるコンポーネントで（qr ウォーターマークはその一部機能）。
`Qrcode` は独立した純粋な表示用 QRコードコンポーネントで、イベントもスロットもなく props のみを消費します。

## 基本的な使い方

`value` がエンコードするテキスト（UTF-8、中国語に対応）。`size` がレンダリングのピクセルサイズを制御します（デフォルト 120。
viewBox はモジュール数 + クワイエットゾーンに合わせて等比縮小し、任意のサイズで劣化しません）：

<DemoBlock title="基本的な使い方">
<div class="demo-row">
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
</script>

<template>
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</template>
```

## 誤り訂正レベル

`level` は 4 段階（`L` 7% / `M` 15% / `Q` 25% / `H` 30% の耐障害性）。レベルが高いほど同じテキストでも
行列が密になります。スキャン用途では `M`（デフォルト）を推奨し、ポスター / パッケージなど汚れやすい用途では `H` を推奨します：

<DemoBlock title="誤り訂正レベル">
<div class="demo-row">
  <LhQrcode :value="text" level="L" />
  <LhQrcode :value="text" level="M" />
  <LhQrcode :value="text" level="Q" />
  <LhQrcode :value="text" level="H" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" level="H" />
```

`version`（1-40、デフォルト 0 = 収容可能な最小バージョンを自動選択）と `margin`（クワイエットゾーンのモジュール数、
デフォルト 4 でスキャン認識の下限値）はエンコーダーに直接引き渡せます。囲みレイアウトでは 4 以上を維持することを推奨します。

## カスタム色とサイズ

`color` がモジュールの前景色を上書きし（未指定時は `--lh-text-primary` トークン / デフォルトの深色を使用）、
`bgColor` が背景の rect を描画します（未指定時は透明で、スタイルシートの `--lh-bg-color` トークンを使用）：

<DemoBlock title="色とサイズ">
<div class="demo-row">
  <LhQrcode :value="text" color="#2B4C7C" :size="140" />
  <LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
  <LhQrcode :value="text" :size="140" :margin="2" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" color="#2B4C7C" :size="140" />
<LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
```

## API

### Qrcode Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| value | エンコードするテキスト（UTF-8 で中国語に対応。空値は空状態をレンダリング） | `string` | `''` |
| level | 誤り訂正レベル（L 7% / M 15% / Q 25% / H 30% の耐障害性） | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | バージョン 1-40。0 = 収容可能な最小バージョンを自動選択 | `number` | `0` |
| margin | クワイエットゾーンのモジュール数（デフォルト 4、spec の最小値） | `number` | `4` |
| color | モジュールの前景色（未指定時は lh-qrcode トークン / デフォルトの深色を使用） | `string` | — |
| bgColor | 背景色（未指定時は背景 rect を描画せず、スタイルシートのトークンを使用） | `string` | — |
| size | レンダリングのピクセルサイズ | `number` | `120` |
| label | アクセシビリティ名 | `string` | — |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### アクセシビリティ

- ルートノードは `role="img"`。アクセシブル名のデフォルトは「QRコード」で、`label` で上書き可能
- 空状態（空の `value` / 容量超過のフォールバック）は svg をレンダリングせず、DOM にノードが残らない
- エンコード失敗時に `console.warn` で記録して空状態にフォールバックし、例外を投げない

**エンコーダーは自研の純 JS でサードパーティ依存ゼロ、v1-40 をすべてサポート。**

<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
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
