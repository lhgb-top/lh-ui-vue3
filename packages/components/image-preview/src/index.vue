<template>
  <Teleport to="body">
    <div
      :class="rootClasses"
      role="dialog"
      aria-modal="true"
      :aria-label="ariaLabel"
    >
      <template v-if="visible">
        <div
          class="lh-image-preview__overlay"
          @click="handleOverlayClick"
        ></div>
        <div
          ref="wrapperRef"
          class="lh-image-preview__wrapper"
          @pointerdown="handlePointerdown"
          @pointermove="handlePointermove"
          @pointerup="handlePointerup"
          @pointercancel="handlePointerup"
          @wheel="handleWheel"
        >
          <img
            v-if="current >= 0"
            ref="imageRef"
            class="lh-image-preview__image"
            :src="images[current]"
            :alt="images[current]"
            :style="imageStyle"
            draggable="false"
          />
        </div>
        <div
          v-if="showIndex"
          class="lh-image-preview__index"
        >{{ indexText }}</div>
        <button
          v-if="showClose"
          type="button"
          class="lh-image-preview__close"
          aria-label="关闭"
          @click="close"
        >✕</button>
        <button
          v-if="prevIndex >= 0"
          type="button"
          class="lh-image-preview__nav lh-image-preview__nav--prev"
          aria-label="上一张"
          @click="goPrev"
        >‹</button>
        <button
          v-if="nextIndex >= 0"
          type="button"
          class="lh-image-preview__nav lh-image-preview__nav--next"
          aria-label="下一张"
          @click="goNext"
        >›</button>
      </template>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  clampPan,
  clampScale,
  getImagePreviewAria,
  getImagePreviewClassNames,
  getImagePreviewIndexText,
  getNextIndex,
  getPrevIndex,
  isPreviewOpen,
  resolveImagePreviewIndex,
  resolveImagePreviewProps,
  LH_IMAGE_PREVIEW_CLOSED,
  LH_IMAGE_PREVIEW_DEFAULTS,
} from '@lh-ui/share/core/image-preview'
import type { LhImagePreviewProps } from './types'

defineOptions({ name: 'LhImagePreview' })

const props = withDefaults(defineProps<LhImagePreviewProps>(), {
  images: undefined,
  modelValue: undefined,
  loop: LH_IMAGE_PREVIEW_DEFAULTS.loop,
  showIndex: LH_IMAGE_PREVIEW_DEFAULTS.showIndex,
  swipeDuration: LH_IMAGE_PREVIEW_DEFAULTS.swipeDuration,
  closeOnPressOverlay: LH_IMAGE_PREVIEW_DEFAULTS.closeOnPressOverlay,
  showClose: LH_IMAGE_PREVIEW_DEFAULTS.showClose,
  minZoom: LH_IMAGE_PREVIEW_DEFAULTS.minZoom,
  maxZoom: LH_IMAGE_PREVIEW_DEFAULTS.maxZoom,
  label: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  'change': [index: number]
  'close': []
}>()

/** 契约归一（图片过滤 + 默认值）在 core 纯逻辑中完成 */
const resolved = computed(() => resolveImagePreviewProps(props))
const images = computed(() => resolved.value.images)

/**
 * 受控下标：v-model 优先同步；未绑定时（纯方法调用形态）由 open / close
 * 维护内部态，两者共用同一份 current，visible / 文案 / 翻页全单一来源。
 */
const current = ref(props.modelValue ?? LH_IMAGE_PREVIEW_CLOSED)
watch(
  () => props.modelValue,
  (value) => {
    current.value = value ?? LH_IMAGE_PREVIEW_CLOSED
  },
)

const visible = computed(() => isPreviewOpen(current.value, images.value.length))

// 图片列表收缩时止损：越界下标回退到末位，空列表自动回到关闭态（静默，不发射事件）
watch(
  () => images.value.length,
  (total) => {
    if (total <= 0) {
      current.value = LH_IMAGE_PREVIEW_CLOSED
      return
    }
    if (current.value >= total) current.value = total - 1
  },
)

const scale = ref(1)
const pan = ref({ x: 0, y: 0 })
/** 手势拖拽中关闭过渡动画，松手 / 切图后由 swipeDuration 接管回弹 */
const swiping = ref(false)
/** scale==1 时的水平滑动累计偏移（松手后用于翻页判定） */
const swipeOffset = ref(0)
/** 水平滑动翻页阈值 px */
const SWIPE_THRESHOLD = 50
/** 滚轮缩放因子 */
const WHEEL_FACTOR = 1.15

// 切图复位缩放 / 平移 / 滑动偏移
watch(current, () => {
  scale.value = 1
  pan.value = { x: 0, y: 0 }
  swipeOffset.value = 0
})

const wrapperRef = ref<HTMLElement>()
const imageRef = ref<HTMLImageElement>()

function imageSize(): { width: number; height: number } {
  const rect = imageRef.value?.getBoundingClientRect()
  return rect ? { width: rect.width, height: rect.height } : { width: 0, height: 0 }
}

function viewportSize(): { width: number; height: number } {
  const rect = wrapperRef.value?.getBoundingClientRect()
  return rect ? { width: rect.width, height: rect.height } : { width: 0, height: 0 }
}

const imageStyle = computed(() => {
  const tx = scale.value > 1 ? pan.value.x : swipeOffset.value
  const ty = scale.value > 1 ? pan.value.y : 0
  return {
    transform: `translate(${tx}px, ${ty}px) scale(${scale.value})`,
    transition: swiping.value ? 'none' : `transform ${props.swipeDuration}ms ease`,
  }
})

const rootClasses = computed(() =>
  getImagePreviewClassNames({ visible: visible.value }),
)
const indexText = computed(() =>
  getImagePreviewIndexText(current.value, images.value.length),
)
const ariaLabel = computed(() =>
  getImagePreviewAria(props.label, current.value, images.value.length),
)
const prevIndex = computed(() =>
  getPrevIndex(current.value, images.value.length, props.loop),
)
const nextIndex = computed(() =>
  getNextIndex(current.value, images.value.length, props.loop),
)

/** 切到目标下标（经 core 归一），实际变化时回写并抛 change */
function show(target: number): void {
  const total = images.value.length
  if (total <= 0) return
  const next = resolveImagePreviewIndex(target, total, props.loop)
  if (next === current.value) return
  current.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

function open(index = 0): void {
  show(index)
}

function close(): void {
  if (current.value === LH_IMAGE_PREVIEW_CLOSED) return
  current.value = LH_IMAGE_PREVIEW_CLOSED
  emit('update:modelValue', LH_IMAGE_PREVIEW_CLOSED)
  emit('close')
}

function goPrev(): void {
  const target = prevIndex.value
  if (target >= 0) show(target)
}

function goNext(): void {
  const target = nextIndex.value
  if (target >= 0) show(target)
}

function handleOverlayClick(): void {
  if (props.closeOnPressOverlay) close()
}

function handleWheel(event: WheelEvent): void {
  // 滚轮即缩放：阻止页面滚动，deltaY 上滚放大、下滚缩小
  event.preventDefault()
  const factor = event.deltaY < 0 ? WHEEL_FACTOR : 1 / WHEEL_FACTOR
  const next = clampScale(scale.value * factor, props.minZoom, props.maxZoom)
  scale.value = next
  if (next <= 1) {
    pan.value = { x: 0, y: 0 }
  } else {
    pan.value = clampPan(
      pan.value.x,
      pan.value.y,
      next,
      imageSize(),
      viewportSize(),
    )
  }
}

const drag = ref<{
  active: boolean
  startX: number
  startY: number
  panX: number
  panY: number
} | null>(null)

function handlePointerdown(event: PointerEvent): void {
  if (!visible.value) return
  // 鼠标辅键（右键等）不参与手势
  if (event.button > 0) return
  drag.value = {
    active: true,
    startX: event.clientX,
    startY: event.clientY,
    panX: pan.value.x,
    panY: pan.value.y,
  }
  swiping.value = true
  wrapperRef.value?.setPointerCapture?.(event.pointerId)
}

function handlePointermove(event: PointerEvent): void {
  if (!drag.value?.active) return
  const dx = event.clientX - drag.value.startX
  const dy = event.clientY - drag.value.startY
  if (scale.value > 1) {
    // 放大态：拖拽平移，边界由 clampPan 兜底
    pan.value = clampPan(
      drag.value.panX + dx,
      drag.value.panY + dy,
      scale.value,
      imageSize(),
      viewportSize(),
    )
  } else {
    // 原尺寸态：累计水平偏移，松手按阈值翻页
    swipeOffset.value = dx
  }
}

function handlePointerup(): void {
  if (!drag.value?.active) return
  drag.value.active = false
  drag.value = null
  swiping.value = false
  if (scale.value <= 1) {
    const offset = swipeOffset.value
    swipeOffset.value = 0
    if (offset > SWIPE_THRESHOLD) goPrev()
    else if (offset < -SWIPE_THRESHOLD) goNext()
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (!visible.value) return
  switch (event.key) {
    case 'ArrowLeft':
      event.preventDefault()
      goPrev()
      break
    case 'ArrowRight':
      event.preventDefault()
      goNext()
      break
    case 'Escape':
      event.preventDefault()
      close()
      break
  }
}

// 打开期间监听键盘（窗口级，焦点不在组件内也可操作）
// SSG 守卫：immediate 回调在服务端同步执行，window 未定义时跳过
watch(
  visible,
  (open) => {
    if (typeof window === 'undefined') return
    if (open) window.addEventListener('keydown', handleKeydown)
    else window.removeEventListener('keydown', handleKeydown)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') window.removeEventListener('keydown', handleKeydown)
})

defineExpose({ open, close })
</script>
