<template>
  <span :class="rootClasses" :style="sxStyle" :aria-label="ariaLabel">
    <template v-for="(segment, i) in segments" :key="i">
      <mark
        v-if="segment.hit"
        class="lh-highlight__mark"
        :class="highlightClass"
        :style="highlightStyle"
      >
        <slot
          name="highlight"
          :keyword="segment.keyword ?? ''"
          :index="segment.index ?? 0"
          :segment="segment"
        >{{ segment.text }}</slot>
      </mark>
      <template v-else>{{ segment.text }}</template>
    </template>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  getHighlightAria,
  getHighlightClassNames,
  LH_HIGHLIGHT_DEFAULTS,
  splitByKeywords,
} from '@lh-ui/share/core/highlight'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhHighlightProps } from './types'

defineOptions({ name: 'LhHighlight' })

const props = withDefaults(defineProps<LhHighlightProps>(), {
  keywords: undefined,
  caseSensitive: LH_HIGHLIGHT_DEFAULTS.caseSensitive,
  highlightClass: undefined,
  highlightStyle: undefined,
  maxLength: undefined,
  highlightLabel: undefined,
  sx: undefined,
})

/** 切分在 core 纯逻辑中完成：截断 → 归一关键词 → 最长匹配扫描 */
const segments = computed(() =>
  splitByKeywords(props.content, props.keywords, {
    caseSensitive: props.caseSensitive,
    maxLength: props.maxLength,
  }),
)

const hasHits = computed(() => segments.value.some((s) => s.hit))

const rootClasses = computed(() => getHighlightClassNames({ hasHits: hasHits.value }))
const sxStyle = computed(() => sxToStyle(props.sx))
const ariaLabel = computed(() => getHighlightAria(props.highlightLabel, props.content))
</script>
