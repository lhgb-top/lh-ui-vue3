# Navbar 顶部导航栏

应用级顶部导航栏：中间标题 + 左右操作区（文字 / 图标可同显），支持
`fixed` 固定顶部与占位防塌陷。渲染判定（两侧是否渲染、类名、无障碍标签）
全部来自 `@lh-ui/share/core/navbar` 的纯函数，左侧按钮的读屏文案走
locales 的「返回」。

与 `Menu` 的边界：`Menu` 是页面内导航菜单（多级 / 垂直）；
`Navbar` 是移动应用式顶部栏（返回 + 标题 + 操作）。

## 基础用法

`title` 为中间标题（两侧用 `flex: 1` 居中，长文案自动省略）；`leftText` /
`rightText` 控制左右按钮，点击分别抛 `left-click` / `right-click`：

<DemoBlock title="基础用法">
  <LhNavbar title="订单详情" left-text="返回" right-text="更多" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基础用法 -->
  <LhNavbar title="订单详情" left-text="返回" right-text="更多" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 基础用法 -->
  <LhNavbar title="订单详情" left-text="返回" right-text="更多" />
</template>
```

## 图标按钮

`leftIcon` / `rightIcon` 传 `lh-icon` 图标名，与文字可同显（按钮内间距
由样式表 `--lh-spacing-xs` 控制）；不传文字时左侧按钮的读屏文案回退
locales 的「返回」：

<DemoBlock title="图标按钮">
  <LhNavbar title="消息" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 图标按钮 -->
  <LhNavbar title="消息" left-icon="arrow-left" right-icon="more" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 图标按钮 -->
  <LhNavbar title="消息" left-icon="arrow-left" right-icon="more" />
</template>
```

## 无分隔线与插槽

`bordered` 默认 `true`（底部分隔线随令牌），置 `false` 去除；
`title` / `left` / `right` 三槽覆盖 props：

<DemoBlock title="无分隔线与插槽">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">自定义左侧</span>
    </template>
    <template #title>自定义标题</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 无分隔线与插槽 -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>自定义左侧</span>
    </template>
    <template #title>自定义标题</template>
  </LhNavbar>
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 无分隔线与插槽 -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>自定义左侧</span>
    </template>
    <template #title>自定义标题</template>
  </LhNavbar>
</template>
```

## 固定顶部

`fixed` 固定到视口顶部（z-index 1000，低于弹层栈），`placeholder`
默认随 `fixed` 渲染等高占位块防内容塌陷：

```vue
<LhNavbar title="固定导航" fixed />
<!-- 等价于显式声明：fixed + placeholder -->
<LhNavbar title="固定导航" fixed :placeholder="true" />
```

## API

### Navbar Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 中间标题 | `string` | — |
| leftText | 左侧按钮文字（与 leftIcon 可同显） | `string` | — |
| leftIcon | 左侧图标名 | `string` | — |
| rightText | 右侧按钮文字（与 rightIcon 可同显） | `string` | — |
| rightIcon | 右侧图标名 | `string` | — |
| bordered | 底部分隔线 | `boolean` | `true` |
| fixed | 固定顶部 | `boolean` | `false` |
| placeholder | fixed 时占位防塌陷（默认同 fixed） | `boolean` | — |
| label | 无障碍可达名称（默认「lh-navbar」） | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### Navbar Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| left-click | 点击左侧按钮（返回语义） | `(event: MouseEvent)` |
| right-click | 点击右侧按钮（操作语义） | `(event: MouseEvent)` |

### Navbar Slots

| 插槽名 | 说明 |
| --- | --- |
| title | 中间标题（覆盖 title prop） |
| left | 左侧按钮内容（存在即渲染左侧区域，覆盖 leftText/leftIcon） |
| right | 右侧按钮内容（存在即渲染右侧区域，覆盖 rightText/rightIcon） |

### 无障碍

- 根节点为语义 `<nav>`，`aria-label` 默认固定标识、可由 `label` 覆盖
- 左右按钮为真实 `<button>`，左侧读屏文案 = `leftText` 或 locales「返回」
- 高度对齐原生 navbar 令牌（44px），`focus-visible` 描边可达

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
