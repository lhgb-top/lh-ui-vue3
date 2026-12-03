<template>
  <span
    class="lh-barcode"
    :style="rootStyle"
    role="img"
    :aria-label="ariaLabel"
  >
    <svg
      v-if="result"
      class="lh-barcode__svg"
      :width="svgWidth"
      :height="props.height"
      :viewBox="`0 0 ${modules} 1`"
      preserveAspectRatio="none"
    >
      <rect
        v-if="props.bgColor"
        :width="modules"
        :height="1"
        :fill="props.bgColor"
      />
      <path
        class="lh-barcode__path"
        :d="path"
        :style="pathStyle"
      />
    </svg>
    <span
      v-if="props.showText && text"
      class="lh-barcode__text"
    >{{ text }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLhBarcode } from './index'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { LH_BARCODE_DEFAULTS } from '@lh-ui/share/core/barcode'
import type { LhBarcodeProps } from './types'

defineOptions({ name: 'LhBarcode' })

const props = withDefaults(defineProps<LhBarcodeProps>(), {
  value: '',
  type: LH_BARCODE_DEFAULTS.type,
  height: LH_BARCODE_DEFAULTS.height,
  margin: LH_BARCODE_DEFAULTS.margin,
  color: undefined,
  bgColor: undefined,
  showText: LH_BARCODE_DEFAULTS.showText,
  label: undefined,
  sx: undefined,
})

const {
  result,
  modules,
  path,
  text,
  svgWidth,
  ariaLabel,
} = useLhBarcode(props)

const rootStyle = computed(() => sxToStyle(props.sx))

// 未传 color 时走令牌兜底，不硬编码色值覆盖样式表
const pathStyle = computed(() => ({
  fill: props.color ?? 'var(--lh-text-primary, #1D2129)',
}))
</script>
