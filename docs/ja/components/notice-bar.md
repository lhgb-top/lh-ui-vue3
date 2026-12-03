# NoticeBar お知らせバー

マーキー式のお知らせバーです。スクロールジオメトリ（行の分割、
はみ出し判定、速度からの時間換算、シームレスループの複製）はすべて
`@lh-ui/share/core/notice-bar` の純粋関数が担い、web の描画層は
CSS animation（`@keyframes` で -50% 平移動するシームレスループ）を
優先し、CSS animation が使えない環境では rAF 駆動に自動で切り替えます。

## 基本的な使い方

`text` にお知らせ文案を指定します（内容がコンテナからはみ出る場合のみ
スクロール、そうでなければ左に静止）。`mode="none"` で強制的に静止：

<DemoBlock title="基本的な使い方">
  <LhNoticeBar text="春節の連休（1 月 28 日 - 2 月 4 日）の間、カスタマーサポートは 9:00-18:00 の対応となり、発送は連休後の最初の営業日以降となります。" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhNoticeBar text="春節の連休期間中、カスタマーサポートは 9:00-18:00 対応、発送は連休後となります。" />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 基本的な使い方 -->
  <LhNoticeBar text="春節の連休期間中、カスタマーサポートは 9:00-18:00 対応、発送は連休後となります。" />
</template>
```

## 複数行と速度

文案を `\n` で区切ると複数行を順に再生します。ループごとに `replay`
を emit して次の行へ切り替えます（空行は自動フィルタ）。
`speed` はスクロール速度（px/s、デフォルト 60）、`delay` は初回再生の
遅延（ms、デフォルト 1000）です：

<DemoBlock title="複数行と速度">
  <LhNoticeBar
    text="第一弾：会員デー全品 20% オフ\n第二弾：初回注文 30 オフ\n第三弾：アプリ注文でポイント還元"
    :speed="80"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 複数行と速度 -->
  <LhNoticeBar
    text="第一弾：会員デー全品 20% オフ\n第二弾：初回注文 30 オフ\n第三弾：アプリ注文でポイント還元"
    :speed="80"
  />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 複数行と速度 -->
  <LhNoticeBar
    text="第一弾：会員デー全品 20% オフ\n第二弾：初回注文 30 オフ\n第三弾：アプリ注文でポイント還元"
    :speed="80"
  />
</template>
```

## アイコンと閉じる

`leftIcon` に `lh-icon` 名を指定します（お知らせアイコン）。
`closeable` は右側に閉じるボタンを描画し、クリックで `close` を emit
してバーを取り外します（文案が変化すると再表示します）：

<DemoBlock title="アイコンと閉じる">
  <LhNoticeBar text="当サイトは ICP 登録を完了しています。詳細はフッターをご覧ください。" left-icon="notification" closeable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- アイコンと閉じる -->
  <LhNoticeBar text="当サイトは ICP 登録を完了しています。詳細はフッターをご覧ください。" left-icon="notification" closeable />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- アイコンと閉じる -->
  <LhNoticeBar text="当サイトは ICP 登録を完了しています。詳細はフッターをご覧ください。" left-icon="notification" closeable />
</template>
```

## API

### NoticeBar Props

| 属性 | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| text | お知らせ文案（`\n` で複数行を順に再生） | `string` | — |
| mode | 再生モード（`roll` マーキー / `none` 静止） | `'roll' \| 'none'` | `'roll'` |
| speed | スクロール速度（px/s） | `number` | `60` |
| delay | 初回再生の遅延（ms） | `number` | `1000` |
| closeable | 右側の閉じるボタン | `boolean` | `false` |
| leftIcon | 左側のお知らせアイコン名 | `string` | — |
| label | アクセシブル名（デフォルト「lh-notice-bar」） | `string` | — |
| sx | sx クイックレイアウト属性 | `LhSxProps` | — |

### NoticeBar Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| close | 閉じるボタンのクリック（バーは自身を非表示にする） | — |
| replay | スクロールループの完了ごとに発生。複数行では次の行へ切り替え | — |

### アクセシビリティ

- ルートの `aria-label` は固定ラベルがデフォルト、`label` で上書き可能。お知らせ文案自体が読み上げ対象
- 閉じるボタンは実際の `<button>`、`aria-label` は locales の「閉じる」
- 内容がはみ出さない場合はスクロールせず、無駄なアニメーションを避けます

<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>
