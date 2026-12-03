# Qrcode 二维码

二维码组件（web 端 SVG 形态）：文本经 `@lh-ui/share/core/qrcode` 的自研纯 JS
编码器生成模块矩阵（`encodeQrcode`），再由 `qrcodeToSvgPath` 转成深色模块 path
串渲染进 `<svg>`。**编码器为自研纯 JS，零第三方依赖，v1-40 全支持**（字节模式、
UTF-8 中文、四档纠错、自动掩码择优）。支持纠错级别、版本与静默区透传，
颜色 / 尺寸自定义；空 `value` 与超容量文本降级为空态（不渲染 svg，`console.warn`
记录），绝不让编码错误冒泡到渲染层。

与 `Watermark` 的边界：`Watermark` 是给页面打水印（qr 水印是其子能力）；
`Qrcode` 是独立的纯展示二维码组件，无事件无插槽，只消费 props。

## 基础用法

`value` 为编码文本（UTF-8，支持中文）；`size` 控制渲染像素尺寸（默认 120，
viewBox 跟随模块数 + 静默区等比缩放，任意尺寸不失真）：

<DemoBlock title="基础用法">
<div class="demo-row">
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
</script>

<template>
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</template>
```

## 纠错级别

`level` 四档（`L` 7% / `M` 15% / `Q` 25% / `H` 30% 容错），级别越高相同文本的
矩阵越密；扫码场景建议 `M`（默认），海报 / 包装等易污损场景建议 `H`：

<DemoBlock title="纠错级别">
<div class="demo-row">
  <LhQrcode :value="text" level="L" />
  <LhQrcode :value="text" level="M" />
  <LhQrcode :value="text" level="Q" />
  <LhQrcode :value="text" level="H" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" level="H" />
```

`version`（1-40，默认 0 = 自动选最小可容纳版本）与 `margin`（静默区模块数，
默认 4，扫码识别的下限）可直接透传给编码器；包围式排版建议保持 4 以上。

## 自定义颜色与尺寸

`color` 覆盖模块前景色（未传走 `--lh-text-primary` 令牌 / 默认深色），
`bgColor` 绘制背景 rect（未传为透明、走样式表 `--lh-bg-color` 令牌）：

<DemoBlock title="颜色与尺寸">
<div class="demo-row">
  <LhQrcode :value="text" color="#2B4C7C" :size="140" />
  <LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
  <LhQrcode :value="text" :size="140" :margin="2" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" color="#2B4C7C" :size="140" />
<LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
```

## API

### Qrcode Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 编码文本（UTF-8 支持中文；空值渲染空态） | `string` | `''` |
| level | 纠错级别（L 7% / M 15% / Q 25% / H 30% 容错） | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | 版本 1-40；0 = 自动选最小可容纳版本 | `number` | `0` |
| margin | 静默区模块数（默认 4，spec 最小值） | `number` | `4` |
| color | 模块前景色（未传走 lh-qrcode 令牌 / 默认深色） | `string` | — |
| bgColor | 背景色（未传不绘制背景 rect，走样式表令牌） | `string` | — |
| size | 渲染像素尺寸 | `number` | `120` |
| label | 无障碍可达名称 | `string` | — |
| sx | sx 快速布局属性 | `LhSxProps` | — |

### 无障碍

- 根节点为 `role="img"`，可达名称默认「二维码」，可由 `label` 覆盖
- 空态（空 `value` / 超容量降级）不渲染 svg，DOM 中无残留节点
- 编码失败时 `console.warn` 记录并降级为空态，不抛错

**编码器为自研纯 JS，零第三方依赖，v1-40 全支持。**

<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 640px;
}
</style>
