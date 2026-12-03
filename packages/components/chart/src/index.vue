<template>
  <div
    ref="containerRef"
    class="lh-chart-host"
    :style="[sxStyle, componentStyle]"
  ></div>
</template>

<script setup lang="ts">
defineOptions({ name: 'LhChart' })

import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { createChart } from '@lh-ui/share/core/chart'
import type { LhChartInstance } from '@lh-ui/share/core/chart'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { useLhConfigContext } from '~/components/config-provider/src/index'
import { useLhComponentTheme } from '~/composables'
import { lhlocale } from '~/locale'
import type { LhChartProps } from './types'

const props = withDefaults(defineProps<LhChartProps>(), {
  type: 'line',
  height: 320,
  smooth: false,
  stack: false,
  round: false,
  legend: true,
  tooltip: true,
  grid: true,
  animated: true,
  precision: 2,
  innerRadius: undefined,
  loading: false,
  ariaLabel: undefined,
  themeVars: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  /** 图例显隐变化（引擎事件转发） */
  (e: 'legend-change', legend: { name: string; hidden: boolean }[]): void
}>()

const containerRef = ref<HTMLElement>()
// shallowRef：引擎实例非响应式数据，避免被 Vue 深度代理
const chart = shallowRef<LhChartInstance | null>(null)

const { componentStyle } = useLhComponentTheme('chart', props, useLhConfigContext())

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

// 依赖响应式版本号：切换语言时触发 options 重算 → setOption 重绘
const t = (path: string, fallback?: string) => {
  void lhlocale.version.value
  return lhlocale.t(path, fallback)
}

/** props → 引擎 options（locale 文案在此映射，语言切换时重算） */
const engineOptions = computed(() => ({
  type: props.type,
  height: props.height,
  smooth: props.smooth,
  stack: props.stack,
  round: props.round,
  legend: props.legend,
  tooltip: props.tooltip,
  grid: props.grid,
  animated: props.animated,
  precision: props.precision,
  innerRadius: props.innerRadius ?? 0,
  loading: props.loading,
  // ariaLabel 缺省时传 undefined：引擎用「系列名 + 图表类型」兜底
  ariaLabel: props.ariaLabel,
  emptyText: t('chart.empty', '暂无数据'),
  loadingText: t('chart.loading', '加载中'),
}))

onMounted(() => {
  if (!containerRef.value) return
  const instance = createChart(containerRef.value, engineOptions.value)
  chart.value = instance
  instance.setOption(props.data, engineOptions.value)
  instance.on('legend-change', (payload) => {
    emit('legend-change', payload.legend)
  })
})

// 数据或配置变化 → setOption（浅合并）
watch(
  () => [props.data, engineOptions.value] as const,
  () => {
    chart.value?.setOption(props.data, engineOptions.value)
  },
  { deep: true },
)

onBeforeUnmount(() => {
  chart.value?.destroy()
  chart.value = null
})
</script>
