<template>
  <div
    :class="switchClasses"
    role="switch"
    :aria-checked="state.checked"
    :aria-disabled="state.disabled"
    :aria-invalid="!!formItem?.errorMessage || undefined"
    tabindex="0"
    :style="sxStyle"
    @click="toggle"
    @keyup.enter.space="handleKeyup"
  >
    <span class="lh-switch__core">
      <span v-if="state.loading" class="lh-switch__loading" />
    </span>
    <span v-if="state.activeText || state.inactiveText" class="lh-switch__label">
      {{ switchLabel }}
    </span>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'LhSwitch' })

import { computed, inject, ref, watch } from 'vue'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { getSwitchClassNames, getSwitchLabel } from '@lh-ui/share/core/switch'
import type { LhSwitchProps } from './types'
import { LH_FORM_ITEM_CONTEXT_KEY } from '~/components/form/src/types'

const props = withDefaults(defineProps<LhSwitchProps>(), {
  modelValue: false,
  disabled: false,
  loading: false,
  name: '',
  size: 'medium',
  activeText: '',
  inactiveText: '',
  sx: undefined,
})

// sx 快速布局属性：转内联样式作用于根元素
const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

// 内部值 + watch 回写（同 autocomplete/mentions 模式）：非受控用法（父级不回写
// update:modelValue）时 UI 仍跟随切换，而不是被重渲染刷回旧值
const innerValue = ref(!!props.modelValue)
watch(
  () => props.modelValue,
  (value) => {
    if (!!value !== innerValue.value) innerValue.value = !!value
  },
)

const state = computed(() => ({
  checked: innerValue.value,
  disabled: props.disabled,
  loading: props.loading,
  name: props.name,
  size: props.size,
  activeText: props.activeText,
  inactiveText: props.inactiveText,
}))

const formItem = inject(LH_FORM_ITEM_CONTEXT_KEY, null)

const switchClasses = computed(() => getSwitchClassNames(state.value))
const switchLabel = computed(() => getSwitchLabel(state.value))

function toggle() {
  if (props.disabled || props.loading) return
  innerValue.value = !innerValue.value
  emit('update:modelValue', innerValue.value)
  emit('change', innerValue.value)
}

function handleKeyup(e: KeyboardEvent) {
  e.preventDefault()
  toggle()
}
</script>