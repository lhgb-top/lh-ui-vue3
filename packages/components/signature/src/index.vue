<template>
  <div :class="rootClasses" :style="rootStyle" role="img" aria-label="签名画布">
    <canvas
      ref="canvasRef"
      class="lh-signature__canvas"
      @pointerdown="handlePointerdown"
      @pointermove="handlePointermove"
      @pointerup="handlePointerup"
      @pointercancel="handlePointerup"
    ></canvas>
    <div
      v-if="!hasInk"
      class="lh-signature__placeholder"
      aria-hidden="true"
    >请在此签名</div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import {
  drawSmoothSegment,
  drawStroke,
  dedupePoints,
  isCanvasBlank,
  isSnapshotEmpty,
  pushStroke,
  redrawSnapshot,
  toSignaturePoint,
  undoStroke,
  LH_SIGNATURE_DEFAULTS,
} from '@lh-ui/share/core/signature'
import type {
  LhSignaturePoint,
  LhSignatureSnapshot,
  LhSignatureStroke,
} from '@lh-ui/share/core/signature'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhSignatureProps } from './types'

defineOptions({ name: 'LhSignature' })

const props = withDefaults(defineProps<LhSignatureProps>(), {
  penColor: undefined,
  lineWidth: LH_SIGNATURE_DEFAULTS.lineWidth,
  backgroundColor: undefined,
  disabled: LH_SIGNATURE_DEFAULTS.disabled,
  guideline: LH_SIGNATURE_DEFAULTS.guideline,
  height: LH_SIGNATURE_DEFAULTS.height,
  eraser: LH_SIGNATURE_DEFAULTS.eraser,
  sx: undefined,
})

const emit = defineEmits<{
  'start': []
  'signing': [point: LhSignaturePoint]
  'end': []
}>()

/**
 * 默认笔色：canvas 无法解析 CSS var()，此处取令牌兜底深色的字面值
 * （与 --lh-text-primary 令牌回退色一致）
 */
const DEFAULT_PEN_COLOR = '#1D2129'

const canvasRef = ref<HTMLCanvasElement>()
let ctx: CanvasRenderingContext2D | null = null
/** 设备像素比：画布物理像素 = css 像素 × dpr，导出位图不糊 */
const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1

/** 笔迹快照（undo 栈）+ 平行的橡皮擦标记（该笔是否按擦除口径存储） */
const snapshot = ref<LhSignatureSnapshot>({ strokes: [] })
const strokeErasing: boolean[] = []

const hasInk = computed(() => !isSnapshotEmpty(snapshot.value))

const rootClasses = computed(() => [
  'lh-signature',
  ...(props.disabled ? ['lh-signature--disabled'] : []),
  ...(props.eraser ? ['lh-signature--eraser'] : []),
])

const rootStyle = computed(() => ({
  height: `${props.height}px`,
  ...sxToStyle(props.sx),
}))

const penColorResolved = computed(() => props.penColor ?? DEFAULT_PEN_COLOR)

function pointFromEvent(event: PointerEvent): LhSignaturePoint {
  const canvas = canvasRef.value
  if (!canvas) return { x: 0, y: 0 }
  const rect = canvas.getBoundingClientRect()
  // 物理像素 / css 像素换算：归一坐标直接对齐画布坐标系
  const scale = rect.width > 0 ? canvas.width / rect.width : 1
  return {
    ...toSignaturePoint(event.clientX, event.clientY, rect.left, rect.top, scale),
    t: typeof performance !== 'undefined' ? performance.now() : Date.now(),
  }
}

/** 橡皮笔迹重绘：设有 backgroundColor 时按背景色覆盖，否则 destination-out 擦透 */
function drawEraserStroke(context: CanvasRenderingContext2D, stroke: LhSignatureStroke): void {
  if (props.backgroundColor) {
    drawStroke(
      { ctx: context, lineWidth: props.lineWidth, color: props.backgroundColor },
      stroke,
    )
    return
  }
  const prev = context.globalCompositeOperation
  context.globalCompositeOperation = 'destination-out'
  drawStroke({ ctx: context, lineWidth: props.lineWidth }, stroke)
  context.globalCompositeOperation = prev
}

/** 快照 → 画布重绘：普通笔迹由 core 的 redrawSnapshot 统一承揽，橡皮笔迹单走擦除口径 */
function redraw(): void {
  const canvas = canvasRef.value
  const context = ctx
  if (!canvas || !context) return
  const inkStrokes = snapshot.value.strokes.filter((_, i) => !strokeErasing[i])
  const eraserStrokes = snapshot.value.strokes.filter((_, i) => strokeErasing[i])
  redrawSnapshot(context, canvas.width, canvas.height, { strokes: inkStrokes }, {
    lineWidth: props.lineWidth,
    color: penColorResolved.value,
    backgroundColor: props.backgroundColor,
    guideline: props.guideline,
  })
  for (const stroke of eraserStrokes) drawEraserStroke(context, stroke)
}

function setupCanvas(): void {
  const canvas = canvasRef.value
  if (!canvas) return
  const cssWidth = canvas.parentElement?.clientWidth ?? canvas.clientWidth ?? 0
  canvas.width = Math.max(Math.round(cssWidth * dpr), 1)
  canvas.height = Math.max(Math.round(props.height * dpr), 1)
  ctx = canvas.getContext('2d')
  redraw()
}

let drawing = false
let currentStroke: LhSignatureStroke | null = null
let prevPoint: LhSignaturePoint | null = null

function handlePointerdown(event: PointerEvent): void {
  if (props.disabled) return
  // 鼠标辅键（右键等）不参与绘制
  if (event.button > 0) return
  drawing = true
  const point = pointFromEvent(event)
  currentStroke = { points: [point] }
  prevPoint = point
  emit('start')
}

function handlePointermove(event: PointerEvent): void {
  if (!drawing || !prevPoint || !currentStroke) return
  const point = pointFromEvent(event)
  const context = ctx
  if (context) {
    if (props.eraser && !props.backgroundColor) {
      // 橡皮擦（无背景色）：destination-out 即时擦除
      const prev = context.globalCompositeOperation
      context.globalCompositeOperation = 'destination-out'
      drawSmoothSegment(
        { ctx: context, lineWidth: props.lineWidth },
        prevPoint,
        point,
      )
      context.globalCompositeOperation = prev
    } else {
      drawSmoothSegment(
        {
          ctx: context,
          lineWidth: props.lineWidth,
          color: props.eraser ? props.backgroundColor : penColorResolved.value,
        },
        prevPoint,
        point,
      )
    }
  }
  currentStroke.points.push(point)
  prevPoint = point
  emit('signing', point)
}

function handlePointerup(): void {
  if (!drawing) return
  drawing = false
  if (currentStroke && currentStroke.points.length > 0) {
    // 存储前抖动去重（dedupePoints），重绘口径与交互口径一致
    const stroke: LhSignatureStroke = { points: dedupePoints(currentStroke.points) }
    snapshot.value = pushStroke(snapshot.value, stroke)
    strokeErasing.push(props.eraser)
  }
  currentStroke = null
  prevPoint = null
  emit('end')
}

/** 十六进制背景色 → RGBA 参照（isCanvasBlank 的像素比对口径） */
function parseHexRgb(
  color: string | undefined,
): { r: number; g: number; b: number } | undefined {
  if (!color) return undefined
  const m = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color.trim())
  if (!m) return undefined
  return {
    r: Number.parseInt(m[1], 16),
    g: Number.parseInt(m[2], 16),
    b: Number.parseInt(m[3], 16),
  }
}

function toDataURL(type = 'image/png', quality?: number): string {
  return canvasRef.value?.toDataURL(type, quality) ?? ''
}

function clear(): void {
  snapshot.value = { strokes: [] }
  strokeErasing.length = 0
  redraw()
}

function undo(): void {
  if (isSnapshotEmpty(snapshot.value)) return
  snapshot.value = undoStroke(snapshot.value)
  strokeErasing.pop()
  redraw()
}

function isEmpty(): boolean {
  // 快照为第一口径：快照空时再以画布像素复核（橡皮擦可能把笔迹擦回空白）
  if (isSnapshotEmpty(snapshot.value)) {
    const canvas = canvasRef.value
    const context = ctx
    if (!canvas || !context) return true
    try {
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
      return isCanvasBlank(data, parseHexRgb(props.backgroundColor))
    } catch {
      // 无像素读取能力（如 jsdom 未设桩）时以快照口径兜底
      return true
    }
  }
  return false
}

defineExpose({ toDataURL, clear, undo, isEmpty })

onMounted(setupCanvas)

// 高度变化重建画布；背景 / 辅助线 / 笔色变化仅重绘
watch(
  () => props.height,
  () => setupCanvas(),
)
watch(
  () => [props.guideline, props.backgroundColor, props.penColor, props.lineWidth],
  () => redraw(),
)
</script>
