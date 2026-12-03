<template>
  <div
    ref="rootRef"
    :class="refreshClasses"
    :style="sxStyle"
    v-bind="refreshAria"
    @touchstart.passive="onTouchStart"
    @touchmove.passive="onTouchMove"
    @touchend.passive="onTouchEnd"
    @touchcancel.passive="onTouchEnd"
  >
    <div class="lh-pull-refresh__head" :style="headStyle">
      <slot name="head" :state="state">
        <span class="lh-pull-refresh__text">{{ headText }}</span>
      </slot>
    </div>

    <div class="lh-pull-refresh__content" :style="contentStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  canPull,
  dampenPull,
  getPullRefreshAria,
  getPullRefreshClassNames,
  LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT,
  resolvePullState,
  shouldTriggerRefresh,
} from '@lh-ui/share/core/pull-refresh'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { lhlocale } from '~/locale'
import type { LhPullRefreshEmits, LhPullRefreshProps } from './types'

defineOptions({ name: 'LhPullRefresh' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhPullRefreshProps>(), {
  modelValue: false,
  headHeight: LH_PULL_REFRESH_HEAD_HEIGHT_DEFAULT,
  pullingText: undefined,
  loosingText: undefined,
  loadingText: undefined,
  successText: undefined,
  disabled: false,
  sx: undefined,
})

const emit = defineEmits<LhPullRefreshEmits>()

const rootRef = ref<HTMLElement | null>(null)
const distance = ref(0)
const success = ref(false)
let startY = 0
let active = false
let successTimer: ReturnType<typeof setTimeout> | null = null

const state = computed(() =>
  resolvePullState(props.modelValue, distance.value, props.headHeight, success.value),
)

const refreshClasses = computed(() => getPullRefreshClassNames(state.value))

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const refreshAria = computed(() => getPullRefreshAria({ state: state.value }))

/** 头部可见高度（loading/success 吸附 headHeight；其余跟手下拉位移） */
const headStyle = computed(() => {
  const d = state.value === 'loading' || state.value === 'success' ? props.headHeight : distance.value
  return { height: `${Math.max(0, d)}px` }
})

/** 内容区平移（loading/success 吸附 headHeight） */
const contentStyle = computed(() => {
  const d = state.value === 'loading' || state.value === 'success' ? props.headHeight : distance.value
  return { transform: `translateY(${Math.max(0, d)}px)` }
})

const headText = computed(() => {
  if (state.value === 'loading') return props.loadingText || t('pullRefresh.loading', '正在刷新…')
  if (state.value === 'success') return props.successText || t('pullRefresh.success', '刷新成功')
  if (state.value === 'loosing') return props.loosingText || t('pullRefresh.loosing', '释放即可刷新')
  return props.pullingText || t('pullRefresh.pulling', '下拉即可刷新')
})

function clearSuccessTimer(): void {
  if (successTimer !== null) {
    clearTimeout(successTimer)
    successTimer = null
  }
}

function onTouchStart(event: TouchEvent): void {
  if (props.disabled || props.modelValue) return
  active = true
  startY = event.touches[0].clientY
}

/** 向上找最近的可滚动祖先（overflowY auto / scroll），无则回落 window */
function findScrollParent(): HTMLElement | Window | null {
  let node: HTMLElement | null = rootRef.value?.parentElement ?? null
  while (node && node !== document.body) {
    const overflowY = getComputedStyle(node).overflowY
    if (overflowY === 'auto' || overflowY === 'scroll') return node
    node = node.parentElement
  }
  return window
}

/** 滚动容器当前 scrollTop（window 时取文档滚动指标） */
function currentScrollTop(): number {
  const parent = findScrollParent()
  if (parent === window) return window.scrollY
  return (parent as HTMLElement).scrollTop
}

function onTouchMove(event: TouchEvent): void {
  if (!active || props.disabled || props.modelValue) return
  // 只在内容已滚到顶时启动下拉
  if (!canPull(currentScrollTop())) {
    active = false
    distance.value = 0
    return
  }
  const delta = event.touches[0].clientY - startY
  if (delta <= 0) {
    distance.value = 0
    return
  }
  distance.value = dampenPull(delta, props.headHeight)
}

function onTouchEnd(): void {
  if (!active || props.disabled || props.modelValue) return
  active = false
  if (shouldTriggerRefresh(props.modelValue, distance.value, props.headHeight)) {
    distance.value = 0
    emit('update:modelValue', true)
    emit('refresh')
  } else {
    distance.value = 0
  }
}

/** 外部置 modelValue=false：进入 success 短暂提示后复位 */
watch(
  () => props.modelValue,
  (val, old) => {
    if (!val && old) {
      success.value = true
      clearSuccessTimer()
      successTimer = setTimeout(() => {
        success.value = false
      }, 500)
    }
  },
)

onBeforeUnmount(() => {
  clearSuccessTimer()
})
</script>
