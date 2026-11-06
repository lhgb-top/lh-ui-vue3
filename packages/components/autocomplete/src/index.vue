<template>
  <div
    ref="rootRef"
    :class="[
      'lh-autocomplete',
      {
        'lh-autocomplete--open': isOpen,
        'lh-autocomplete--disabled': props.disabled,
      },
    ]"
    :style="sxStyle"
  >
    <input
      ref="inputRef"
      :value="innerValue"
      class="lh-autocomplete__input"
      type="text"
      autocomplete="off"
      role="combobox"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :aria-expanded="isOpen"
      :aria-controls="listboxId"
      :aria-activedescendant="highlightedId"
      :aria-label="ariaLabelText"
      :aria-invalid="!!formItem?.errorMessage || undefined"
      aria-haspopup="listbox"
      @input="handleInput"
      @focus="handleFocus"
      @keydown="handleKeydown"
    />
    <Teleport :to="teleportTarget">
      <ul
        v-if="isOpen"
        :id="listboxId"
        ref="listboxRef"
        class="lh-autocomplete__listbox"
        role="listbox"
        :style="dropdownStyle"
      >
        <li
          v-for="(option, index) in suggestions"
          :id="`${listboxId}-option-${index}`"
          :key="index"
          class="lh-autocomplete__option"
          :class="{
            'lh-autocomplete__option--highlighted': highlightedIndex === index,
            'lh-autocomplete__option--disabled': option.disabled,
          }"
          role="option"
          :aria-selected="highlightedIndex === index"
          :aria-disabled="option.disabled || undefined"
          @mouseenter="highlightedIndex = index"
          @click="selectOption(option)"
        >
          {{ option.label }}
        </li>
        <li
          v-if="suggestions.length === 0"
          class="lh-autocomplete__empty"
        >
          <slot name="empty">{{ t('autocomplete.noMatch', '无匹配数据') }}</slot>
        </li>
      </ul>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch, type StyleValue } from 'vue'
import {
  filterSuggestions,
  getAutocompleteOptionId,
  getAutocompleteOptionValue,
  type LhAutocompleteOption,
} from '@lh-ui/share/core/autocomplete'
import { isEscapeKey, LH_KEYS, sxToStyle } from '@lh-ui/share/core/shared'
import { generateId } from '@lh-ui/share/utils'
import { useLhZIndex } from '~/composables'
import { lhlocale } from '~/locale'
import { LH_FORM_ITEM_CONTEXT_KEY } from '~/components/form/src/types'
import type { LhAutocompleteProps } from './types'

defineOptions({ name: 'LhAutocomplete' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhAutocompleteProps>(), {
  modelValue: '',
  options: () => [],
  caseSensitive: false,
  trim: true,
  placeholder: '',
  disabled: false,
  openOnFocus: true,
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  /** 选中某个建议项，参数为提交值与原选项 */
  select: [value: string | number, option: LhAutocompleteOption]
}>()

const rootRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const listboxRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const highlightedIndex = ref(-1)
const formItem = inject(LH_FORM_ITEM_CONTEXT_KEY, null)
const { zIndex } = useLhZIndex()
const listboxId = generateId('lh-autocomplete-listbox')

// 浮层teleport到 body：与 select 同款，避免被父级 overflow / transform 裁切
const teleportTarget = computed(() =>
  typeof document === 'undefined' ? 'body' : document.body,
)

// 内部值 + watch 回写：受控与非受控双模式。直接 :value 绑定 modelValue 时，
// 父级未回写（如非受控用法）会在重渲染时把输入框刷回旧值；内部 ref 保持
// DOM 稳定，modelValue 变化时再同步回来
const innerValue = ref(props.modelValue ?? '')
watch(
  () => props.modelValue,
  (value) => {
    if ((value ?? '') !== innerValue.value) innerValue.value = value ?? ''
  },
)

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const ariaLabelText = computed(
  () => props.ariaLabel ?? t('autocomplete.label', '自动补全'),
)

const suggestions = computed(() =>
  filterSuggestions(props.options, innerValue.value, {
    caseSensitive: props.caseSensitive,
    trim: props.trim,
  }),
)

const highlightedId = computed(() =>
  getAutocompleteOptionId(listboxId, highlightedIndex.value),
)

const dropdownStyle = computed<StyleValue>(() => {
  if (!isOpen.value || !rootRef.value) return {}
  const rect = rootRef.value.getBoundingClientRect()
  return {
    position: 'fixed',
    top: `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    zIndex: zIndex.value,
  }
})

function updatePosition() {
  const forceRect = rootRef.value?.getBoundingClientRect()
  if (forceRect && listboxRef.value) {
    listboxRef.value.style.top = `${forceRect.bottom + 4}px`
    listboxRef.value.style.left = `${forceRect.left}px`
    listboxRef.value.style.width = `${forceRect.width}px`
  }
}

function open() {
  if (props.disabled || isOpen.value) return
  isOpen.value = true
  highlightedIndex.value = -1
}

function close() {
  isOpen.value = false
  highlightedIndex.value = -1
}

function selectOption(option: LhAutocompleteOption) {
  if (option.disabled) return
  const value = getAutocompleteOptionValue(option)
  emit('update:modelValue', String(value))
  emit('change', String(value))
  emit('select', value, option)
  close()
}

function nextHighlight(direction: 1 | -1) {
  const list = suggestions.value
  if (list.length === 0) return
  let index = highlightedIndex.value
  for (let step = 0; step < list.length; step += 1) {
    index = (index + direction + list.length) % list.length
    if (!list[index].disabled) {
      highlightedIndex.value = index
      return
    }
  }
}

function handleInput(event: Event) {
  innerValue.value = (event.target as HTMLInputElement).value
  emit('update:modelValue', innerValue.value)
  emit('change', innerValue.value)
  open()
}

function handleFocus() {
  if (props.openOnFocus) open()
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  if (event.key === LH_KEYS.ArrowDown || event.key === LH_KEYS.ArrowUp) {
    event.preventDefault()
    if (!isOpen.value) open()
    else nextHighlight(event.key === LH_KEYS.ArrowDown ? 1 : -1)
    return
  }
  if (event.key === LH_KEYS.Enter && isOpen.value && highlightedIndex.value >= 0) {
    event.preventDefault()
    const option = suggestions.value[highlightedIndex.value]
    if (option) selectOption(option)
    return
  }
  if (isEscapeKey(event)) close()
}

function handleDocumentClick(event: MouseEvent) {
  const listbox = listboxRef.value
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    if (!listbox || !listbox.contains(event.target as Node)) close()
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  window.addEventListener('scroll', updatePosition, true)
  window.addEventListener('resize', updatePosition)
})
onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
  window.removeEventListener('scroll', updatePosition, true)
  window.removeEventListener('resize', updatePosition)
})

defineExpose({ open, close, isOpen })
</script>
