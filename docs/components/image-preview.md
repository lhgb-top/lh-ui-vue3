# ImagePreview 图片预览

全屏图片预览组件（web 端自绘形态）：根节点 `Teleport` 到 `body` 的悬影遮罩，
下标走 `v-model` 受控（`-1` / 不传 = 关闭），支持循环翻页、下标指示、滚轮缩放、
放大态拖拽平移、原尺寸态水平滑动翻页与键盘操作。下标换算、缩放钳制、平移边界、
文案与无障碍标签全部由 `@lh-ui/share/core/image-preview` 纯逻辑换算
（`resolveImagePreviewIndex` / `clampScale` / `clampPan` / `getImagePreviewIndexText`），
本组件只写响应式胶水与手势绑定。

与 `Image` 组件内嵌 viewer 的边界：`Image` 的 `preview` + `preview-src-list`
是「点图即看」的轻量内嵌形态（工具栏按钮缩放 / 旋转，无 `v-model` 下标）；
`ImagePreview` 是独立的受控预览层，自己持有图片列表与当前下标，适合列表 /
瀑布流等「图不渲染在页面上」的场景。两者互不依赖，可按场景择用，也可以把
`Image` 的预览入口替换为 `ImagePreview`（自行接管 `@click` 与 `images`）。

## 基础用法

两种驱动形态：`v-model` 绑定下标（外部状态控制开合），或拿 `ref` 调用
`open()` / `close()`（组件内部态兜底，未绑定时同样可用）。

<DemoBlock title="受控下标">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">打开第一张</LhButton>
  <LhButton size="small" @click="index = 2">打开第三张</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / 不传 = 关闭；>= 0 为当前下标
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">打开第一张</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="方法调用">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">方法 open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">方法 open(2)</LhButton>
</div>
<LhImagePreview ref="preview" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="preview?.open(0)">方法 open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## 手势与键盘

- **滚轮缩放**：在图片上滚动滚轮即缩放（无需 Ctrl 组合键），范围
  `minZoom`–`maxZoom`（默认 1–3），由 `clampScale` 钳制
- **拖拽平移**：`scale > 1` 时按住拖动平移图片，边界由 `clampPan` 兜底
  （不露出黑边）；松手后按 `swipeDuration` 回弹
- **水平滑动翻页**：`scale == 1` 时左右滑动超过 50px 切换上 / 下一张，
  窄屏（≤768px）下桌面翻页按钮自动隐藏，手势接管
- **键盘**：打开期间 `←` / `→` 翻页、`Escape` 关闭（窗口级监听，焦点不在
  组件内也可操作）
- 点击遮罩关闭可由 `closeOnPressOverlay` 关闭

<DemoBlock title="循环与非循环">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">打开（循环）</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">打开（非循环）</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## API

### ImagePreview Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| images | 图片地址列表（空值自动过滤） | `string[]` | — |
| modelValue | 当前下标（受控；-1 或不传 = 关闭） | `number` | — |
| loop | 循环翻页（默认 true） | `boolean` | `true` |
| showIndex | 展示下标指示（默认 true） | `boolean` | `true` |
| swipeDuration | 滑动动画时长 ms（默认 300） | `number` | `300` |
| closeOnPressOverlay | 点击遮罩关闭（默认 true） | `boolean` | `true` |
| showClose | 桌面端展示关闭按钮（默认 true） | `boolean` | `true` |
| minZoom | 缩放下限（默认 1） | `number` | `1` |
| maxZoom | 缩放上限（默认 3） | `number` | `3` |
| label | 无障碍可达名称（默认「图片预览 第 i / N 张」） | `string` | — |

### ImagePreview Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | 当前下标回写（含关闭态 `-1`） | `(index: number)` |
| change | 用户交互切换下标时触发（打开 / 上一张 / 下一张 / 滑动 / 键盘） | `(index: number)` |
| close | 关闭时触发 | — |

### ImagePreview 方法

通过 `ref` 可以调用组件暴露的方法：

| 方法名 | 说明 | 参数 |
| --- | --- | --- |
| open | 打开预览（下标经 core 归一：loop 取模回绕、非 loop 钳到边界；默认 0） | `(index?: number)` |
| close | 关闭预览（下标置 `-1` 并抛 `close`） | — |

### 无障碍

- 根节点为 `role="dialog"` + `aria-modal="true"`，可达名称默认
  「图片预览 第 i / N 张」，可由 `label` 覆盖
- 关闭与翻页按钮全部带 `aria-label`（关闭 / 上一张 / 下一张）
- 键盘可达：`←` / `→` 翻页、`Escape` 关闭，无需聚焦组件内部
- 关闭态不渲染图片（`v-if`），DOM 中无残留媒体节点

<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const index = ref(-1)
const loopIndex = ref(-1)
const noloopIndex = ref(-1)
const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}
</style>
