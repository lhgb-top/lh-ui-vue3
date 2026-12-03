# ActionSheet 動作面板

行動端底部動作選單：列表型 `items`（相鄰同 `group` 分組、停用項灰化、
`danger` 危險確認色）、頂部標題、取消按鈕。顯隱走受控 `modelValue`
（與 dialog 同口徑），遮罩與彈層堆疊重用本倉 overlay 體系
（多彈層堆疊時 Esc 僅關閉最上層、鎖定捲動、焦點圈）。

分組 / 停用 / 遮罩關閉判定與類別名稱全部來自
`@lh-ui/share/core/action-sheet` 的純函式；不傳 `cancelText` 時，取消
按鈕文案取自 locales。

## 基礎用法

`items` 為動作項（`name` 必填，`subname` 為次行說明）；點擊非停用項拋
`select`（項目參照 + 全域下標）並關閉：

<DemoBlock title="基礎用法">
  <LhButton @click="visible1 = true">開啟動作面板</LhButton>
  <LhActionSheet v-model="visible1" title="選擇操作" :items="baseItems" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible = ref(false)
const items = [
  { name: '拍一張', subname: '從相機拍攝' },
  { name: '從相簿選擇' },
]
</script>

<template>
  <!-- 基礎用法 -->
  <LhButton @click="visible = true">開啟動作面板</LhButton>
  <LhActionSheet v-model="visible" title="選擇操作" :items="items" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: '拍一張', subname: '從相機拍攝' },
        { name: '從相簿選擇' },
      ],
    }
  },
}
</script>

<template>
  <!-- 基礎用法 -->
  <LhButton @click="visible = true">開啟動作面板</LhButton>
  <LhActionSheet v-model="visible" title="選擇操作" :items="items" />
</template>
```

## 分組 / 停用 / 危險色

相鄰同 `group` 的項目分為一組（組間灰色分隔帶）；`disabled` 灰化且不
回應點擊；`color: 'danger'` 走危險色權杖，其他色值落在行內樣式：

<DemoBlock title="分組與危險操作">
  <LhButton @click="visible2 = true">刪除照片</LhButton>
  <LhActionSheet
    v-model="visible2"
    :items="groupItems"
    cancel-text="取消"
    @select="onSelect"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'
import type { LhActionSheetItem } from '@lh-ui/vue3'

const visible = ref(false)
const items: LhActionSheetItem[] = [
  { name: '設為桌布' },
  { name: '編輯標記', group: 'edit' },
  { name: '旋轉裁剪', group: 'edit' },
  { name: '刪除', color: 'danger' },
]

function onSelect(item: LhActionSheetItem, index: number) {
  console.log(item.name, index)
}
</script>

<template>
  <!-- 分組與危險操作 -->
  <LhButton @click="visible = true">刪除照片</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="取消" @select="onSelect" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: '設為桌布' },
        { name: '編輯標記', group: 'edit' },
        { name: '旋轉裁剪', group: 'edit' },
        { name: '刪除', color: 'danger' },
      ],
    }
  },
  methods: {
    onSelect(item, index) {
      console.log(item.name, index)
    },
  },
}
</script>

<template>
  <!-- 分組與危險操作 -->
  <LhButton @click="visible = true">刪除照片</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="取消" @select="onSelect" />
</template>
```

## 關閉行為

點擊遮罩（`closeOnClickMask`，預設 `true`）與按下 Esc（最上層實例）都
會關閉並拋 `update:modelValue`；取消按鈕點擊拋 `cancel`
（`cancelText` 傳空字串可隱藏）：

```vue
<!-- 點擊遮罩不關閉（僅項目 / 取消 / Esc 可關閉） -->
<LhActionSheet v-model="visible" :items="items" :close-on-click-mask="false" />

<!-- 隱藏取消按鈕 -->
<LhActionSheet v-model="visible" :items="items" cancel-text="" />
```

## API

### ActionSheet Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| modelValue | 顯隱（受控） | `boolean` | `false` |
| items | 動作項清單 | `LhActionSheetItem[]` | `() => []` |
| title | 頂部標題 | `string` | — |
| cancelText | 取消按鈕文案（明確空字串可隱藏；不傳時取 locales「取消」） | `string` | — |
| closeOnClickMask | 點擊遮罩關閉 | `boolean` | `true` |
| safeAreaInsetBottom | 底部安全區留白 | `boolean` | `true` |
| sx | sx 快速佈局屬性（作用於面板本體） | `LhSxProps` | — |

### ActionSheet Items

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| name | 顯示名稱 | `string` | — |
| subname | 二級說明（次行灰字） | `string` | — |
| disabled | 停用該項（灰化不可點擊） | `boolean` | `false` |
| color | 文字色（`'danger'` 走危險色權杖；其他值行內生效） | `string` | — |
| group | 分組 key（同 key 相鄰分為一組；不傳為預設組） | `string` | — |

### ActionSheet Events

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:modelValue | 顯隱變化 | `(value: boolean)` |
| select | 點擊非停用項時觸發（隨後面板關閉） | `(item: LhActionSheetItem, index: number)` |
| cancel | 點擊取消按鈕時觸發（隨後面板關閉） | — |

### 無障礙

- 面板根節點為 `role="dialog"` + `aria-modal="true"`，`aria-label` 取 `title` 或固定識別
- 開啟時焦點圈入面板、關閉後歸還焦點（與 dialog / drawer 同一焦點圈實作）
- 每項為真實的 `<button>`，停用項帶有 `disabled` 屬性

<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible1 = ref(false)
const baseItems = [
  { name: '拍一張', subname: '從相機拍攝' },
  { name: '從相簿選擇' },
]
const visible2 = ref(false)
const groupItems = [
  { name: '設為桌布' },
  { name: '編輯標記', group: 'edit' },
  { name: '旋轉裁剪', group: 'edit' },
  { name: '刪除', color: 'danger' },
]

function onSelect(item: { name: string }, index: number) {
  console.log(item.name, index)
}
</script>
