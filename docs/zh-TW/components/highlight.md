# Highlight 文本高亮

關鍵詞高亮：把內容按關鍵詞切成普通文本與命中段（`splitByKeywords`），命中段
算繪為 `<mark class="lh-highlight__mark">`；大小寫歸一匹配（預設）、重疊詞
最長匹配、正則元字元轉義（關鍵詞按字面量）全在 `@lh-ui/share/core/highlight`
純邏輯中完成，視覺零分叉。整段無命中時根節點加 `lh-highlight--plain` 修飾。

## 基礎用法

<DemoBlock title="單關鍵詞 / 多關鍵詞高亮">
<div class="demo-row">
  <LhHighlight :content="content" keywords="跨端" />
  <LhHighlight :content="content" :keywords="['雙血脈', '八倉齊發']" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发'
</script>

<template>
  <LhHighlight :content="content" keywords="跨端" />
  <LhHighlight :content="content" :keywords="['双血脉', '八仓齐发']" />
</template>
```

## 大小寫敏感

預設大小寫歸一匹配（命中文本原樣輸出）；`caseSensitive` 開啟後僅精確命中：

<DemoBlock title="大小寫敏感">
<div class="demo-row">
  <LhHighlight content="LH-UI 跨端组件库 lh-ui" keywords="lh-ui" />
  <LhHighlight content="LH-UI 跨端组件库 lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## 內容截斷

`maxLength > 0` 時先截斷內容（追加 `…`）再切分，省略號位置穩定、不隨關鍵詞
分布漂移：

<DemoBlock title="maxLength 截斷">
<div class="demo-row">
  <LhHighlight :content="content" keywords="跨端" :max-length="10" />
</div>
</DemoBlock>

## 自訂命中段樣式

`highlightClass` / `highlightStyle` 透傳到每個 `mark`：

<DemoBlock title="類別名與行內樣式">
<div class="demo-row">
  <LhHighlight
    :content="content"
    keywords="跨端"
    highlight-class="custom-mark"
    highlight-style="text-decoration: underline;"
  />
</div>
</DemoBlock>

## 作用域插槽

`highlight` 插槽收到 `{ keyword, index, segment }`，自訂命中段算繪
（替換預設 mark 文本）：

<DemoBlock title="highlight 作用域插槽">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['雙血脈', '八倉齊發']">
    <template #highlight="{ keyword, index }">
      <b class="custom-hit">[{{ index }}]{{ keyword }}</b>
    </template>
  </LhHighlight>
</div>
</DemoBlock>

```vue
<LhHighlight :content="content" keywords="跨端">
  <template #highlight="{ keyword, index, segment }">
    <b>{{ index }}: {{ keyword }}（{{ segment.text }}）</b>
  </template>
</LhHighlight>
```

## API

### Highlight Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| content | 文本內容（必填） | `string` | — |
| keywords | 高亮關鍵詞（單個或多個；同位置重疊取最長匹配） | `string \| string[]` | — |
| caseSensitive | 大小寫敏感（預設大小寫歸一匹配） | `boolean` | `false` |
| highlightClass | 追加到 mark 的類別名 | `string` | — |
| highlightStyle | mark 行內樣式字串 | `string` | — |
| maxLength | 內容最大長度（>0 截斷追加 `…`，再切分） | `number` | — |
| highlightLabel | 無障礙名稱（未傳取內容前 40 字元摘要） | `string` | — |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### Highlight Slots

| 插槽名 | 說明 | 作用域參數 |
| --- | --- | --- |
| highlight | 自訂命中段算繪（替換預設 mark 文本） | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### 無障礙

根節點 `aria-label` 取 `highlightLabel` 或內容前 40 字元摘要；命中段為語意化
`<mark>` 元素。

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui 是一個跨端元件庫家族，雙血脈架構，八倉齊發，文件站十站齊備'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 480px;
}

.demo-row :deep(.custom-mark) {
  text-decoration: underline;
}

.demo-row :deep(.custom-hit) {
  color: var(--lh-danger-color, #D9393B);
}
</style>
