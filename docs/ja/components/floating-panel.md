# FloatingPanel フローティングパネル

fixed の底部フローティングパネル：アンカー（`anchors`）は数値 px と `'パーセント'` 文字列
（ビューポートの高さで換算）をサポートします。ヘッダー / コンテンツ領域（`contentDraggable`）のドラッグは追従し
（`computeDragHeight` + `--dragging` でトランジションを切り替え）、指を離すと最寄りのアンカーにスナップします
（`resolveSnapIndex`）。段階のインデックスは制御付き `modelValue` をサポートし、非制御時は内部状態にフォールバックします。

## 基本的な使い方

デフォルトのアンカーは `[60, '40%']`（40% はビューポートの高さで換算）。ドラッグハンドルが最低段と最高段の
間でスナップします：

<DemoBlock title="基本的なフローティングパネル">
<LhFloatingPanel>
  <div class="panel-body">パネル内容：上にドラッグするとビューポートの高さ 40% まで展開します</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// 非制御：段階はコンポーネント内部で管理、change コールバックで段階インデックスを取得
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>パネル内容</div>
  </LhFloatingPanel>
</template>
```

## 制御付き段階（v-model）

`modelValue` を渡すと制御付きになります：ドラッグで指を離した時に `update:modelValue` / `change`
のみを発火し、段階は利用側が制御します。利用側が更新しない場合、パネルは現在の段階に戻ります：

<DemoBlock title="制御付き段階">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">現在の第 2 段（ビューポートの高さ 40%）</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## カスタムアンカー

数値とパーセントを混用可能。内部で自動的に換算 + 昇順ソート + 重複除去を行います：

<DemoBlock title="カスタムアンカー">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">3 段アンカー：80px / 30% / 70% ビューポートの高さ</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## ヘッダースロットと設定項目

`header` スロットがデフォルトのハンドルを上書きします（ドラッグジェスチャーは引き続きヘッダーで有効）。`contentDraggable=false`
の場合はヘッダーのみドラッグ可能で、コンテンツ領域は通常通りスクロールします。`safeAreaInsetBottom=false` で底部のセーフエリア
余白を削除、`disabled` でドラッグを無効化します：

<DemoBlock title="カスタムヘッダー">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">ドラッグして展開</div>
  </template>
  <div class="panel-body">ヘッダーのみドラッグ可能（content-draggable=false）</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">ドラッグして展開</div>
  </template>
  <div>内容</div>
</LhFloatingPanel>
```

## API

### FloatingPanel Props

| プロパティ | 説明 | 型 | デフォルト値 |
| --- | --- | --- | --- |
| anchors | スナップ高さの配列（数値 px または 'パーセント' 文字列、自動換算 / 昇順 / 重複除去） | `(number \| string)[]` | `[60, '40%']` |
| modelValue | 現在のスナップ段階インデックス（制御付き。渡さない場合は内部状態を使用） | `number` | — |
| contentDraggable | コンテンツ領域のドラッグ可否（false の場合はヘッダーのみドラッグ可能） | `boolean` | `true` |
| safeAreaInsetBottom | 底部セーフエリアの余白（`--safe-area` 修飾子を付加） | `boolean` | `true` |
| disabled | ドラッグを無効化 | `boolean` | `false` |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### FloatingPanel Events

| イベント名 | 説明 | コールバック |
| --- | --- | --- |
| update:modelValue | スナップ段階の変化（v-model と連動） | `(index: number)` |
| change | 指を離してスナップした後の段階変化 | `(anchorIndex: number)` |
| heightChange | パネル高さの変化（ドラッグ追従 + スナップの 2 系統） | `(height: number)` |

### FloatingPanel Slots

| スロット名 | 説明 | スコープパラメータ |
| --- | --- | --- |
| header | ドラッグハンドル領域（デフォルトは `__handle` インジケーターバーをレンダリング、ドラッグジェスチャーは常にヘッダーにバインド） | — |
| default | パネルの内容 | — |

### アクセシビリティ

ルートノードの `aria-label` は `getFloatingPanelAria` が生成します（カスタムを優先、それ以外は
「フローティングパネル 第 i / N 段」）。`disabled` の場合は `--disabled` 修飾子を付加してポインターイベントを切り離します。

<script setup lang="ts">
import { LhFloatingPanel } from '@lh-ui/vue3'
</script>

<style scoped>
.panel-body {
  padding: 12px 16px;
  color: var(--lh-text-primary, #1D2129);
}
.custom-handle {
  padding: 8px 16px;
  font-size: 13px;
  color: var(--lh-text-secondary, #4E5969);
}
</style>
