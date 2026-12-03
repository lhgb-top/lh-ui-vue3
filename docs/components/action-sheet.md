# ActionSheet 动作面板

移动端底部动作菜单：列表型 `items`（相邻同 `group` 划组、禁用项置灰、
`danger` 危险确认色）、顶部标题、取消按钮。显隐走受控 `modelValue`
（同 dialog 口径），遮罩与弹层栈复用本仓 overlay 体系
（多弹层叠加时 Esc 只关栈顶、锁滚动、焦点圈）。

分组 / 禁用 / 遮罩关闭判定与类名全部来自 `@lh-ui/share/core/action-sheet`
的纯函数；不传 `cancelText` 时取消按钮文案取 locales。

## 基础用法

`items` 为动作项（`name` 必填，`subname` 为次行说明）；点击非禁用项抛
`select`（item 引用 + 全局下标）并关闭：

<DemoBlock title="基础用法">
  <LhButton @click="visible1 = true">打开动作面板</LhButton>
  <LhActionSheet v-model="visible1" title="选择操作" :items="baseItems" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible = ref(false)
const items = [
  { name: '拍一张', subname: '从相机拍摄' },
  { name: '从相册选择' },
]
</script>

<template>
  <!-- 基础用法 -->
  <LhButton @click="visible = true">打开动作面板</LhButton>
  <LhActionSheet v-model="visible" title="选择操作" :items="items" />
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
        { name: '拍一张', subname: '从相机拍摄' },
        { name: '从相册选择' },
      ],
    }
  },
}
</script>

<template>
  <!-- 基础用法 -->
  <LhButton @click="visible = true">打开动作面板</LhButton>
  <LhActionSheet v-model="visible" title="选择操作" :items="items" />
</template>
```

## 分组 / 禁用 / 危险色

相邻同 `group` 的项划为一组（组间灰色分隔带）；`disabled` 置灰且不响应
点击；`color: 'danger'` 走危险色令牌，其他色值落到行内样式：

<DemoBlock title="分组与危险操作">
  <LhButton @click="visible2 = true">删除照片</LhButton>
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
  { name: '设为壁纸' },
  { name: '编辑标记', group: 'edit' },
  { name: '旋转裁剪', group: 'edit' },
  { name: '删除', color: 'danger' },
]

function onSelect(item: LhActionSheetItem, index: number) {
  console.log(item.name, index)
}
</script>

<template>
  <!-- 分组与危险操作 -->
  <LhButton @click="visible = true">删除照片</LhButton>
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
        { name: '设为壁纸' },
        { name: '编辑标记', group: 'edit' },
        { name: '旋转裁剪', group: 'edit' },
        { name: '删除', color: 'danger' },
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
  <!-- 分组与危险操作 -->
  <LhButton @click="visible = true">删除照片</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="取消" @select="onSelect" />
</template>
```

## 关闭行为

点遮罩（`closeOnClickMask`，默认 `true`）与按 Esc（栈顶实例）都会关闭并抛
`update:modelValue`；取消按钮点击抛 `cancel`（`cancelText` 传空串隐藏）：

```vue
<!-- 点遮罩不关闭（仅项 / 取消 / Esc 可关） -->
<LhActionSheet v-model="visible" :items="items" :close-on-click-mask="false" />

<!-- 隐藏取消按钮 -->
<LhActionSheet v-model="visible" :items="items" cancel-text="" />
```

## API

### ActionSheet Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 显隐（受控） | `boolean` | `false` |
| items | 动作项列表 | `LhActionSheetItem[]` | `() => []` |
| title | 顶部标题 | `string` | — |
| cancelText | 取消按钮文案（显式空串隐藏；未传取 locales「取消」） | `string` | — |
| closeOnClickMask | 点遮罩关闭 | `boolean` | `true` |
| safeAreaInsetBottom | 底部安全区留白 | `boolean` | `true` |
| sx | sx 快速布局属性（作用在面板本体） | `LhSxProps` | — |

### ActionSheet Items

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| name | 展示名称 | `string` | — |
| subname | 二级说明（次行灰字） | `string` | — |
| disabled | 禁用该项（置灰不可点） | `boolean` | `false` |
| color | 文字色（`'danger'` 走危险色令牌；其他值行内生效） | `string` | — |
| group | 分组 key（同 key 相邻划分为一组；不传为默认组） | `string` | — |

### ActionSheet Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | 显隐变化 | `(value: boolean)` |
| select | 点击非禁用项时触发（随后面板关闭） | `(item: LhActionSheetItem, index: number)` |
| cancel | 点击取消按钮时触发（随后面板关闭） | — |

### 无障碍

- 面板根节点 `role="dialog"` + `aria-modal="true"`，`aria-label` 取 `title` 或固定标识
- 打开时焦点圈入面板、关闭后归还焦点（与 dialog / drawer 同一焦点圈实现）
- 每项为真实 `<button>`，禁用项带 `disabled` 属性

<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible1 = ref(false)
const baseItems = [
  { name: '拍一张', subname: '从相机拍摄' },
  { name: '从相册选择' },
]
const visible2 = ref(false)
const groupItems = [
  { name: '设为壁纸' },
  { name: '编辑标记', group: 'edit' },
  { name: '旋转裁剪', group: 'edit' },
  { name: '删除', color: 'danger' },
]

function onSelect(item: { name: string }, index: number) {
  console.log(item.name, index)
}
</script>
