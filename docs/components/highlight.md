# Highlight 文本高亮

关键词高亮：把内容按关键词切成普通文本与命中段（`splitByKeywords`），命中段
渲染为 `<mark class="lh-highlight__mark">`；大小写归一匹配（默认）、重叠词
最长匹配、正则元字符转义（关键词按字面量）全在 `@lh-ui/share/core/highlight`
纯逻辑中完成，视觉零分叉。整段无命中时根节点加 `lh-highlight--plain` 修饰。

## 基础用法

<DemoBlock title="单关键词 / 多关键词高亮">
<div class="demo-row">
  <LhHighlight :content="content" keywords="跨端" />
  <LhHighlight :content="content" :keywords="['双血脉', '八仓齐发']" />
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

## 大小写敏感

默认大小写归一匹配（命中文本原样输出）；`caseSensitive` 打开后仅精确命中：

<DemoBlock title="大小写敏感">
<div class="demo-row">
  <LhHighlight content="LH-UI 跨端组件库 lh-ui" keywords="lh-ui" />
  <LhHighlight content="LH-UI 跨端组件库 lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## 内容截断

`maxLength > 0` 时先截断内容（追加 `…`）再切分，省略号位置稳定、不随关键词
分布漂移：

<DemoBlock title="maxLength 截断">
<div class="demo-row">
  <LhHighlight :content="content" keywords="跨端" :max-length="10" />
</div>
</DemoBlock>

## 自定义命中段样式

`highlightClass` / `highlightStyle` 透传到每个 `mark`：

<DemoBlock title="类名与内联样式">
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

`highlight` 插槽收到 `{ keyword, index, segment }`，自定义命中段渲染
（替换默认 mark 文本）：

<DemoBlock title="highlight 作用域插槽">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['双血脉', '八仓齐发']">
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

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 文本内容（必填） | `string` | — |
| keywords | 高亮关键词（单个或多个；同位置重叠取最长匹配） | `string \| string[]` | — |
| caseSensitive | 大小写敏感（默认大小写归一匹配） | `boolean` | `false` |
| highlightClass | 追加到 mark 的类名 | `string` | — |
| highlightStyle | mark 内联样式字符串 | `string` | — |
| maxLength | 内容最大长度（>0 截断追加 `…`，再切分） | `number` | — |
| highlightLabel | 无障碍名称（未传取内容前 40 字符摘要） | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### Highlight Slots

| 插槽名 | 说明 | 作用域参数 |
| --- | --- | --- |
| highlight | 自定义命中段渲染（替换默认 mark 文本） | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### 无障碍

根节点 `aria-label` 取 `highlightLabel` 或内容前 40 字符摘要；命中段为语义化
`<mark>` 元素。

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备'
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
