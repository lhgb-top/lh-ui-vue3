<template>
  <div
    ref="rootRef"
    :class="[
      'lh-mentions',
      {
        'lh-mentions--open': visible,
        'lh-mentions--disabled': props.disabled,
      },
    ]"
    :style="sxStyle"
  >
    <textarea
      v-if="props.multiline"
      ref="controlRef"
      class="lh-mentions__input"
      :value="innerText"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      role="combobox"
      :aria-expanded="visible"
      :aria-controls="listboxId"
      :aria-activedescendant="highlightedId"
      :aria-label="ariaLabelText"
      :aria-invalid="!!formItem?.errorMessage || undefined"
      aria-haspopup="listbox"
      @input="handleInput"
      @keyup="updateContext"
      @click="updateContext"
      @keydown="handleKeydown"
    ></textarea>
    <input
      v-else
      ref="controlRef"
      class="lh-mentions__input"
      type="text"
      :value="innerText"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      role="combobox"
      :aria-expanded="visible"
      :aria-controls="listboxId"
      :aria-activedescendant="highlightedId"
      :aria-label="ariaLabelText"
      :aria-invalid="!!formItem?.errorMessage || undefined"
      aria-haspopup="listbox"
      @input="handleInput"
      @keyup="updateContext"
      @click="updateContext"
      @keydown="handleKeydown"
    />
    <Teleport :to="teleportTarget">
      <ul
        v-if="visible"
        :id="listboxId"
        ref="listboxRef"
        class="lh-mentions__listbox"
        role="listbox"
        :style="dropdownStyle"
      >
        <li
          v-for="(option, index) in filteredOptions"
          :id="`${listboxId}-option-${index}`"
          :key="index"
          class="lh-mentions__option"
          :class="{
            'lh-mentions__option--highlighted': highlightedIndex === index,
            'lh-mentions__option--disabled': option.disabled,
          }"
          role="option"
          :aria-selected="highlightedIndex === index"
          :aria-disabled="option.disabled || undefined"
          @mouseenter="highlightedIndex = index"
          @mousedown.prevent="selectOption(option)"
        >
          {{ option.label }}
        </li>
        <li
          v-if="filteredOptions.length === 0"
          class="lh-mentions__empty"
        >
          <slot name="empty">{{ t('mentions.noMatch', '无匹配成员') }}</slot>
        </li>
      </ul>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch, type StyleValue } from 'vue'
import {
  filterMentionOptions,
  getMentionContext,
  getMentionOptionId,
  insertMention,
  type LhMentionContext,
  type LhMentionOption,
} from '@lh-ui/share/core/mentions'
import { isEscapeKey, LH_KEYS, sxToStyle } from '@lh-ui/share/core/shared'
import { generateId } from '@lh-ui/share/utils'
import { useLhZIndex } from '~/composables'
import { lhlocale } from '~/locale'
import { LH_FORM_ITEM_CONTEXT_KEY } from '~/components/form/src/types'
import type { LhMentionsProps } from './types'

defineOptions({ name: 'LhMentions' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhMentionsProps>(), {
  modelValue: '',
  options: () => [],
  prefix: '@',
  placeholder: '',
  disabled: false,
  multiline: false,
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  /** 选中某个提及项 */
  select: [option: LhMentionOption]
}>()

const rootRef = ref<HTMLElement | null>(null)
const controlRef = ref<HTMLInputElement | HTMLTextAreaElement | null>(null)
const formItem = inject(LH_FORM_ITEM_CONTEXT_KEY, null)
const listboxRef = ref<HTMLElement | null>(null)
const visible = ref(false)
const highlightedIndex = ref(-1)
const context = ref<LhMentionContext>({ active: false, prefixIndex: -1, searchText: '', end: -1 })
const { zIndex } = useLhZIndex()
const listboxId = generateId('lh-mentions-listbox')

const teleportTarget = computed(() =>
  typeof document === 'undefined' ? 'body' : document.body,
)

// 内部值 + watch 回写：受控与非受控双模式（同 autocomplete，防未回写时重渲染刷回旧值）
const innerText = ref(props.modelValue ?? '')
watch(
  () => props.modelValue,
  (value) => {
    if ((value ?? '') !== innerText.value) innerText.value = value ?? ''
  },
)

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const ariaLabelText = computed(() => props.ariaLabel ?? t('mentions.label', '@提及'))

const filteredOptions = computed(() =>
  context.value.active
    ? filterMentionOptions(props.options, context.value.searchText)
    : [],
)

const highlightedId = computed(() =>
  getMentionOptionId(listboxId, highlightedIndex.value),
)

const dropdownStyle = computed<StyleValue>(() => {
  if (!visible.value || !rootRef.value) return {}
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

/** 依据光标位置刷新提及上下文与面板状态 */
function updateContext() {
  const control = controlRef.value
  if (!control) return
  const caret = control.selectionStart ?? 0
  const next = getMentionContext(control.value, caret, props.prefix)
  const changed = next.active !== context.value.active || next.searchText !== context.value.searchText
  context.value = next
  if (next.active && changed) {
    visible.value = true
    highlightedIndex.value = -1
    updatePosition()
  } else if (!next.active && visible.value) {
    visible.value = false
    highlightedIndex.value = -1
  }
}

function close() {
  visible.value = false
  highlightedIndex.value = -1
}

function selectOption(option: LhMentionOption) {
  if (option.disabled) return
  const { text, caret } = insertMention(innerText.value, context.value, option, props.prefix)
  emit('update:modelValue', text)
  emit('change', text)
  emit('select', option)
  close()
  // 光标落到提及之后（下一帧 DOM 更新完成后再聚焦设位）
  requestAnimationFrame(() => {
    const control = controlRef.value
    if (control) {
      control.focus()
      control.setSelectionRange(caret, caret)
    }
  })
}

function nextHighlight(direction: 1 | -1) {
  const list = filteredOptions.value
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
  innerText.value = (event.target as HTMLInputElement | HTMLTextAreaElement).value
  emit('update:modelValue', innerText.value)
  emit('change', innerText.value)
  updateContext()
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  if (event.key === LH_KEYS.ArrowDown || event.key === LH_KEYS.ArrowUp) {
    if (!visible.value) return
    event.preventDefault()
    nextHighlight(event.key === LH_KEYS.ArrowDown ? 1 : -1)
    return
  }
  if (event.key === LH_KEYS.Enter && visible.value && highlightedIndex.value >= 0) {
    event.preventDefault()
    const option = filteredOptions.value[highlightedIndex.value]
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

defineExpose({ updateContext, close })
</script>
