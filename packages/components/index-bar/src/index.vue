<template>
  <div :class="barClasses" :style="sxStyle" v-bind="barAria">
    <div ref="contentRef" class="lh-index-bar__content" @scroll.passive="onScroll">
      <slot></slot>
    </div>

    <div
      v-if="list.length"
      ref="sidebarRef"
      class="lh-index-bar__sidebar"
      @touchstart.passive="onTouchStart"
      @touchmove.passive="onTouchMove"
      @touchend.passive="onTouchEnd"
      @touchcancel.passive="onTouchEnd"
    >
      <div
        v-for="key in list"
        :key="key"
        :class="getItemClasses(key)"
        :style="getItemStyle(key)"
        @click="onSelect(key)"
      >
        <slot name="item" :index="key">{{ key }}</slot>
      </div>
    </div>

    <div v-if="toastVisible" class="lh-index-bar__toast">{{ toastIndex }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, provide, ref, watch } from 'vue'
import {
  getIndexBarAria,
  getIndexBarClassNames,
  getIndexBarItemClassNames,
  hitIndexBar,
  isActiveIndex,
  LH_INDEX_BAR_STICKY_OFFSET_DEFAULT,
  normalizeIndexList,
  resolveActiveIndex,
  type LhIndexBarGroupOffset,
} from '@lh-ui/share/core/index-bar'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { LH_INDEX_BAR_ACTIVE_KEY, LH_INDEX_BAR_HIGHLIGHT_KEY } from './keys'
import type { LhIndexBarEmits, LhIndexBarProps } from './types'

defineOptions({ name: 'LhIndexBar' })

const props = withDefaults(defineProps<LhIndexBarProps>(), {
  indexList: undefined,
  sticky: true,
  stickyOffsetTop: LH_INDEX_BAR_STICKY_OFFSET_DEFAULT,
  highlightColor: undefined,
  sx: undefined,
})
const emit = defineEmits<LhIndexBarEmits>()

const contentRef = ref<HTMLDivElement | null>(null)
const sidebarRef = ref<HTMLDivElement | null>(null)

const list = computed(() => normalizeIndexList(props.indexList ?? undefined))
const active = ref('')
const toastVisible = ref(false)
const toastIndex = ref('')

provide(LH_INDEX_BAR_ACTIVE_KEY, active)
provide(LH_INDEX_BAR_HIGHLIGHT_KEY, computed(() => props.highlightColor ?? ''))

const sxStyle = computed(() => sxToStyle(props.sx))
const barClasses = computed(() =>
  getIndexBarClassNames({ sticky: props.sticky, active: active.value !== '' }),
)
const barAria = { role: 'navigation', 'aria-label': getIndexBarAria() }

/** 测量各分组锚点相对滚动内容顶部的偏移（按 offset 升序） */
function measureGroups(): LhIndexBarGroupOffset[] {
  const content = contentRef.value
  if (!content) return []
  const cRect = content.getBoundingClientRect()
  const anchors = content.querySelectorAll<HTMLElement>('[data-lh-index-anchor]')
  const groups: LhIndexBarGroupOffset[] = []
  anchors.forEach((el) => {
    const key = el.getAttribute('data-lh-index-anchor') || ''
    if (!key) return
    groups.push({ index: key, offset: el.getBoundingClientRect().top - cRect.top + content.scrollTop })
  })
  return groups.sort((a, b) => a.offset - b.offset)
}

function getItemClasses(key: string): string[] {
  return getIndexBarItemClassNames(isActiveIndex(active.value, key))
}

function getItemStyle(key: string): Record<string, string> {
  if (props.highlightColor && isActiveIndex(active.value, key)) {
    return { color: props.highlightColor }
  }
  return {}
}

function syncActive(): void {
  const content = contentRef.value
  if (!content) return
  active.value = resolveActiveIndex(measureGroups(), content.scrollTop, props.stickyOffsetTop)
}

function onScroll(): void {
  syncActive()
}

/** 滚动到指定索引的分组锚点 */
function scrollToIndex(key: string): void {
  const content = contentRef.value
  if (!content) return
  const groups = measureGroups()
  const target = groups.find((g) => g.index === key)
  if (target) content.scrollTop = target.offset
  active.value = key
}

function onSelect(key: string): void {
  scrollToIndex(key)
  emit('select', key)
}

function hitFromTouch(e: TouchEvent): string | null {
  const sidebar = sidebarRef.value
  if (!sidebar || !e.touches.length) return null
  return hitIndexBar(list.value, e.touches[0].clientY, sidebar.getBoundingClientRect())
}

function onTouchStart(e: TouchEvent): void {
  const hit = hitFromTouch(e)
  if (hit === null) return
  toastVisible.value = true
  toastIndex.value = hit
  scrollToIndex(hit)
  emit('select', hit)
}

function onTouchMove(e: TouchEvent): void {
  const hit = hitFromTouch(e)
  if (hit === null) return
  if (toastIndex.value !== hit) {
    toastIndex.value = hit
    scrollToIndex(hit)
    emit('select', hit)
  }
}

function onTouchEnd(): void {
  toastVisible.value = false
}

watch(
  () => props.indexList,
  () => nextTick(syncActive),
  { deep: true },
)

defineExpose({ syncActive, scrollToIndex })

onBeforeUnmount(() => {
  toastVisible.value = false
})
</script>
