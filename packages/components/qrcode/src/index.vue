<template>
  <span class="lh-qrcode" :style="rootStyle" role="img" :aria-label="ariaLabel">
    <svg
      v-if="matrix"
      class="lh-qrcode__svg"
      :width="size"
      :height="size"
      :viewBox="`0 0 ${total} ${total}`"
    >
      <rect
        v-if="bgColor"
        :width="total"
        :height="total"
        :fill="bgColor"
      />
      <path
        class="lh-qrcode__path"
        :d="path"
        :style="pathStyle"
      />
    </svg>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  encodeQrcode,
  qrcodeToSvgPath,
  LH_QRCODE_DEFAULTS,
} from '@lh-ui/share/core/qrcode'
import type { LhQrcodeMatrix } from '@lh-ui/share/core/qrcode'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhQrcodeProps } from './types'

defineOptions({ name: 'LhQrcode' })

const props = withDefaults(defineProps<LhQrcodeProps>(), {
  value: '',
  level: LH_QRCODE_DEFAULTS.level,
  version: LH_QRCODE_DEFAULTS.version,
  margin: LH_QRCODE_DEFAULTS.margin,
  color: undefined,
  bgColor: undefined,
  size: 120,
  label: undefined,
  sx: undefined,
})

/**
 * 矩阵经 computed 派生；空 value 与超容量异常降级为空态（不渲染 svg），
 * 绝不让编码错误冒泡到渲染层
 */
const matrix = computed<LhQrcodeMatrix | null>(() => {
  if (!props.value) return null
  try {
    return encodeQrcode(props.value, {
      level: props.level,
      version: props.version,
      margin: props.margin,
    })
  } catch (err) {
    console.warn('lh-qrcode: 二维码编码失败，降级为空态', err)
    return null
  }
})

/** viewBox 边长 = 模块数 + 两侧静默区 */
const total = computed(() =>
  matrix.value ? matrix.value.size + matrix.value.margin * 2 : 0,
)
/** 深色模块 path 串（坐标已含静默区偏移） */
const path = computed(() => (matrix.value ? qrcodeToSvgPath(matrix.value) : ''))

const ariaLabel = computed(() => props.label ?? '二维码')

// size 透传为 --lh-qrcode-size 令牌（样式表 __svg 消费）+ svg 宽高属性双写
const rootStyle = computed(() => ({
  '--lh-qrcode-size': `${props.size}px`,
  ...sxToStyle(props.sx),
}))

// 未传 color 时走令牌兜底，不硬编码色值覆盖样式表
const pathStyle = computed(() => ({
  fill: props.color ?? 'var(--lh-text-primary, #1D2129)',
}))
</script>
