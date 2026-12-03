<template>
  <div
    v-if="!closed"
    :class="rootClassNames"
    :style="rootStyle"
    :aria-label="ariaLabel"
  >
    <LhIcon
      v-if="props.leftIcon"
      :name="props.leftIcon"
      class="lh-notice-bar__icon"
      aria-hidden="true"
    />
    <div
      ref="viewportRef"
      class="lh-notice-bar__viewport"
    >
      <div
        ref="contentRef"
        class="lh-notice-bar__content"
        :style="contentStyle"
        @animationiteration="onLoopEnd"
      >{{ displayText }}</div>
    </div>
    <button
      v-if="props.closeable"
      type="button"
      class="lh-notice-bar__close"
      :aria-label="closeLabel"
      @click="handleClose"
    >
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7a1 1 0 0 0-1.41 1.41L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.88a1 1 0 0 0 0-1.41z"
        />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useLhNoticeBar } from './index'
import LhIcon from '../../icon'
import type { LhNoticeBarProps } from './types'

defineOptions({ name: 'LhNoticeBar' })

const props = withDefaults(defineProps<LhNoticeBarProps>(), {
  text: undefined,
  mode: 'roll',
  speed: 60,
  delay: 1000,
  closeable: false,
  leftIcon: undefined,
  label: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  close: []
  replay: []
}>()

const {
  viewportRef,
  contentRef,
  closed,
  rootClassNames,
  rootStyle,
  ariaLabel,
  displayText,
  contentStyle,
  closeLabel,
  onLoopEnd,
  handleClose,
} = useLhNoticeBar(props, emit as (event: string, ...args: any[]) => void)
</script>
