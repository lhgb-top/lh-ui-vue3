<template>
  <span :class="rootClasses" :style="sxStyle" :aria-label="ariaLabel">
    <span class="lh-ellipsis__text" :style="clampStyle">{{ displayText }}</span>
    <span
      v-if="expandable"
      class="lh-ellipsis__action"
      role="button"
      tabindex="0"
      :aria-expanded="isExpanded ? 'true' : 'false'"
      @click="onActionClick"
      @keydown.enter="onActionClick"
      @keydown.space.prevent="onActionClick"
    >{{ actionLabel }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  clampEllipsisRows,
  getEllipsisAria,
  getEllipsisClassNames,
  getEllipsisClampStyle,
  LH_ELLIPSIS_DEFAULTS,
  normalizeEllipsisPosition,
  resolveEllipsisExpanded,
  truncateMiddle,
} from '@lh-ui/share/core/ellipsis'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { lhlocale } from '~/locale'
import type { LhEllipsisEmits, LhEllipsisProps } from './types'

defineOptions({ name: 'LhEllipsis' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhEllipsisProps>(), {
  content: undefined,
  rows: LH_ELLIPSIS_DEFAULTS.rows,
  expandable: LH_ELLIPSIS_DEFAULTS.expandable,
  expanded: undefined,
  actionText: undefined,
  position: LH_ELLIPSIS_DEFAULTS.position,
  ellipsisLabel: undefined,
  sx: undefined,
})
const emit = defineEmits<LhEllipsisEmits>()

/** 非受控内部展开态 */
const internal = ref(false)
const isExpanded = computed(() => resolveEllipsisExpanded(props.expanded, internal.value))

const position = computed(() => normalizeEllipsisPosition(props.position))

const rootClasses = computed(() =>
  getEllipsisClassNames({ position: position.value, expanded: isExpanded.value }),
)
const clampStyle = computed(() => getEllipsisClampStyle({ position: position.value, rows: props.rows }))
const sxStyle = computed(() => sxToStyle(props.sx))

/**
 * middle 位置（仅单行）：JS 截断保留首尾 8 字符，中段省略号；
 * end 位置走 CSS line-clamp，内容原样渲染。
 */
const displayText = computed(() => {
  if (position.value !== 'middle' || isExpanded.value) return props.content ?? ''
  return truncateMiddle(props.content ?? '', 8, 8)
})

const actionLabel = computed(() => {
  if (props.actionText) return props.actionText
  return isExpanded.value
    ? t('ellipsis.collapse', '收起')
    : t('ellipsis.expand', '展开')
})

const ariaLabel = computed(() => getEllipsisAria(props.ellipsisLabel, props.content))

function onActionClick(): void {
  const next = !isExpanded.value
  internal.value = next
  emit('update:expanded', next)
  emit('onChange', next)
  emit('onClickAction')
}

// rows 规范化在 clampStyle 内完成；导出供测试断言
defineExpose({ clampRows: clampEllipsisRows(props.rows) })
</script>
