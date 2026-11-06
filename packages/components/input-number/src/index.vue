<template>
  <div
    :class="wrapperClasses"
    :style="sxStyle"
  >
    <button
      v-if="props.controls"
      type="button"
      class="lh-input-number__decrease"
      :disabled="isDecreaseDisabled || props.disabled"
      @click="handleDecrement"
    >
      <span class="lh-input-number__icon">-</span>
    </button>
    <input
      :value="displayValue"
      :class="['lh-input-number__input', `lh-input-number--${props.size}`]"
      :disabled="props.disabled"
      :placeholder="props.placeholder"
      :name="props.name"
      :aria-invalid="!!formItem?.errorMessage || undefined"
      @change="handleInputChange"
      @keydown.up.prevent="handleIncrement"
      @keydown.down.prevent="handleDecrement"
    />
    <button
      v-if="props.controls"
      type="button"
      class="lh-input-number__increase"
      :disabled="isIncreaseDisabled || props.disabled"
      @click="handleIncrement"
    >
      <span class="lh-input-number__icon">+</span>
    </button>
  </div>
</template>

<script setup lang="ts" name="LhInputNumber">
import { computed, inject, ref, watch } from 'vue'
import { sxToStyle } from '@lh-ui/share/core/shared'
import {
  clampValue,
  incrementValue,
  decrementValue,
  shouldDisableIncrement,
  shouldDisableDecrement,
} from '@lh-ui/share/core/input-number'
import type { LhInputNumberProps } from './types'
import { LH_FORM_ITEM_CONTEXT_KEY } from '~/components/form/src/types'

defineOptions({ name: 'LhInputNumber' })

const props = withDefaults(defineProps<LhInputNumberProps>(), {
  modelValue: null,
  min: -Infinity,
  max: Infinity,
  step: 1,
  stepStrictly: false,
  precision: undefined,
  disabled: false,
  size: 'medium',
  controls: true,
  placeholder: '',
  name: '',
  sx: undefined,
})

// sx 快速布局属性：转内联样式作用于根元素
const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
  change: [value: number | null]
}>()

const formItem = inject(LH_FORM_ITEM_CONTEXT_KEY, null)

// 内部值 + watch 回写（同 autocomplete/mentions 模式）：非受控用法（父级不回写
// update:modelValue）时输入框与按钮仍跟随，而不是被重渲染刷回旧值
const innerValue = ref<number | null>(props.modelValue)
watch(
  () => props.modelValue,
  (value) => {
    if (value !== innerValue.value) innerValue.value = value
  },
)

const state = computed(() => ({
  value: innerValue.value,
  min: props.stepStrictly ? clampValue(props.min, 0, props.step * 1000) : props.min,
  max: Math.max(props.min, props.max),
  step: Math.abs(props.step),
  disabled: props.disabled,
  size: props.size,
  controls: props.controls,
  precision: props.precision,
  placeholder: props.placeholder,
}))

const wrapperClasses = computed(() => [
  'lh-input-number',
  `lh-input-number--${props.size}`,
  { 'lh-input-number--disabled': props.disabled },
])

const isDecreaseDisabled = computed(() => shouldDisableDecrement(state.value))
const isIncreaseDisabled = computed(() => shouldDisableIncrement(state.value))

const displayValue = computed(() =>
  innerValue.value !== null ? String(innerValue.value) : ''
)

function handleIncrement() {
  if (isIncreaseDisabled.value || props.disabled) return
  const newVal = incrementValue(
    innerValue.value,
    props.step,
    state.value.min,
    state.value.max,
    props.precision
  )
  innerValue.value = newVal
  emit('update:modelValue', newVal)
  emit('change', newVal)
}

function handleDecrement() {
  if (isDecreaseDisabled.value || props.disabled) return
  const newVal = decrementValue(
    innerValue.value,
    props.step,
    state.value.min,
    state.value.max,
    props.precision
  )
  innerValue.value = newVal
  emit('update:modelValue', newVal)
  emit('change', newVal)
}

function handleInputChange(e: Event) {
  const target = e.target as HTMLInputElement
  const raw = target.value.trim()
  if (raw === '') {
    innerValue.value = null
    emit('update:modelValue', null)
    emit('change', null)
    return
  }
  let num = Number(raw)
  if (Number.isNaN(num)) return
  if (props.precision !== undefined) {
    num = Number(num.toFixed(props.precision))
  }
  num = clampValue(num, state.value.min, state.value.max)
  if (props.stepStrictly) {
    const mod = (num - state.value.min) % props.step
    if (mod !== 0) {
      num += mod >= props.step / 2 ? props.step - mod : -mod
      num = clampValue(num, state.value.min, state.value.max)
    }
  }
  innerValue.value = num
  emit('update:modelValue', num)
  emit('change', num)
}
</script>