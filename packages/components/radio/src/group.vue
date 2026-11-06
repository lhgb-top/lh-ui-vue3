<template>
  <div
    class="lh-radio-group"
    :class="`lh-radio-group--${props.size}`"
    role="radiogroup"
  >
    <slot></slot>
  </div>
</template>

<script lang="ts" setup>
import { computed, provide, ref, watch } from 'vue'
import type { LhRadioGroupProps } from './types'
import { LH_RADIO_GROUP_KEY } from './types'

defineOptions({ name: 'LhRadioGroup' })

const props = withDefaults(defineProps<LhRadioGroupProps>(), {
  modelValue: undefined,
  disabled: false,
  name: undefined,
  size: 'medium',
})

const emit = defineEmits<{
  'update:modelValue': [value: unknown]
  change: [value: unknown]
}>()

// 内部值 + watch 回写：非受控用法（父级不回写 update:modelValue）时子项选中态仍跟随，
// 而不是被重渲染刷回旧值
const innerValue = ref(props.modelValue)
watch(
  () => props.modelValue,
  (value) => {
    if (value !== innerValue.value) innerValue.value = value
  },
)

function onChange(value: unknown) {
  innerValue.value = value
  emit('update:modelValue', value)
  emit('change', value)
}

provide(LH_RADIO_GROUP_KEY, {
  modelValue: computed(() => innerValue.value),
  disabled: computed(() => props.disabled),
  name: computed(() => props.name),
  size: computed(() => props.size),
  onChange,
})
</script>