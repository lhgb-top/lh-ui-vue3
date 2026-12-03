<template>
  <nav
    :class="rootClassNames"
    :style="rootStyle"
    :aria-label="ariaLabel"
  >
    <div
      v-if="showLeft"
      class="lh-navbar__left"
    >
      <button
        type="button"
        class="lh-navbar__btn"
        :aria-label="leftAriaLabel"
        @click="handleLeftClick"
      >
        <slot name="left">
          <LhIcon
            v-if="props.leftIcon"
            :name="props.leftIcon"
            class="lh-navbar__icon"
          />
          <span v-if="props.leftText">{{ props.leftText }}</span>
        </slot>
      </button>
    </div>
    <div class="lh-navbar__title">
      <slot name="title">{{ props.title }}</slot>
    </div>
    <div
      v-if="showRight"
      class="lh-navbar__right"
    >
      <button
        type="button"
        class="lh-navbar__btn"
        :aria-label="props.rightText"
        @click="handleRightClick"
      >
        <slot name="right">
          <LhIcon
            v-if="props.rightIcon"
            :name="props.rightIcon"
            class="lh-navbar__icon"
          />
          <span v-if="props.rightText">{{ props.rightText }}</span>
        </slot>
      </button>
    </div>
  </nav>
  <div
    v-if="showPlaceholder"
    class="lh-navbar__placeholder"
  />
</template>

<script setup lang="ts">
import { useLhNavbar } from './index'
import LhIcon from '../../icon'
import type { LhNavbarProps } from './types'

defineOptions({ name: 'LhNavbar' })

const props = withDefaults(defineProps<LhNavbarProps>(), {
  title: undefined,
  leftText: undefined,
  leftIcon: undefined,
  rightText: undefined,
  rightIcon: undefined,
  bordered: true,
  fixed: false,
  placeholder: undefined,
  label: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'left-click': [event: MouseEvent]
  'right-click': [event: MouseEvent]
}>()

const {
  showLeft,
  showRight,
  rootClassNames,
  showPlaceholder,
  ariaLabel,
  leftAriaLabel,
  rootStyle,
  handleLeftClick,
  handleRightClick,
} = useLhNavbar(props, emit as (event: string, ...args: any[]) => void)
</script>
