<template>
  <div
    :class="[
      'lh-input__wrapper',
      ...wrapperModifiers,
      {
        'lh-input__wrapper--disabled': props.disabled,
        'lh-input__wrapper--focused': isFocused,
      },
    ]"
  :style="componentStyle">
    <!-- Label（类名与浮动判定由 core 纯函数产出：float 聚焦/有值浮起，静态位置不浮） -->
    <label
      v-if="props.label"
      :class="labelClasses"
      :style="labelStyle"
    >
      {{ props.label }}
    </label>

    <!-- Textarea -->
    <template v-if="isTextarea">
      <div :class="['lh-input', 'lh-input--textarea', `lh-input--${props.size}`, { 'lh-input--disabled': props.disabled }]">
        <textarea
          :class="'lh-input__inner'"
          :style="nativeElStyle"
          :value="inputValue"
          :disabled="props.disabled"
          :readonly="props.readonly"
          :aria-invalid="ariaInvalid"
          :placeholder="placeholderText"
          :maxlength="props.maxlength"
          :minlength="props.minlength"
          :data-autosize="props.autosize"
          :rows="props.rows"
          :name="props.name"
          :tabindex="props.tabindex"
          :form="props.form"
          @input="onInput"
          @change="onChange"
          @focus="onFocus"
          @blur="onBlur"
          @keydown="onKeyDown"
        />
      </div>
      <span v-if="showsWordLimit" class="lh-input__count">
        {{ wordCount }}
      </span>
    </template>

    <!-- Input -->
    <template v-else>
      <div
        :class="[
          'lh-input',
          `lh-input--${props.size}`,
          {
            'lh-input--prefix': props.prefixIcon,
            'lh-input--suffix': props.suffixIcon || props.clearable,
            'lh-input--disabled': props.disabled,
          },
        ]"
      >
        <span v-if="props.prefixIcon" class="lh-input__prefix">
          <slot name="prefix">
            <LhIcon :name="props.prefixIcon" />
          </slot>
        </span>
        <input
          :class="'lh-input__inner'"
          :type="props.nativeType ?? props.type"
          :style="nativeElStyle"
          :value="inputValue"
          :disabled="props.disabled"
          :readonly="props.readonly"
          :aria-invalid="ariaInvalid"
          :placeholder="placeholderText"
          :maxlength="props.maxlength"
          :minlength="props.minlength"
          :autofocus="props.autofocus"
          :autocomplete="props.autocomplete"
          :name="props.name"
          :tabindex="props.tabindex"
          :form="props.form"
          @input="onInput"
          @change="onChange"
          @focus="onFocus"
          @blur="onBlur"
          @keydown="onKeyDown"
        />
        <span v-if="props.suffixIcon || props.clearable" class="lh-input__suffix">
          <slot name="suffix">
            <LhIcon
              v-if="props.suffixIcon"
              :name="props.suffixIcon"
            />
            <svg
              v-if="props.clearable && inputValue"
              class="lh-input__suffix-icon lh-input__clear"
              viewBox="0 0 24 24"
              fill="currentColor"
              @click.stop="onClear"
            >
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </slot>
        </span>
      </div>
      <span v-if="showsWordLimit" class="lh-input__count">
        {{ wordCount }}
      </span>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { computed, watch } from 'vue'
import { getInputLabelClassNames, getInputWrapperModifiers } from '@lh-ui/share/core/input'
import { useLhInput } from './index'
import type { LhInputProps } from './types'
import LhIcon from '../../icon'
import { lhlocale } from '~/locale'

defineOptions({
  name: 'LhInput',
})

const props = withDefaults(defineProps<LhInputProps>(), {
  type: 'text',
  size: 'medium',
  disabled: false,
  readonly: false,
  clearable: false,
  showWordLimit: false,
  autofocus: false,
  autosize: false,
  resize: 'vertical',
  labelPosition: 'float',
  labelWidth: undefined,
  themeVars: undefined,
  bgPattern: undefined,
  sx: undefined,
})

const emits = defineEmits<{
  'update:modelValue': [val: string]
  input: [val: string, e: Event]
  change: [val: string, e: Event]
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  clear: []
  keydown: [e: KeyboardEvent]
}>()

const { inputValue, componentStyle, isTextarea, isFocused, ariaInvalid, showsWordLimit, wordCount, handleInput, handleClear } = useLhInput(props)

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

// placeholder 未传时用语言包兜底；有 label 时占位与浮动标签冲突，保持空
const placeholderText = computed(() =>
  props.label ? '' : props.placeholder || t('input.placeholder', '请输入'),
)

// label 类名与 wrapper 修饰类：core 纯函数产出（浮动判定 / 静态位置布局类）
const labelClasses = computed(() =>
  getInputLabelClassNames({
    value: inputValue.value,
    isFocused: isFocused.value,
    labelPosition: props.labelPosition ?? 'float',
  }),
)

const wrapperModifiers = computed(() =>
  getInputWrapperModifiers({
    value: inputValue.value,
    label: props.label ?? '',
    labelPosition: props.labelPosition ?? 'float',
  }),
)

// labelWidth 仅行内位置（left/right）生效：数字按 px，字符串原样
const labelStyle = computed(() => {
  if (!props.labelWidth || (props.labelPosition !== 'left' && props.labelPosition !== 'right')) {
    return undefined
  }
  return {
    width: typeof props.labelWidth === 'number' ? `${props.labelWidth}px` : props.labelWidth,
    'max-width': 'none',
  }
})

// 原生元素样式：resize 控制拉伸方向（默认 vertical 与样式表现则一致），inputStyle 透传且可覆盖
const nativeElStyle = computed(() => ({
  resize: props.resize,
  ...(props.inputStyle ?? {}),
}))

// Sync external modelValue changes
watch(() => props.modelValue, (val) => {
  inputValue.value = val ?? ''
})

const onInput = (e: Event) => {
  handleInput(e)
  emits('update:modelValue', inputValue.value)
  emits('input', inputValue.value, e)
}

const onChange = (e: Event) => {
  emits('change', inputValue.value, e)
}

const onFocus = (e: FocusEvent) => {
  isFocused.value = true
  emits('focus', e)
}

const onBlur = (e: FocusEvent) => {
  isFocused.value = false
  emits('blur', e)
}

const onClear = (e: MouseEvent) => {
  handleClear(e)
  emits('update:modelValue', '')
  emits('clear')
}

const onKeyDown = (e: KeyboardEvent) => {
  emits('keydown', e)
}
</script>\n