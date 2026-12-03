<template>
  <div
    :class="searchClasses"
    :style="sxStyle"
    v-bind="searchAria"
  >
    <slot name="prefix">
      <span class="lh-search__prefix" aria-hidden="true">⌕</span>
    </slot>

    <input
      ref="inputRef"
      class="lh-search__input"
      type="text"
      :value="innerValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxLength"
      :aria-label="undefined"
      @input="onInput"
      @keydown="onKeydown"
      @focus="onFocus"
      @blur="onBlur"
    />

    <button
      v-if="showClear"
      type="button"
      class="lh-search__clear"
      aria-label="清除"
      @click="onClear"
    >✕</button>

    <button
      v-if="showCancel"
      type="button"
      class="lh-search__action"
      @click="onCancel"
    >{{ cancelText }}</button>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  clampSearchValue,
  createSearchThrottle,
  getSearchAria,
  getSearchClassNames,
  isSearchSubmitKey,
  shouldShowSearchCancel,
  shouldShowSearchClear,
} from '@lh-ui/share/core/search'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhSearchEmits, LhSearchProps } from './types'

defineOptions({ name: 'LhSearch' })

const props = withDefaults(defineProps<LhSearchProps>(), {
  modelValue: '',
  placeholder: '',
  shape: 'round',
  clearable: true,
  disabled: false,
  readonly: false,
  maxLength: undefined,
  cancelText: undefined,
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<LhSearchEmits>()

const inputRef = ref<HTMLInputElement | null>(null)
const focused = ref(false)

/** 本地值镜像（与 input 同款：立即响应 DOM，外部 modelValue 变化回写同步） */
const innerValue = ref(props.modelValue)

watch(
  () => props.modelValue,
  (val) => {
    if (val !== innerValue.value) innerValue.value = val ?? ''
  },
)

/** 防抖触发器：窗口内多次输入合并为一次 update:modelValue */
const throttle = createSearchThrottle((value: string) => {
  emit('update:modelValue', value)
})

onBeforeUnmount(() => {
  throttle.cancel()
})

const searchClasses = computed(() =>
  getSearchClassNames({
    shape: props.shape,
    focused: focused.value,
    disabled: props.disabled,
    readonly: props.readonly,
  }),
)

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const searchAria = computed(() =>
  getSearchAria({ label: props.ariaLabel, value: innerValue.value, placeholder: props.placeholder }),
)

const showClear = computed(() =>
  shouldShowSearchClear({
    value: innerValue.value,
    clearable: props.clearable,
    disabled: props.disabled,
    readonly: props.readonly,
  }),
)

const showCancel = computed(() => shouldShowSearchCancel(props.cancelText))

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  const next = clampSearchValue(target.value, props.maxLength)
  innerValue.value = next
  throttle.push(next)
}

function onKeydown(event: KeyboardEvent): void {
  // IME 组合态不提交（compositionend 之前 keydown 的 key 为 'Process' / isComposing）
  if (event.isComposing) return
  if (isSearchSubmitKey(event.key)) {
    event.preventDefault()
    throttle.flush()
    emit('search', innerValue.value)
  }
}

function onFocus(): void {
  focused.value = true
  emit('focus')
}

function onBlur(): void {
  focused.value = false
  throttle.flush()
  emit('blur')
}

function onClear(): void {
  throttle.cancel()
  innerValue.value = ''
  emit('update:modelValue', '')
  emit('clear')
  inputRef.value?.focus()
}

function onCancel(): void {
  emit('cancel')
}

defineExpose({ focus: () => inputRef.value?.focus(), blur: () => inputRef.value?.blur() })
</script>
