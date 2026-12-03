# NoticeBar 公告栏

跑马灯公告播报：滚动几何（多行拆分、溢出判定、速率换算时长、无缝循环
复制份数）全部来自 `@lh-ui/share/core/notice-bar` 的纯函数，渲染层
web 优先 CSS animation（`@keyframes` 平移 -50% 无缝循环），不支持
CSS animation 的环境自动退回 rAF 驱动。

## 基础用法

`text` 为播报文案（内容溢出容器才滚动，未溢出静态居左）；`mode="none"`
强制静止：

<DemoBlock title="基础用法">
  <LhNoticeBar text="春节假期（1 月 28 日 - 2 月 4 日）期间，客服将于 9:00-18:00 值守，发货顺延至节后第一个工作日。" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基础用法 -->
  <LhNoticeBar text="春节假期期间客服 9:00-18:00 值守，发货顺延至节后。" />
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
  <!-- 基础用法 -->
  <LhNoticeBar text="春节假期期间客服 9:00-18:00 值守，发货顺延至节后。" />
</template>
```

## 多行播报与速率

文案以 `\n` 分隔多行时逐条滚动：每完成一个循环抛 `replay` 并切到下一条
（空行自动过滤）；`speed` 为滚动速率（px/s，默认 60），`delay` 为首播
延迟（ms，默认 1000）：

<DemoBlock title="多行与速率">
  <LhNoticeBar
    text="第一条：会员日全场八折\n第二条：新人首单立减 30 元\n第三条：App 下单额外积分"
    :speed="80"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 多行与速率 -->
  <LhNoticeBar
    text="第一条：会员日全场八折\n第二条：新人首单立减 30 元\n第三条：App 下单额外积分"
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
  <!-- 多行与速率 -->
  <LhNoticeBar
    text="第一条：会员日全场八折\n第二条：新人首单立减 30 元\n第三条：App 下单额外积分"
    :speed="80"
  />
</template>
```

## 图标与关闭

`leftIcon` 传 `lh-icon` 图标名（通告图标）；`closeable` 渲染右侧关闭按钮，
点击抛 `close` 并整体卸载（文案变化后重新展示）：

<DemoBlock title="图标与关闭">
  <LhNoticeBar text="本站已通过 ICP 备案，详情见页脚。" left-icon="notification" closeable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 图标与关闭 -->
  <LhNoticeBar text="本站已通过 ICP 备案，详情见页脚。" left-icon="notification" closeable />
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
  <!-- 图标与关闭 -->
  <LhNoticeBar text="本站已通过 ICP 备案，详情见页脚。" left-icon="notification" closeable />
</template>
```

## API

### NoticeBar Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| text | 播报文案（`\n` 分隔多行时逐条滚动） | `string` | — |
| mode | 播报模式（`roll` 跑马灯 / `none` 静止） | `'roll' \| 'none'` | `'roll'` |
| speed | 滚动速率（px/s） | `number` | `60` |
| delay | 首次播放延迟（ms） | `number` | `1000` |
| closeable | 右侧关闭按钮 | `boolean` | `false` |
| leftIcon | 左侧通告图标名 | `string` | — |
| label | 无障碍可达名称（默认「lh-notice-bar」） | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### NoticeBar Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| close | 点击关闭按钮（组件自行隐藏） | — |
| replay | 每完成一个滚动循环；多行文案同时切到下一条 | — |

### 无障碍

- 根节点 `aria-label` 默认固定标识、可由 `label` 覆盖；播报文案本身即读屏内容
- 关闭按钮为真实 `<button>`，`aria-label` 走 locales 的「关闭」
- 未溢出（内容宽度 ≤ 容器）时不滚动，避免无意义动画

<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>
