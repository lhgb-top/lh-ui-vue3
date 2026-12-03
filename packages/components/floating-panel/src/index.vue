<template>
  <div :class="rootClasses" :style="panelStyle" :aria-label="ariaLabel">
    <div
      class="lh-floating-panel__header"
      @pointerdown="handlePointerdown"
      @pointermove="handlePointermove"
      @pointerup="handlePointerup"
      @pointercancel="handlePointerup"
    >
      <slot name="header">
        <div class="lh-floating-panel__handle"></div>
      </slot>
    </div>
    <div
      class="lh-floating-panel__content"
      @pointerdown="handleContentPointerdown"
      @pointermove="handlePointermove"
      @pointerup="handlePointerup"
      @pointercancel="handlePointerup"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  anchorHeightAt,
  computeDragHeight,
  getContentDraggableClass,
  getFloatingPanelAria,
  getFloatingPanelClassNames,
  normalizeAnchors,
  resolveFloatingPanelProps,
  resolveSnapIndex,
  LH_FLOATING_PANEL_DEFAULTS,
} from '@lh-ui/share/core/floating-panel'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhFloatingPanelProps } from './types'

defineOptions({ name: 'LhFloatingPanel' })

const props = withDefaults(defineProps<LhFloatingPanelProps>(), {
  anchors: () => LH_FLOATING_PANEL_DEFAULTS.anchors,
  modelValue: undefined,
  contentDraggable: LH_FLOATING_PANEL_DEFAULTS.contentDraggable,
  safeAreaInsetBottom: LH_FLOATING_PANEL_DEFAULTS.safeAreaInsetBottom,
  disabled: LH_FLOATING_PANEL_DEFAULTS.disabled,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [index: number]
  'change': [anchorIndex: number]
  'heightChange': [height: number]
}>()

/** 契约归一（默认值）在 core 纯逻辑中完成 */
const resolved = computed(() => resolveFloatingPanelProps(props))

/** 视口高度：百分比锚点换算基准，resize 时同步 */
const viewportHeight = ref(typeof window !== 'undefined' ? window.innerHeight : 0)
function handleResize(): void {
  if (typeof window !== 'undefined') viewportHeight.value = window.innerHeight
}

const anchors = computed(() => normalizeAnchors(props.anchors, viewportHeight.value))
const pxAnchors = computed(() => anchors.value.px)

const isControlled = computed(() => typeof props.modelValue === 'number')

/** 内部档位（非受控回退）；受控时仅作回退缓存，实际档位取 modelValue */
const innerIndex = ref(
  typeof props.modelValue === 'number'
    ? Math.min(
        Math.max(props.modelValue, 0),
        Math.max(pxAnchors.value.length - 1, 0),
      )
    : 0,
)
watch(
  () => props.modelValue,
  (value) => {
    if (typeof value === 'number') innerIndex.value = value
  },
)

const currentIndex = computed(() => {
  if (isControlled.value) {
    const total = pxAnchors.value.length
    return total > 0
      ? Math.min(Math.max(props.modelValue as number, 0), total - 1)
      : 0
  }
  return innerIndex.value
})

const drag = ref<{ startY: number; startHeight: number } | null>(null)
/** 拖拽中的跟手高度（null = 回到吸附档位高度） */
const dragHeight = ref<number | null>(null)

const panelHeight = computed(() =>
  dragHeight.value ?? anchorHeightAt(currentIndex.value, pxAnchors.value),
)

const panelStyle = computed(() => ({
  height: `${panelHeight.value}px`,
  ...sxToStyle(props.sx),
}))

const rootClasses = computed(() => [
  ...getFloatingPanelClassNames({ disabled: resolved.value.disabled }),
  ...(resolved.value.contentDraggable ? [getContentDraggableClass(true)] : []),
  ...(drag.value ? ['lh-floating-panel--dragging'] : []),
  ...(resolved.value.safeAreaInsetBottom ? ['lh-floating-panel--safe-area'] : []),
])

const ariaLabel = computed(() =>
  getFloatingPanelAria(undefined, currentIndex.value, pxAnchors.value.length),
)

function handlePointerdown(event: PointerEvent): void {
  if (resolved.value.disabled) return
  // 鼠标辅键（右键等）不参与拖拽
  if (event.button > 0) return
  drag.value = { startY: event.clientY, startHeight: panelHeight.value }
  ;(event.currentTarget as HTMLElement | null)?.setPointerCapture?.(event.pointerId)
}

function handleContentPointerdown(event: PointerEvent): void {
  // 内容区仅在 contentDraggable 时参与拖拽（头部始终可拖）
  if (!resolved.value.contentDraggable) return
  handlePointerdown(event)
}

function handlePointermove(event: PointerEvent): void {
  if (!drag.value) return
  const next = computeDragHeight(
    drag.value.startHeight,
    drag.value.startY,
    event.clientY,
    pxAnchors.value,
  )
  if (next !== dragHeight.value) {
    dragHeight.value = next
    emit('heightChange', next)
  }
}

function handlePointerup(): void {
  if (!drag.value) return
  const height = dragHeight.value ?? drag.value.startHeight
  drag.value = null
  snapTo(resolveSnapIndex(height, pxAnchors.value))
}

/** 松手吸附：受控抛 update:modelValue + change，非受控写内部态；高度变化抛 heightChange */
function snapTo(index: number): void {
  const total = pxAnchors.value.length
  if (total <= 0) return
  const target = Math.min(Math.max(index, 0), total - 1)
  const prevHeight = panelHeight.value
  dragHeight.value = null
  if (isControlled.value) {
    if ((props.modelValue as number) !== target) {
      emit('update:modelValue', target)
      emit('change', target)
    }
  } else if (innerIndex.value !== target) {
    innerIndex.value = target
    // 非受控也回抛 update:modelValue：v-model 绑定（未绑定时无害）与内部态同步
    emit('update:modelValue', target)
    emit('change', target)
  }
  const height = anchorHeightAt(target, pxAnchors.value)
  if (height !== prevHeight) emit('heightChange', height)
}

onMounted(() => window.addEventListener('resize', handleResize))
onBeforeUnmount(() => window.removeEventListener('resize', handleResize))
</script>
