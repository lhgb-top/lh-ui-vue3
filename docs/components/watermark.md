# Watermark 水印

水印：单元 tile 由 canvas 离屏生成 dataURL 后以背景图平铺，覆盖在受保护
内容之上（`pointer-events:none` + 防选中）。文字与图片两种模式；H5 端带
MutationObserver 防篡改自愈。tile 平铺换算（`computeWatermarkTile`）与
渲染判定全部消费 `@lh-ui/share/core/watermark` 纯逻辑。

## 基础用法

<DemoBlock title="文字水印（多行以 \\n 分隔）">
<div class="demo-row">
  <LhWatermark content="lh-ui 家族\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>受保护的内容：拖入图片、文本或任何业务区块。</p>
      <p class="demo-note">水印叠加在本区域之上，不阻断交互。</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="lh-ui 家族" :font-size="16" :gap-x="120">
    <div>受保护的内容</div>
  </LhWatermark>
</script>
```

## 图片水印与全屏

`image` 优先于 `content`；`fullscreen` 覆盖视口（fixed 定位）：

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## API

### Watermark Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 水印文字（多行以 `\n` 分隔）；image 未传时生效 | `string` | — |
| image | 水印图片地址；传入时优先于 content | `string` | — |
| opacity | 整体不透明度（0-1） | `number` | `0.15` |
| rotate | 单元 tile 旋转角度 | `number` | `-22` |
| gapX | 水平间距 px | `number` | `100` |
| gapY | 垂直间距 px（未传取 gapX） | `number` | — |
| fontSize | 文字字号 px（未传取 watermark.fontSize 令牌） | `number` | `14` |
| fontColor | 文字颜色（未传取 color.text.primary 令牌） | `string` | — |
| zIndex | 水印层层级（未传取 zIndex.normal） | `number` | `100` |
| fullscreen | true 全屏覆盖；false 绝对定位于最近定位父级 | `boolean` | `false` |
| disabled | 关闭水印（不渲染水印层） | `boolean` | `false` |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### Watermark Slots

| 名称 | 说明 |
| --- | --- |
| default | 受保护内容（水印叠加其上） |

### 无障碍

水印层 `aria-hidden="true"`；根节点 `aria-label="水印"`。

<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<style scoped>
.watermark-demo-content {
  min-height: 140px;
  padding: 16px;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  background: #fff;
}
</style>
