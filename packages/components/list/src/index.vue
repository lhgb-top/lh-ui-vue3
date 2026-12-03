<template>
  <div
    ref="rootRef"
    :class="listClasses"
    :style="sxStyle"
    v-bind="listAria"
  >
    <slot></slot>

    <div
      v-if="state === 'loading'"
      class="lh-list__footer"
    >
      <slot name="loading">
        <LhSpinner size="small" />
      </slot>
    </div>
    <div
      v-else-if="state === 'finished' && showEmpty"
      class="lh-list__empty"
    >
      <slot name="empty">{{ props.emptyText }}</slot>
    </div>
    <div
      v-else-if="state === 'finished'"
      class="lh-list__footer"
    >
      <slot name="finished">{{ t('list.finished', '没有更多了') }}</slot>
    </div>
    <div
      v-else-if="state === 'error'"
      class="lh-list__footer"
    >
      <slot name="error">
        <button
          type="button"
          class="lh-list__error"
          @click="retry"
        >{{ t('list.error', '加载失败，点击重试') }}</button>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useSlots, watch } from 'vue'
import {
  getListAria,
  getListClassNames,
  resolveListShowEmpty,
  resolveListState,
  shouldListLoadMore,
} from '@lh-ui/share/core/list'
import { sxToStyle } from '@lh-ui/share/core/shared'
import LhSpinner from '../../spinner'
import { lhlocale } from '~/locale'
import type { LhListProps } from './types'

defineOptions({ name: 'LhList' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhListProps>(), {
  loading: false,
  finished: false,
  error: false,
  offset: 100,
  immediateCheck: true,
  emptyText: undefined,
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  /** 触底（使用方拉数据后改 loading / finished） */
  load: []
  /** 重试点击回写（error 受控清零；清零后重新触底检查） */
  'update:error': [value: boolean]
}>()

const slots = useSlots()
const rootRef = ref<HTMLElement | null>(null)

const state = computed(() =>
  resolveListState({ loading: props.loading, finished: props.finished, error: props.error }),
)

const listClasses = computed(() => getListClassNames(state.value))

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const listAria = computed(() => getListAria({ label: props.ariaLabel, state: state.value }))

/** 内容有无：默认插槽子节点数（空态判定用；无插槽 = 空内容） */
const hasContent = computed<boolean | null>(() => {
  const children = slots.default?.()
  return children ? children.length > 0 : false
})

const showEmpty = computed(() =>
  resolveListShowEmpty(state.value, props.emptyText, hasContent.value),
)

// ── 触底检查（最近滚动容器 / window 兜底；core shouldListLoadMore 驱动） ──
let scrollParent: HTMLElement | Window | null = null
let pending = false

/** 容器度量（window 时取文档滚动指标） */
function containerRects(): { scrollTop: number; clientHeight: number; scrollHeight: number } | null {
  if (!scrollParent) return null
  if (scrollParent === window) {
    const doc = document.scrollingElement ?? document.documentElement
    return { scrollTop: window.scrollY, clientHeight: window.innerHeight, scrollHeight: doc.scrollHeight }
  }
  const c = scrollParent as HTMLElement
  return { scrollTop: c.scrollTop, clientHeight: c.clientHeight, scrollHeight: c.scrollHeight }
}

function check(): void {
  const rects = containerRects()
  if (!rects) return
  if (shouldListLoadMore(state.value, rects, props.offset)) emit('load')
}

/** 滚动事件 rAF 节流（一帧最多一次检查） */
function onScroll(): void {
  if (pending) return
  pending = true
  requestAnimationFrame(() => {
    pending = false
    check()
  })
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

/** error 重试：清零受控标记并直接重发 load（使用方拉数据后自行改 loading） */
function retry(): void {
  emit('update:error', false)
  emit('load')
}

function startListening(): void {
  if (!scrollParent) return
  ;(scrollParent as HTMLElement).addEventListener('scroll', onScroll, { passive: true })
}

function stopListening(): void {
  if (!scrollParent) return
  ;(scrollParent as HTMLElement).removeEventListener('scroll', onScroll)
}

onMounted(() => {
  scrollParent = findScrollParent()
  startListening()
  if (props.immediateCheck) check()
})

onBeforeUnmount(stopListening)

watch(
  () => [props.loading, props.error, props.offset],
  () => {
    // loading 结束 / error 清零后补一次检查（数据未满一屏的场景）
    check()
  },
)
</script>
