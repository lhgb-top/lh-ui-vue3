# Tabbar 底部标签栏

应用级底部导航：激活项下标（受控 `modelValue`，非受控内部态回退）、
图标 / 激活图标、角标（数字溢出 `99+` / 圆点）。不集成路由
（DEV-F1 先例：只抛 `select` + `update:modelValue`，导航由使用方接线）。

激活态换算（越界钳制）、角标格式化、类名与无障碍标签全部来自
`@lh-ui/share/core/tabbar` 的纯函数。

## 基础用法

`items` 为标签项（`text` 必填，`icon` / `activeIcon` 可选）。演示页用
`:fixed="false"` 内嵌展示，移动应用场景默认 `fixed` 固定视口底部：

<DemoBlock title="基础用法">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: '首页', icon: 'home' },
  { text: '发现', icon: 'search' },
  { text: '我的', icon: 'user' },
]
</script>

<template>
  <!-- 基础用法 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: '首页', icon: 'home' },
        { text: '发现', icon: 'search' },
        { text: '我的', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- 基础用法 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

切换时组件抛 `update:modelValue`（新下标）与 `select`（激活项下标，
与五端契约一致）；`v-model` 绑定即受控，不绑定时内部态回退：

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## 角标与禁用

`badge` 为数字（`>99` 显示 `99+`）或 `true`（圆点）；`dot` 为圆点提示，
与 `badge` 同传时 `badge` 优先；`disabled` 置灰该项且点击不生效：
<DemoBlock title="角标与禁用">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: '消息', icon: 'message', badge: 5 },
  { text: '待办', icon: 'task', badge: 120 },
  { text: '动态', icon: 'star', dot: true },
  { text: '我的', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- 角标与禁用 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: '消息', icon: 'message', badge: 5 },
        { text: '待办', icon: 'task', badge: 120 },
        { text: '动态', icon: 'star', dot: true },
        { text: '我的', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- 角标与禁用 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## 固定底部与安全区

`fixed`（默认 `true`）固定视口底部，z-index 1050（高于 navbar、低于
弹层栈）；`placeholder`（默认 `true`）渲染等高占位块防内容塌陷；
`safe-areaInsetBottom`（默认 `true`）在刘海屏底部追加安全区留白：

```vue
<LhTabbar :items="items" v-model="active" />
<!-- 等价于默认：fixed + placeholder + safe-area-inset-bottom 全开 -->
```

## API

### Tabbar Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| modelValue | 激活项下标（受控；不传时内部态回退） | `number` | — |
| items | 标签项列表 | `LhTabbarItem[]` | `() => []` |
| fixed | 固定底部 | `boolean` | `true` |
| placeholder | fixed 时占位防塌陷 | `boolean` | `true` |
| safeAreaInsetBottom | 底部安全区留白 | `boolean` | `true` |
| label | 无障碍可达名称（默认「lh-tabbar」） | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### Tabbar Items

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| text | 标签文案 | `string` | — |
| icon | 图标名 | `string` | — |
| activeIcon | 激活态图标名（不传则用 icon） | `string` | — |
| dot | 圆点提示（与 badge 互斥：badge 优先） | `boolean` | `false` |
| badge | 数字角标（>99 显示 99+；true 画圆点） | `number \| true` | — |
| disabled | 禁用该项 | `boolean` | `false` |

### Tabbar Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | 激活下标变化 | `(index: number)` |
| select | 点击非禁用项时触发 | `(index: number)` |

### 无障碍

- 每项为真实 `<button>`，`aria-label` 默认「{text}，第 {n} 项」，激活项追加「当前」
- 激活项带 `aria-current="true"`，禁用项 `disabled` 属性切断点击
- 越界 `modelValue` 自动钳制到合法区间（core 的 clampTabbarIndex）

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: '首页', icon: 'home' },
  { text: '发现', icon: 'search' },
  { text: '我的', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: '消息', icon: 'message', badge: 5 },
  { text: '待办', icon: 'task', badge: 120 },
  { text: '动态', icon: 'star', dot: true },
  { text: '我的', icon: 'user', disabled: true },
]
</script>
