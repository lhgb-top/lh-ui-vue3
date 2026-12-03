# FloatingPanel 懸浮面板

fixed 底部懸浮面板：錨點（`anchors`）支援數值 px 與 `'百分比'` 字串
（按視區高度換算），頭部 / 內容區（`contentDraggable`）拖曳跟手
（`computeDragHeight` + `--dragging` 關過渡），鬆手按最近錨點吸附
（`resolveSnapIndex`）。檔位下標支援受控 `modelValue`，非受控時內部態回退。

## 基礎用法

預設錨點 `[60, '40%']`（40% 按視區高度換算），拖曳把手在最低與最高檔
之間吸附：

<DemoBlock title="基礎懸浮面板">
<LhFloatingPanel>
  <div class="panel-body">面板內容：往上拖可展開到 40% 視區高度</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// 非受控：檔位由元件內部維護，change 回呼拿檔位下標
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>面板内容</div>
  </LhFloatingPanel>
</template>
```

## 受控檔位（v-model）

傳入 `modelValue` 即受控：拖曳鬆手只拋 `update:modelValue` / `change`，
檔位由使用方控制；使用方不更新則面板回彈到當前檔位：

<DemoBlock title="受控檔位">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">當前第 2 檔（40% 視區高度）</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## 自訂錨點

數值與百分比可混用，內部自動換算 + 升序 + 去重：

<DemoBlock title="自訂錨點">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">三檔錨點：80px / 30% / 70% 視區高度</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## 頭部插槽與配置項

`header` 插槽覆寫預設把手（拖曳手勢仍在頭部生效）；`contentDraggable=false`
時僅頭部可拖、內容區正常捲動；`safeAreaInsetBottom=false` 去掉底部安全區
留白；`disabled` 停用拖曳：

<DemoBlock title="自訂頭部">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">拖我展開</div>
  </template>
  <div class="panel-body">僅頭部可拖（content-draggable=false）</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">拖我展开</div>
  </template>
  <div>内容</div>
</LhFloatingPanel>
```

## API

### FloatingPanel Props

| 屬性 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| anchors | 吸附高度陣列（數值 px 或 '百分比' 字串，自動換算 / 升序 / 去重） | `(number \| string)[]` | `[60, '40%']` |
| modelValue | 當前吸附檔位下標（受控；不傳走內部態） | `number` | — |
| contentDraggable | 內容區可拖曳（false 時僅頭部拖曳） | `boolean` | `true` |
| safeAreaInsetBottom | 底部安全區留白（加 `--safe-area` 修飾） | `boolean` | `true` |
| disabled | 停用拖曳 | `boolean` | `false` |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### FloatingPanel Events

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:modelValue | 吸附檔位變化（v-model 掛鉤） | `(index: number)` |
| change | 鬆手吸附後檔位變化 | `(anchorIndex: number)` |
| heightChange | 面板高度變化（拖曳跟手 + 吸附兩口徑） | `(height: number)` |

### FloatingPanel Slots

| 插槽名 | 說明 | 作用域參數 |
| --- | --- | --- |
| header | 拖曳把手區（預設算繪 `__handle` 指示條，拖曳手勢始終繫結在頭部） | — |
| default | 面板內容 | — |

### 無障礙

根節點 `aria-label` 由 `getFloatingPanelAria` 生成（自訂優先，否則
「懸浮面板 第 i / N 檔」）；`disabled` 時加 `--disabled` 修飾切斷指標事件。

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
