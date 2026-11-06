<template>
  <div
    :class="inputTagClasses"
    :style="sxStyle"
    @click="focusInput"
  >
    <span
      v-for="(tag, index) in tags"
      :key="`${tag}-${index}`"
      class="lh-input-tag__tag"
    >
      <span class="lh-input-tag__tag-text">{{ tag }}</span>
      <button
        v-if="!props.readonly && !props.disabled"
        type="button"
        class="lh-input-tag__tag-close"
        :aria-label="t('ariaLabels.removeTag', '移除标签')"
        @click.stop="removeTag(index)"
      >
        ×
      </button>
    </span>
    <input
      ref="inputRef"
      v-model="inputValue"
      class="lh-input-tag__input"
      :placeholder="tags.length === 0 ? props.placeholder : ''"
      :readonly="props.readonly"
      :disabled="props.disabled"
      :aria-label="ariaLabelText"
      :aria-invalid="!!formItem?.errorMessage || undefined"
      @keydown="handleKeydown"
      @blur="handleBlur"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import {
  getInputTagClassNames,
  insertInputTag,
  isInputTagTriggerKey,
  removeInputTag,
} from '@lh-ui/share/core/input-tag'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { lhlocale } from '~/locale'
import { LH_FORM_ITEM_CONTEXT_KEY } from '~/components/form/src/types'
import type { LhInputTagProps } from './types'

defineOptions({ name: 'LhInputTag' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhInputTagProps>(), {
  modelValue: () => [],
  trigger: 'enter',
  placeholder: '',
  max: 0,
  allowDuplicate: false,
  readonly: false,
  disabled: false,
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
  change: [value: string[]]
  /** 提交单个标签 */
  add: [tag: string]
  /** 移除单个标签 */
  remove: [tag: string]
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const inputValue = ref('')
const formItem = inject(LH_FORM_ITEM_CONTEXT_KEY, null)

const tags = computed(() => props.modelValue ?? [])

const inputTagClasses = computed(() =>
  getInputTagClassNames({
    max: props.max,
    allowDuplicate: props.allowDuplicate,
    readonly: props.readonly,
    disabled: props.disabled,
  }),
)

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const ariaLabelText = computed(
  () => props.ariaLabel ?? t('inputTag.label', '标签输入'),
)

function commit() {
  const result = insertInputTag(tags.value, inputValue.value, {
    max: props.max,
    allowDuplicate: props.allowDuplicate,
  })
  if (!result.inserted) {
    // 空串静默忽略；重复 / 超上限清掉输入交由业务感知（change 不触发）
    if (result.reason !== 'empty') inputValue.value = ''
    return
  }
  emit('update:modelValue', result.tags)
  emit('change', result.tags)
  emit('add', result.tags[result.tags.length - 1])
  inputValue.value = ''
}

function removeTag(index: number) {
  const removed = tags.value[index]
  if (removed === undefined) return
  const next = removeInputTag(tags.value, index)
  emit('update:modelValue', next)
  emit('change', next)
  emit('remove', removed)
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled || props.readonly) return
  // Backspace 在输入为空时删除最后一个标签
  if (event.key === 'Backspace' && inputValue.value === '' && tags.value.length > 0) {
    event.preventDefault()
    removeTag(tags.value.length - 1)
    return
  }
  if (isInputTagTriggerKey(event.key, props.trigger)) {
    // comma / space 作为内容字符时用 Enter 语义触发：comma 直接提交，
    // 但空白不应进入输入框
    if (props.trigger === 'comma' || props.trigger === 'space') event.preventDefault()
    commit()
  }
}

/** 失焦时提交未完成的输入（Enter 提交的标准兜底） */
function handleBlur() {
  if (inputValue.value !== '') commit()
}

function focusInput() {
  if (!props.disabled && !props.readonly) inputRef.value?.focus()
}

defineExpose({ focus: focusInput, commit })
</script>
