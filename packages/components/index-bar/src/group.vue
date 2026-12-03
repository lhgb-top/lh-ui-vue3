<template>
  <div class="lh-index-bar__group">
    <div :class="anchorClasses" :data-lh-index-anchor="index" :style="anchorStyle">{{ index }}</div>
    <div class="lh-index-bar__group-body"><slot></slot></div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { getIndexBarAnchorClassNames, isActiveIndex } from '@lh-ui/share/core/index-bar'
import { LH_INDEX_BAR_ACTIVE_KEY, LH_INDEX_BAR_HIGHLIGHT_KEY } from './keys'
import type { LhIndexBarGroupProps } from './types'

defineOptions({ name: 'LhIndexBarGroup' })

const props = defineProps<LhIndexBarGroupProps>()

/** 父级 LhIndexBar 注入的激活索引与高亮色（无父级时降级为不亮） */
const activeRef = inject(LH_INDEX_BAR_ACTIVE_KEY, null)
const highlightColor = inject(LH_INDEX_BAR_HIGHLIGHT_KEY, null)

const anchorClasses = computed(() =>
  getIndexBarAnchorClassNames(isActiveIndex(activeRef?.value ?? '', props.index)),
)
const anchorStyle = computed<Record<string, string>>(() => {
  if (highlightColor && activeRef && isActiveIndex(activeRef.value, props.index)) {
    const color = highlightColor.value
    if (color) return { color }
  }
  return {}
})
</script>
