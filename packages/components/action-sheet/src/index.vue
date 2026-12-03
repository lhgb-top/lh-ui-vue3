<template>
  <Teleport to="body">
    <div
      v-if="isVisible"
      class="lh-action-sheet__container"
    >
      <div
        class="lh-action-sheet__mask"
        aria-hidden="true"
        @click="handleMaskClick"
      />
      <div
        ref="panelRef"
        :class="rootClassNames"
        :style="rootStyle"
        role="dialog"
        aria-modal="true"
        :aria-label="ariaLabel"
      >
        <div
          v-if="props.title"
          class="lh-action-sheet__header"
        >
          {{ props.title }}
        </div>
        <div
          v-for="(group, groupIndex) in groups"
          :key="groupIndex"
          class="lh-action-sheet__group"
        >
          <button
            v-for="(item, indexInGroup) in group.items"
            :key="indexInGroup"
            type="button"
            :class="itemClassNames(item)"
            :style="itemStyle(item)"
            :disabled="item.disabled === true"
            @click="handleItemClick(item, group.start + indexInGroup)"
          >
            <span class="lh-action-sheet__name">{{ item.name }}</span>
            <span
              v-if="item.subname"
              class="lh-action-sheet__subname"
            >{{ item.subname }}</span>
          </button>
        </div>
        <button
          v-if="showCancel"
          type="button"
          class="lh-action-sheet__cancel"
          @click="handleCancel"
        >
          {{ cancelLabel }}
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useLhActionSheet } from './index'
import type { LhActionSheetItem } from '@lh-ui/share/core/action-sheet'
import type { LhActionSheetProps } from './types'

defineOptions({ name: 'LhActionSheet' })

const props = withDefaults(defineProps<LhActionSheetProps>(), {
  modelValue: false,
  items: () => [],
  title: undefined,
  cancelText: undefined,
  closeOnClickMask: true,
  safeAreaInsetBottom: true,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  select: [item: LhActionSheetItem, index: number]
  cancel: []
}>()

const {
  panelRef,
  isVisible,
  groups,
  rootClassNames,
  rootStyle,
  ariaLabel,
  showCancel,
  cancelLabel,
  handleMaskClick,
  handleItemClick,
  handleCancel,
  itemClassNames,
  itemStyle,
  close,
} = useLhActionSheet(props, emit as (event: string, ...args: any[]) => void)

defineExpose({ close })
</script>
