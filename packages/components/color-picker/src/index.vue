<template>
  <div
    ref="rootRef"
    :class="triggerClasses"
    :style="sxStyle"
    tabindex="0"
    role="button"
    :aria-expanded="isOpen"
    :aria-label="ariaLabelText"
    :aria-invalid="!!formItem?.errorMessage || undefined"
    :aria-disabled="props.disabled || undefined"
    @click="toggle"
    @keydown="handleTriggerKeydown"
  >
    <span
      class="lh-color-picker__swatch"
      :style="{ backgroundColor: displayValue || 'transparent' }"
    ></span>
    <span
      class="lh-color-picker__value"
      :class="{ 'lh-color-picker__value--empty': !displayValue }"
    >{{ displayValue || props.placeholder }}</span>
    <button
      v-if="props.clearable && displayValue && !props.disabled"
      type="button"
      class="lh-color-picker__clear"
      :aria-label="t('ariaLabels.clear', '清除')"
      @click.stop="clear"
    >
      ×
    </button>
    <Teleport :to="teleportTarget">
      <div
        v-if="isOpen"
        ref="panelRef"
        class="lh-color-picker__panel"
        :style="panelStyle"
      >
        <!-- 饱和度 / 明度板 -->
        <div
          ref="saturationRef"
          class="lh-color-picker__saturation"
          :style="saturationStyle"
          @mousedown="startSaturationDrag"
        >
          <span
            class="lh-color-picker__saturation-pointer"
            :style="saturationPointerStyle"
          ></span>
        </div>
        <!-- 色相滑杆 -->
        <div
          ref="hueRef"
          class="lh-color-picker__slider lh-color-picker__hue"
          role="slider"
          :aria-label="t('ariaLabels.hue', '色相')"
          aria-valuemin="0"
          aria-valuemax="360"
          :aria-valuenow="Math.round(hsv.h)"
          tabindex="0"
          @mousedown="startHueDrag"
          @keydown="handleHueKeydown"
        >
          <span
            class="lh-color-picker__slider-thumb"
            :style="{ left: `${(hsv.h / 360) * 100}%` }"
          ></span>
        </div>
        <!-- 透明度滑杆 -->
        <div
          v-if="props.showAlpha"
          ref="alphaRef"
          class="lh-color-picker__slider lh-color-picker__alpha"
          role="slider"
          :aria-label="t('ariaLabels.alpha', '透明度')"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-valuenow="Math.round(hsv.a * 100)"
          tabindex="0"
          @mousedown="startAlphaDrag"
          @keydown="handleAlphaKeydown"
        >
          <span
            class="lh-color-picker__slider-thumb"
            :style="{ left: `${hsv.a * 100}%` }"
          ></span>
        </div>
        <!-- hex / rgb 输入 -->
        <input
          v-model="inputValue"
          class="lh-color-picker__input"
          type="text"
          :aria-label="t('ariaLabels.saturation', '颜色值')"
          @keydown.enter="commitInput"
          @blur="commitInput"
        />
        <!-- 预设色板 -->
        <ul
          v-if="props.predefine && props.predefine.length"
          class="lh-color-picker__predefine"
        >
          <li
            v-for="(color, index) in props.predefine"
            :key="index"
            class="lh-color-picker__predefine-item"
            tabindex="0"
            :style="{ backgroundColor: color }"
            @click="selectPredefine(color)"
            @keydown.enter="selectPredefine(color)"
          ></li>
        </ul>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch, type StyleValue } from 'vue'
import {
  clampColorAlpha,
  clampColorHue,
  formatColor,
  getColorPickerClassNames,
  hsvToRgb,
  isValidColorFormat,
  parseColorString,
  rgbToHsv,
} from '@lh-ui/share/core/color-picker'
import { isEscapeKey, sxToStyle } from '@lh-ui/share/core/shared'
import { useLhZIndex } from '~/composables'
import { lhlocale } from '~/locale'
import { LH_FORM_ITEM_CONTEXT_KEY } from '~/components/form/src/types'
import type { LhColorPickerProps } from './types'

defineOptions({ name: 'LhColorPicker' })

// 依赖响应式版本号：切换语言时触发重渲染
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

const props = withDefaults(defineProps<LhColorPickerProps>(), {
  modelValue: '',
  format: 'hex',
  showAlpha: false,
  predefine: () => [],
  size: 'medium',
  disabled: false,
  clearable: false,
  placeholder: '',
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  clear: []
}>()

const rootRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const saturationRef = ref<HTMLElement | null>(null)
const hueRef = ref<HTMLElement | null>(null)
const alphaRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const formItem = inject(LH_FORM_ITEM_CONTEXT_KEY, null)
const { zIndex } = useLhZIndex()

const teleportTarget = computed(() =>
  typeof document === 'undefined' ? 'body' : document.body,
)

/** 面板内部颜色状态（HSV 驱动，hex 输入直接写 modelValue） */
const hsv = ref({ h: 0, s: 1, v: 1, a: 1 })
const inputValue = ref('')

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const ariaLabelText = computed(
  () => props.ariaLabel ?? t('colorPicker.label', '颜色选择器'),
)

const format = computed(() => (isValidColorFormat(props.format) ? props.format : 'hex'))

/** 当前生效颜色（modelValue 解析失败则为空） */
const currentRgb = computed(() => parseColorString(props.modelValue))

const displayValue = computed(() => {
  if (!currentRgb.value) return ''
  return formatColor(currentRgb.value, format.value)
})

const triggerClasses = computed(() =>
  getColorPickerClassNames({
    size: props.size,
    disabled: props.disabled,
    open: isOpen.value,
  }),
)

const panelStyle = computed<StyleValue>(() => {
  if (!isOpen.value || !rootRef.value) return {}
  const rect = rootRef.value.getBoundingClientRect()
  return {
    position: 'fixed',
    top: `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
    zIndex: zIndex.value,
  }
})

/** 饱和度板背景：当前色相的纯色 + 横向白 → 纵向黑的混合 */
const saturationStyle = computed<StyleValue>(() => ({
  backgroundColor: `hsl(${hsv.value.h}, 100%, 50%)`,
}))

const saturationPointerStyle = computed<StyleValue>(() => ({
  left: `${hsv.value.s * 100}%`,
  top: `${(1 - hsv.value.v) * 100}%`,
}))

function syncFromModel() {
  const rgb = parseColorString(props.modelValue)
  if (rgb) {
    hsv.value = rgbToHsv(rgb)
    inputValue.value = formatColor(rgb, format.value)
  } else {
    inputValue.value = ''
  }
}

watch(
  () => props.modelValue,
  () => syncFromModel(),
  { immediate: true },
)

watch(
  () => props.format,
  () => {
    if (currentRgb.value) inputValue.value = formatColor(currentRgb.value, format.value)
  },
)

function emitColor() {
  const rgb = hsvToRgb(hsv.value)
  const value = formatColor(rgb, format.value)
  emit('update:modelValue', value)
  emit('change', value)
}

function open() {
  if (props.disabled || isOpen.value) return
  isOpen.value = true
  syncFromModel()
}

function close() {
  isOpen.value = false
}

function toggle() {
  if (isOpen.value) close()
  else open()
}

function clear() {
  emit('update:modelValue', '')
  emit('change', '')
  emit('clear')
  close()
}

function selectPredefine(color: string) {
  emit('update:modelValue', color)
  emit('change', color)
}

function commitInput() {
  const rgb = parseColorString(inputValue.value)
  if (rgb) {
    emit('update:modelValue', formatColor(rgb, format.value))
    emit('change', formatColor(rgb, format.value))
  } else {
    inputValue.value = displayValue.value
  }
}

// ── 饱和度板拖拽 ────────────────────────────────────────────────
let dragging: 'saturation' | 'hue' | 'alpha' | null = null

function startSaturationDrag(event: MouseEvent) {
  if (props.disabled) return
  dragging = 'saturation'
  updateSaturationFromEvent(event)
  document.addEventListener('mousemove', onDragMove)
  document.addEventListener('mouseup', onDragEnd)
}

function startHueDrag(event: MouseEvent) {
  if (props.disabled) return
  dragging = 'hue'
  updateHueFromEvent(event)
  document.addEventListener('mousemove', onDragMove)
  document.addEventListener('mouseup', onDragEnd)
}

function startAlphaDrag(event: MouseEvent) {
  if (props.disabled || !props.showAlpha) return
  dragging = 'alpha'
  updateAlphaFromEvent(event)
  document.addEventListener('mousemove', onDragMove)
  document.addEventListener('mouseup', onDragEnd)
}

function updateSaturationFromEvent(event: MouseEvent) {
  const el = saturationRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width)
  const y = Math.min(Math.max(event.clientY - rect.top, 0), rect.height)
  hsv.value.s = Math.round((x / rect.width) * 100) / 100
  hsv.value.v = Math.round((1 - y / rect.height) * 100) / 100
  emitColor()
}

function updateHueFromEvent(event: MouseEvent) {
  const el = hueRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width)
  hsv.value.h = clampColorHue(Math.round((x / rect.width) * 360))
  emitColor()
}

function updateAlphaFromEvent(event: MouseEvent) {
  const el = alphaRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width)
  hsv.value.a = clampColorAlpha(Math.round((x / rect.width) * 100) / 100)
  emitColor()
}

function onDragMove(event: MouseEvent) {
  if (dragging === 'saturation') updateSaturationFromEvent(event)
  else if (dragging === 'hue') updateHueFromEvent(event)
  else if (dragging === 'alpha') updateAlphaFromEvent(event)
}

function onDragEnd() {
  dragging = null
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
}

// ── 键盘（滑杆方向键，APG slider pattern）─────────────────────────
function handleHueKeydown(event: KeyboardEvent) {
  const step = event.shiftKey ? 10 : 1
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault()
    hsv.value.h = clampColorHue(hsv.value.h + step)
    emitColor()
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault()
    hsv.value.h = clampColorHue(hsv.value.h - step)
    emitColor()
  }
}

function handleAlphaKeydown(event: KeyboardEvent) {
  const step = event.shiftKey ? 0.1 : 0.01
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault()
    hsv.value.a = clampColorAlpha(hsv.value.a + step)
    emitColor()
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault()
    hsv.value.a = clampColorAlpha(hsv.value.a - step)
    emitColor()
  }
}

function handleTriggerKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    toggle()
  } else if (isEscapeKey(event)) close()
}

function handleDocumentClick(event: MouseEvent) {
  const panel = panelRef.value
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    if (!panel || !panel.contains(event.target as Node)) close()
  }
}

function updatePosition() {
  const forceRect = rootRef.value?.getBoundingClientRect()
  if (forceRect && panelRef.value) {
    panelRef.value.style.top = `${forceRect.bottom + 4}px`
    panelRef.value.style.left = `${forceRect.left}px`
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
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
})

defineExpose({ open, close, isOpen })
</script>
