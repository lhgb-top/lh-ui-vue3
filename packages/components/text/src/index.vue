<template>
  <component
    :is="renderTag"
    :class="textClasses"
    :style="[ellipsisStyle, sxStyle]"
    v-bind="textAria"
  >
    <span
      ref="contentRef"
      class="lh-text__content"
    ><slot></slot></span>
    <button
      v-if="props.copyable && !props.disabled"
      :id="copyButtonId"
      type="button"
      class="lh-text__copy"
      :class="{ 'lh-text__copy--copied': copied }"
      :aria-label="copyButtonLabel"
      @click="handleCopy"
    >
      {{ copied ? t('text.copied', '已复制') : t('text.copy', '复制') }}
    </button>
  </component>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  getEllipsisStyle,
  getTextAria,
  getTextClassNames,
  getTextTag,
} from '@lh-ui/share/core/text'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { generateId } from '@lh-ui/share/utils'
import { lhlocale } from '~/locale'
import type { LhTextProps } from './types'

defineOptions({ name: 'LhText' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhTextProps>(), {
  level: undefined,
  type: undefined,
  strong: false,
  italic: false,
  underline: false,
  mark: false,
  code: false,
  ellipsis: false,
  copyable: false,
  copyLabel: undefined,
  disabled: false,
  tag: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  /** 复制按钮点击，参数为实际写入的文本（插槽渲染内容） */
  copy: [text: string]
}>()

const contentRef = ref<HTMLElement | null>(null)
const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const copyButtonId = generateId('lh-text-copy')

// 自定义 tag 优先于级别默认（getTextTag 只认 level，tag 覆盖是 UI 层职责）
const renderTag = computed(() => props.tag || getTextTag(props.level))

const textClasses = computed(() =>
  getTextClassNames({
    level: props.level,
    type: props.type,
    strong: props.strong,
    italic: props.italic,
    underline: props.underline,
    mark: props.mark,
    code: props.code,
    ellipsis: props.ellipsis,
    disabled: props.disabled,
  }),
)

const ellipsisStyle = computed(() => getEllipsisStyle(props.ellipsis))

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const textAria = computed(() =>
  getTextAria({ copyButtonId: props.copyable ? copyButtonId : undefined }),
)

const copyButtonLabel = computed(
  () =>
    props.copyLabel ??
    (copied.value ? t('text.copied', '已复制') : t('text.copy', '复制')),
)

async function handleCopy() {
  if (props.disabled) return
  const text = contentRef.value?.textContent ?? ''
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(text)
    }
  } catch {
    // 剪贴板不可用（非 https / 无权限）时静默降级：仍切到「已复制」并抛事件，
    // 业务层可依 copy 事件自行兜底
  }
  copied.value = true
  emit('copy', text)
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2000)
}
</script>
