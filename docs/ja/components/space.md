# Space 間隔

子コンポーネント間に統一された間隔を提供するレイアウトコンテナです。ネイティブ CSS `gap` をベースに実装されています。純粋なレイアウトコンテナ（`role="presentation"`）であり、アクセシビリティツリーには参加しません。

## 基本的な使い方

<DemoBlock title="水平間隔">
  <LhSpace>
    <LhButton>ボタン 1</LhButton>
    <LhButton>ボタン 2</LhButton>
    <LhButton>ボタン 3</LhButton>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSpace>
    <LhButton>ボタン 1</LhButton>
    <LhButton>ボタン 2</LhButton>
    <LhButton>ボタン 3</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSpace>
    <LhButton>ボタン 1</LhButton>
    <LhButton>ボタン 2</LhButton>
    <LhButton>ボタン 3</LhButton>
  </LhSpace>
</template>
```

## 垂直間隔

<DemoBlock title="垂直間隔">
  <LhSpace direction="vertical">
    <LhButton>ボタン 1</LhButton>
    <LhButton>ボタン 2</LhButton>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSpace direction="vertical">
    <LhButton>ボタン 1</LhButton>
    <LhButton>ボタン 2</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSpace direction="vertical">
    <LhButton>ボタン 1</LhButton>
    <LhButton>ボタン 2</LhButton>
  </LhSpace>
</template>
```

## 間隔サイズ

3 段階のプリセットが `--lh-spacing-*` テーマトークンにマッピングされます。ピクセル数値や `[水平, 垂直]` 配列もサポートします。

<DemoBlock title="間隔サイズ">
  <div class="demo-space-sizes">
    <LhSpace size="small"><LhButton>small</LhButton><LhButton>small</LhButton></LhSpace>
    <LhSpace size="medium"><LhButton>medium</LhButton><LhButton>medium</LhButton></LhSpace>
    <LhSpace size="large"><LhButton>large</LhButton><LhButton>large</LhButton></LhSpace>
    <LhSpace :size="8"><LhButton>8px</LhButton><LhButton>8px</LhButton></LhSpace>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- small プリセット段階 -->
  <LhSpace size="small">
    <LhButton>small</LhButton>
    <LhButton>small</LhButton>
  </LhSpace>
  <!-- medium プリセット段階 -->
  <LhSpace size="medium">
    <LhButton>medium</LhButton>
    <LhButton>medium</LhButton>
  </LhSpace>
  <!-- large プリセット段階 -->
  <LhSpace size="large">
    <LhButton>large</LhButton>
    <LhButton>large</LhButton>
  </LhSpace>
  <!-- カスタムピクセル 8 -->
  <LhSpace :size="8">
    <LhButton>8px</LhButton>
    <LhButton>8px</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- small プリセット段階 -->
  <LhSpace size="small">
    <LhButton>small</LhButton>
    <LhButton>small</LhButton>
  </LhSpace>
  <!-- medium プリセット段階 -->
  <LhSpace size="medium">
    <LhButton>medium</LhButton>
    <LhButton>medium</LhButton>
  </LhSpace>
  <!-- large プリセット段階 -->
  <LhSpace size="large">
    <LhButton>large</LhButton>
    <LhButton>large</LhButton>
  </LhSpace>
  <!-- カスタムピクセル 8 -->
  <LhSpace :size="8">
    <LhButton>8px</LhButton>
    <LhButton>8px</LhButton>
  </LhSpace>
</template>
```

## 折り返しと整列

<DemoBlock title="折り返し">
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">タグ {{ n }}</LhTag>
  </LhSpace>
</DemoBlock>

`alignment` が子項目の整列方法を制御します。デフォルトは中央揃えで、先頭揃えや末尾揃えに切り替えられます。

<DemoBlock title="整列方法">
  <LhSpace alignment="start">
    <LhButton>start 揃え</LhButton>
    <span style="height: 48px; line-height: 48px">高いコンテンツ</span>
  </LhSpace>
  <LhSpace alignment="end">
    <LhButton>end 揃え</LhButton>
    <span style="height: 48px; line-height: 48px">高いコンテンツ</span>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- 折り返しを許可 -->
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">タグ {{ n }}</LhTag>
  </LhSpace>
  <!-- start 揃え -->
  <LhSpace alignment="start">
    <LhButton>start 揃え</LhButton>
    <span style="height: 48px; line-height: 48px">高いコンテンツ</span>
  </LhSpace>
  <!-- end 揃え -->
  <LhSpace alignment="end">
    <LhButton>end 揃え</LhButton>
    <span style="height: 48px; line-height: 48px">高いコンテンツ</span>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- 折り返しを許可 -->
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">タグ {{ n }}</LhTag>
  </LhSpace>
  <!-- start 揃え -->
  <LhSpace alignment="start">
    <LhButton>start 揃え</LhButton>
    <span style="height: 48px; line-height: 48px">高いコンテンツ</span>
  </LhSpace>
  <!-- end 揃え -->
  <LhSpace alignment="end">
    <LhButton>end 揃え</LhButton>
    <span style="height: 48px; line-height: 48px">高いコンテンツ</span>
  </LhSpace>
</template>
```

## Space API

### Props

| プロパティ名 | 説明 | 型 | デフォルト値 |
| ---- | ---- | ---- | ------ |
| direction | 並び方向 | `"horizontal" \| "vertical"` | `'horizontal'` |
| size | 間隔：プリセット段階 / ピクセル数値 / `[水平, 垂直]` | `number \| "small" \| "medium" \| "large" \| [number, number]` | `'medium'` |
| wrap | 折り返しを許可するか（水平方向のみ） | `boolean` | `true` |
| alignment | 整列方法 | `"start" \| "center" \| "end" \| "baseline"` | `'start'` |
| sx | クイックレイアウトプロパティ（`{ mt: 2 }` など）。インラインスタイルにマージされ、`alignment` より優先される | `LhSxProps` | — |

### アクセシビリティ

- コンテナは `role="presentation"` の純粋なレイアウト要素で、フォーカスを妨げない
- 間隔はネイティブ CSS `gap` に基づき、DOM で子要素をラップしない

<style scoped>
.demo-space-sizes {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## 型定義

本コンポーネントが外部にエクスポートする TypeScript 型構造は以下のとおりです（`packages/components/space/src/types.ts` および `@lh-ui/share/core/*` ソースから自動抽出。各エントリをクリックすると完全な定義を確認できます。プロパティの説明は上記の Props 表を参照してください）：

<details id="type-LhSpaceProps">
<summary><code>LhSpaceProps</code></summary>

```ts
export interface LhSpaceProps {
  /** 並び方向 */
  direction?: 'horizontal' | 'vertical'
  /** 間隔：プリセット段階 / ピクセル数値 / [水平, 垂直] */
  size?: LhSpaceSizeInput
  /** 折り返しを許可するか（水平方向のみ） */
  wrap?: boolean
  /** 整列方法 */
  alignment?: LhSpaceAlignment
  /** sx クイックレイアウトプロパティ */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhSpaceSizeInput">
<summary><code>LhSpaceSizeInput</code> <sub>（@lh-ui/share/core/space から）</sub></summary>

```ts
/**
 * 正規化された間隔：プリセット段階は spacing トークンにマッピングされ、数値は px として扱われる
 */
export type LhSpaceSizeInput = 'small' | 'medium' | 'large' | number | [number, number]
```

</details>

<details id="type-LhSpaceAlignment">
<summary><code>LhSpaceAlignment</code> <sub>（@lh-ui/share/core/space から）</sub></summary>

```ts
/** 間隔の整列方法 */
export type LhSpaceAlignment = 'start' | 'center' | 'end' | 'baseline'
```

</details>

<!-- lh-types:end -->
