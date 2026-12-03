<template>
  <div
    :class="carouselClasses"
    :style="rootStyle"
    v-bind="carouselAria"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @keydown="onKeydown"
    @mouseenter="pauseAutoplay"
    @mouseleave="resumeAutoplay"
  >
    <div
      class="lh-carousel__track"
      :class="{ 'lh-carousel__track--dragging': dragging }"
      :style="trackStyle"
    >
      <div
        v-for="(item, index) in count"
        :key="index"
        class="lh-carousel__page"
        :aria-hidden="index !== current ? 'true' : undefined"
      >
        <slot
          name="item"
          :index="index"
        >
          <slot></slot>
        </slot>
      </div>
    </div>

    <button
      v-if="props.showArrow && !props.disabled && count > 1"
      type="button"
      class="lh-carousel__arrow lh-carousel__arrow--prev"
      :aria-label="t('carousel.prev', '上一页')"
      @click="go(-1)"
    >
      ‹
    </button>
    <button
      v-if="props.showArrow && !props.disabled && count > 1"
      type="button"
      class="lh-carousel__arrow lh-carousel__arrow--next"
      :aria-label="t('carousel.next', '下一页')"
      @click="go(1)"
    >
      ›
    </button>

    <div
      v-if="indicator === 'dots' && count > 0"
      class="lh-carousel__indicator"
      role="tablist"
    >
      <button
        v-for="index in count"
        :key="index"
        type="button"
        :class="getCarouselDotClassNames(index - 1 === current)"
        :aria-label="`${index - 1 + 1} / ${count}`"
        @click="goTo(index - 1)"
      ></button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useSlots, watch } from 'vue'
import {
  getCarouselAria,
  getCarouselClassNames,
  getCarouselDotClassNames,
  nextPageIndex,
  normalizePageIndex,
  resolveSwipeTarget,
  stepAutoplay,
} from '@lh-ui/share/core/carousel'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { lhlocale } from '~/locale'
import type { LhCarouselProps } from './types'

defineOptions({ name: 'LhCarousel' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhCarouselProps>(), {
  modelValue: undefined,
  autoplay: 0,
  loop: true,
  indicator: 'dots',
  indicatorPosition: 'bottom',
  height: 200,
  showArrow: false,
  disabled: false,
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  /** 页面切换（含非受控自走） */
  change: [value: number]
}>()

const slots = useSlots()

/** 页数：item 具名插槽函数形态 / 默认插槽各算一页 */
const count = computed(() => {
  const itemSlot = slots.item
  if (itemSlot) return itemSlot({ index: 0 }).length
  return slots.default?.().length ?? 0
})

const current = ref(normalizePageIndex(props.modelValue ?? 0, count.value, props.loop))

const carouselClasses = computed(() =>
  getCarouselClassNames({
    indicator: props.indicator,
    indicatorPosition: props.indicatorPosition,
    disabled: props.disabled,
  }),
)

const rootStyle = computed(() => ({ height: `${props.height}px`, ...sxToStyle(props.sx ?? {}) }))

const carouselAria = computed(() =>
  getCarouselAria({ label: props.ariaLabel, current: current.value, count: count.value }),
)

// ── 平移与手势（web 自绘：translateX） ─────────────────────────────
const dragging = ref(false)
const dragX = ref(0)
const dragStartX = ref(0)
const dragStartAt = ref(0)
let pointerId: number | null = null

const trackStyle = computed(() => ({
  transform: `translateX(calc(${-current.value * 100}% + ${(dragX.value / Math.max(count.value, 1)) * 100}%))`,
}))

function isControlled(): boolean {
  return props.modelValue !== undefined
}

function commit(index: number): void {
  if (index === current.value) return
  current.value = index
  emit('change', index)
  if (isControlled()) emit('update:modelValue', index)
}

function goTo(index: number): void {
  if (props.disabled) return
  commit(normalizePageIndex(index, count.value, props.loop))
}

function go(direction: 1 | -1): void {
  if (props.disabled || count.value === 0) return
  const target = nextPageIndex(current.value, count.value, props.loop, direction)
  if (target !== null) commit(target)
}

// ── 手势（pointer 事件统一鼠标 / 触摸） ────────────────────────────
function onPointerDown(event: PointerEvent): void {
  if (props.disabled || count.value <= 1) return
  pointerId = event.pointerId
  dragging.value = true
  dragStartX.value = event.clientX
  dragStartAt.value = Date.now()
  dragX.value = 0
  stopAutoplay()
}

function onPointerMove(event: PointerEvent): void {
  if (!dragging.value || event.pointerId !== pointerId) return
  dragX.value = event.clientX - dragStartX.value
}

function onPointerUp(event: PointerEvent): void {
  if (!dragging.value || event.pointerId !== pointerId) return
  const target = resolveSwipeTarget(
    current.value,
    dragX.value,
    (event.currentTarget as HTMLElement).clientWidth || props.height,
    Date.now() - dragStartAt.value,
    props.loop,
    count.value,
  )
  dragging.value = false
  dragX.value = 0
  pointerId = null
  commit(target)
  resumeAutoplay()
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    go(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    go(1)
  }
}

// ── 自动轮播（墙钟间隔；hover / 拖拽暂停） ──────────────────────────
let autoplayTimer: ReturnType<typeof setInterval> | null = null

function startAutoplay(): void {
  if (autoplayTimer !== null || props.disabled || !props.autoplay || count.value <= 1) return
  autoplayTimer = setInterval(() => {
    if (dragging.value) return
    const target = stepAutoplay(current.value, count.value, props.loop)
    if (target === null) {
      stopAutoplay()
      return
    }
    commit(target)
  }, props.autoplay)
}

function stopAutoplay(): void {
  if (autoplayTimer !== null) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

function pauseAutoplay(): void {
  stopAutoplay()
}

function resumeAutoplay(): void {
  if (!dragging.value) startAutoplay()
}

watch(
  () => props.modelValue,
  (value) => {
    if (value !== undefined) current.value = normalizePageIndex(value, count.value, props.loop)
  },
)

watch(
  [count, () => props.autoplay, () => props.disabled],
  () => {
    stopAutoplay()
    startAutoplay()
  },
  { immediate: true },
)

onMounted(startAutoplay)
onBeforeUnmount(stopAutoplay)

defineExpose({ prev: () => go(-1), next: () => go(1), goTo })
</script>
