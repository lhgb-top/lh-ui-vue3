<template>
  <div :class="itemClasses" :style="sxStyle"><slot></slot></div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhIndexBarItemProps } from './types'

defineOptions({ name: 'LhIndexBarItem' })

const props = defineProps<LhIndexBarItemProps>()

const itemClasses = computed(() => [
  'lh-index-bar__item',
  ...(props.disabled ? ['lh-index-bar__item--disabled'] : []),
])
const sxStyle = computed(() => sxToStyle(props.sx))
</script>
