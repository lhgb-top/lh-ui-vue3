<template>
  <div :class="rootClasses" :style="sxStyle" :aria-label="ariaLabel">
    <slot></slot>
    <div
      v-if="renderLayer"
      ref="layerRef"
      :class="layerClasses"
      :style="layerStyle"
      aria-hidden="true"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  computeWatermarkTile,
  estimateWatermarkTextSize,
  getWatermarkAria,
  getWatermarkFont,
  getWatermarkLayerClassNames,
  getWatermarkLayerStyle,
  getWatermarkClassNames,
  LH_WATERMARK_DEFAULTS,
  splitWatermarkLines,
} from '@lh-ui/share/core/watermark'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhWatermarkProps } from './types'

defineOptions({ name: 'LhWatermark' })

const props = withDefaults(defineProps<LhWatermarkProps>(), {
  content: undefined,
  image: undefined,
  opacity: LH_WATERMARK_DEFAULTS.opacity,
  rotate: LH_WATERMARK_DEFAULTS.rotate,
  gapX: LH_WATERMARK_DEFAULTS.gapX,
  gapY: undefined,
  fontSize: undefined,
  fontColor: undefined,
  zIndex: undefined,
  fullscreen: LH_WATERMARK_DEFAULTS.fullscreen,
  disabled: LH_WATERMARK_DEFAULTS.disabled,
  sx: undefined,
})

const layerRef = ref<HTMLDivElement | null>(null)
const templateUrl = ref<string | null>(null)

const renderLayer = computed(
  () =>
    !props.disabled &&
    (Boolean(props.image) || splitWatermarkLines(props.content).length > 0),
)
const rootClasses = computed(() =>
  getWatermarkClassNames({ fullscreen: props.fullscreen, disabled: props.disabled }),
)
const layerClasses = computed(() => getWatermarkLayerClassNames())
const sxStyle = computed(() => sxToStyle(props.sx))
const ariaLabel = computed(() => getWatermarkAria())

const gapY = computed(() => props.gapY ?? props.gapX)
const fontSize = computed(() => props.fontSize ?? 14)

/** 离屏 canvas 生成单元 tile dataURL（image 优先于 content） */
function generateTileUrl(): string | null {
  if (typeof document === 'undefined') return null
  const size = estimateWatermarkTextSize(
    splitWatermarkLines(props.content),
    fontSize.value,
  )
  const tile = computeWatermarkTile({
    size,
    gapX: props.gapX,
    gapY: gapY.value,
  })
  const canvas = document.createElement('canvas')
  canvas.width = tile.width
  canvas.height = tile.height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.font = getWatermarkFont(fontSize.value)
  ctx.fillStyle = props.fontColor ?? 'rgba(0, 0, 0, 1)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const cx = tile.width / 2
  const cy = tile.height / 2
  ctx.translate(cx, cy)
  ctx.rotate((props.rotate * Math.PI) / 180)

  if (props.image) {
    // 图片模式：异步加载后绘制并回写 url
    const img = new Image()
    img.onload = () => {
      ctx.drawImage(img, -size.width / 2, -size.height / 2, size.width, size.height)
      templateUrl.value = canvas.toDataURL('image/png')
    }
    img.src = props.image
    return null
  }

  const lines = splitWatermarkLines(props.content)
  const lineHeight = fontSize.value * 1.5
  const startY = -((lines.length - 1) * lineHeight) / 2
  lines.forEach((line, i) => {
    ctx.fillText(line, 0, startY + i * lineHeight)
  })
  return canvas.toDataURL('image/png')
}

const layerStyle = computed(() =>
  getWatermarkLayerStyle({
    url: templateUrl.value,
    tile: computeWatermarkTile({
      size: estimateWatermarkTextSize(
        splitWatermarkLines(props.content),
        fontSize.value,
      ),
      gapX: props.gapX,
      gapY: gapY.value,
    }),
    opacity: props.opacity,
    zIndex: props.zIndex ?? 100,
  }),
)

/** H5 防篡改自愈：水印层样式被改时写回（MutationObserver；重入守卫防循环） */
let observer: MutationObserver | null = null
let restoring = false

function setupObserver(): void {
  if (typeof MutationObserver === 'undefined') return
  const layer = layerRef.value
  if (!layer) return
  teardownObserver()
  observer = new MutationObserver((records) => {
    if (restoring || !layer.isConnected) return
    if (!records.some((r) => r.type === 'attributes' && r.target === layer)) return
    restoring = true
    Object.entries(layerStyle.value).forEach(([key, value]) => {
      layer.style.setProperty(key, value)
    })
    restoring = false
  })
  observer.observe(layer.parentElement ?? document.body, {
    childList: true,
    subtree: false,
  })
  observer.observe(layer, { attributes: true, attributeFilter: ['style'] })
}

function teardownObserver(): void {
  observer?.disconnect()
  observer = null
}

function refresh(): void {
  templateUrl.value = generateTileUrl()
  nextTick(setupObserver)
}

onMounted(refresh)

watch(
  () => [
    props.content,
    props.image,
    props.opacity,
    props.rotate,
    props.gapX,
    props.gapY,
    props.fontSize,
    props.fontColor,
    props.zIndex,
    props.fullscreen,
    props.disabled,
  ],
  refresh,
)

onBeforeUnmount(teardownObserver)

defineExpose({ refresh })
</script>
