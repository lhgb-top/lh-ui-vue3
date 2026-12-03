<template>
  <div :class="rootClasses" :style="sxStyle" v-bind="ariaAttrs">
    <svg
      class="lh-circle-progress__svg"
      :width="size"
      :height="size"
      :viewBox="`0 0 ${size} ${size}`"
      :style="svgStyle"
    >
      <defs v-if="isGradient">
        <linearGradient
          :id="gradientId"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          :x2="size"
          :y2="size"
        >
          <stop
            v-for="(c, i) in colors"
            :key="i"
            :offset="String(i / (colors.length - 1))"
            :stop-color="c"
          />
        </linearGradient>
      </defs>
      <circle
        class="lh-circle-progress__track"
        :cx="center.cx"
        :cy="center.cy"
        :r="radius"
        fill="none"
        :stroke-width="strokeWidth"
        :style="trackStyle"
      />
      <circle
        class="lh-circle-progress__arc"
        :cx="center.cx"
        :cy="center.cy"
        :r="radius"
        fill="none"
        :stroke-width="strokeWidth"
        :stroke-dasharray="dash.dasharray"
        :stroke-dashoffset="dash.dashoffset"
        :style="arcStyle"
      />
    </svg>
    <div class="lh-circle-progress__text">
      <slot :percentage="percent">{{ text }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import {
  formatCircleText,
  getCircleCenter,
  getCircleCircumference,
  getCircleDashArray,
  getCircleProgressAria,
  getCircleProgressClassNames,
  getCircleRadius,
  getCircleRotation,
  LH_CIRCLE_PROGRESS_DEFAULTS,
  resolveCircleColors,
  resolveCircleProgressProps,
} from '@lh-ui/share/core/circle-progress'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhCircleProgressProps } from './types'

defineOptions({ name: 'LhCircleProgress' })

const props = withDefaults(defineProps<LhCircleProgressProps>(), {
  modelValue: 0,
  size: LH_CIRCLE_PROGRESS_DEFAULTS.size,
  strokeWidth: LH_CIRCLE_PROGRESS_DEFAULTS.strokeWidth,
  color: undefined,
  trackColor: undefined,
  clockwise: LH_CIRCLE_PROGRESS_DEFAULTS.clockwise,
  startAngle: LH_CIRCLE_PROGRESS_DEFAULTS.startAngle,
  showText: LH_CIRCLE_PROGRESS_DEFAULTS.showText,
  format: undefined,
  linecap: LH_CIRCLE_PROGRESS_DEFAULTS.linecap,
  label: undefined,
  sx: undefined,
})

/** 契约归一（钳制 + 默认值）在 core 纯逻辑中完成 */
const resolved = computed(() => resolveCircleProgressProps(props))
const percent = computed(() => resolved.value.percent)
const size = computed(() => resolved.value.size)
const strokeWidth = computed(() => resolved.value.strokeWidth)

const center = computed(() => getCircleCenter(size.value))
const radius = computed(() => getCircleRadius(size.value, strokeWidth.value))
const circumference = computed(() =>
  getCircleCircumference(size.value, strokeWidth.value),
)
const dash = computed(() => getCircleDashArray(circumference.value, percent.value))

// 样式令牌在 share styles 中声明（__track / __arc 的 stroke），组件内联 style
// 仅承载 prop 覆盖与几何变换，优先级高于样式表
const svgStyle = computed(() => {
  const rotation = getCircleRotation(props.startAngle)
  return {
    transform: props.clockwise
      ? `rotate(${rotation}deg)`
      : `rotate(${rotation}deg) scaleX(-1)`,
    transformOrigin: 'center',
  }
})

const colorRes = computed(() => resolveCircleColors(props.color))
const isGradient = computed(() => colorRes.value.isGradient)
const colors = computed(() => colorRes.value.colors)
const gradientId = `lh-circle-gradient-${useId()}`

const trackStyle = computed(() =>
  props.trackColor ? { stroke: props.trackColor } : undefined,
)

// 未传 color 时 solid 为空：交 undefined 让样式表令牌兜底
const arcStyle = computed(() => ({
  stroke: isGradient.value ? `url(#${gradientId})` : colorRes.value.solid || undefined,
  strokeLinecap: props.linecap,
}))

// 文案消费钳制后的百分比（与 dasharray / aria 同口径）
const text = computed(() => formatCircleText(percent.value, props.format))

const rootClasses = computed(() =>
  getCircleProgressClassNames({ showText: props.showText }),
)
const sxStyle = computed(() => sxToStyle(props.sx))
const ariaAttrs = computed(() =>
  getCircleProgressAria({ percentage: props.modelValue ?? 0, label: props.label }),
)
</script>
