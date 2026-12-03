<template>
  <div
    :class="rootClassNames"
    :style="rootStyle"
    :aria-label="ariaLabel"
  >
    <button
      v-for="(item, index) in items"
      :key="index"
      type="button"
      :class="itemClassNames(index)"
      :disabled="item.disabled === true"
      :aria-label="itemAria(index)"
      :aria-current="index === activeIndex ? 'true' : undefined"
      @click="selectItem(index)"
    >
      <span class="lh-tabbar__icon">
        <LhIcon
          v-if="iconFor(index)"
          :name="iconFor(index)!"
        />
        <span
          v-if="badgeText(index) === 'dot'"
          class="lh-tabbar__dot"
        />
        <span
          v-else-if="badgeText(index)"
          class="lh-tabbar__badge"
        >{{ badgeText(index) }}</span>
      </span>
      <span class="lh-tabbar__text">{{ item.text }}</span>
    </button>
  </div>
  <div
    v-if="showPlaceholder"
    class="lh-tabbar__placeholder"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { LhTabbarItem } from '@lh-ui/share/core/tabbar'
import { useLhTabbar } from './index'
import LhIcon from '../../icon'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhTabbarProps } from './types'

defineOptions({ name: 'LhTabbar' })

const props = withDefaults(defineProps<LhTabbarProps>(), {
  modelValue: undefined,
  items: () => [],
  fixed: true,
  placeholder: true,
  safeAreaInsetBottom: true,
  label: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [index: number]
  select: [item: LhTabbarItem, index: number]
}>()

const {
  items,
  activeIndex,
  rootClassNames,
  showPlaceholder,
  ariaLabel,
  itemClassNames,
  itemAria,
  badgeText,
  iconFor,
  selectItem,
} = useLhTabbar(props, emit as (event: string, ...args: any[]) => void)

const rootStyle = computed(() => sxToStyle(props.sx))
</script>
