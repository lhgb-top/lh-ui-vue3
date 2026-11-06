<template>
  <div
    :class="resultClasses"
    :style="sxStyle"
    role="status"
  >
    <div
      v-if="iconName"
      class="lh-result__icon"
    >
      <LhIcon
        :name="iconName"
        :size="props.iconSize ?? 64"
      />
    </div>
    <div class="lh-result__title">
      <slot name="title">{{ props.title }}</slot>
    </div>
    <div
      v-if="props.subTitle || hasSubTitleSlot"
      class="lh-result__subtitle"
    >
      <slot name="subTitle">{{ props.subTitle }}</slot>
    </div>
    <div class="lh-result__extra">
      <slot name="extra"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  getResultClassNames,
  getResultIconName,
  isValidResultStatus,
} from '@lh-ui/share/core/result'
import { sxToStyle } from '@lh-ui/share/core/shared'
import LhIcon from '../../icon'
import type { LhResultProps } from './types'

defineOptions({ name: 'LhResult' })

const props = withDefaults(defineProps<LhResultProps>(), {
  status: 'info',
  icon: undefined,
  iconSize: 64,
  title: '',
  subTitle: '',
  sx: undefined,
})

const slots = useSlots()

const iconName = computed(() => {
  // 自定义图标直接采用；状态非法时交由 core 兜底到 info
  const status = isValidResultStatus(props.status) ? props.status : 'info'
  return getResultIconName(status, props.icon)
})

const resultClasses = computed(() =>
  getResultClassNames({ status: isValidResultStatus(props.status) ? props.status : 'info' }),
)

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const hasSubTitleSlot = computed(() => !!slots.subTitle)
</script>
