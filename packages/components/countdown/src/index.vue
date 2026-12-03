<template>
  <span
    :class="countdownClasses"
    :style="sxStyle"
    v-bind="countdownAria"
  >
    <template
      v-for="(seg, index) in segments"
      :key="index"
    >
      <span
        v-if="isToken(seg)"
        class="lh-countdown__value"
      >{{ values[seg] }}</span>
      <span
        v-else
        class="lh-countdown__sep"
      >{{ seg }}</span>
    </template>
    <slot></slot>
  </span>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  computeRemaining,
  formatCountdown,
  getCountdownAria,
  getCountdownClassNames,
  parseCountdownFormat,
} from '@lh-ui/share/core/countdown'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhCountdownProps } from './types'

defineOptions({ name: 'LhCountdown' })

const props = withDefaults(defineProps<LhCountdownProps>(), {
  modelValue: undefined,
  time: undefined,
  format: 'HH:mm:ss',
  autoStart: true,
  millisecond: false,
  disabled: false,
  ariaLabel: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  /** 剩余毫秒变化（非受控模式每步回调） */
  change: [value: number]
  /** 倒计时归零 */
  finish: []
}>()

/** 令牌段集合（parseCountdownFormat 的产物里属令牌的片段） */
const TOKENS = new Set(['DD', 'HH', 'mm', 'ss', 'S'])

const segments = computed(() => parseCountdownFormat(props.format))

function isToken(seg: string): boolean {
  return TOKENS.has(seg)
}

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

/** 显示值（受控直显 modelValue；非受控由 ticker 推进） */
const remaining = ref(props.modelValue ?? props.time ?? 0)

const countdownClasses = computed(() =>
  getCountdownClassNames({ disabled: props.disabled }),
)

const formatted = computed(() => formatCountdown(remaining.value, props.format))

const values = computed(() => {
  // 各令牌取本位值：与 core formatCountdown 的口径完全一致
  // （无 DD 时 HH 承载总小时数可超 24；S 毫秒三位补零）
  const clamped = Number.isFinite(remaining.value) && remaining.value > 0
    ? Math.floor(remaining.value)
    : 0
  const hasDays = props.format.includes('DD')
  const pad = (n: number, width = 2) => String(n).padStart(width, '0')
  return {
    DD: pad(Math.floor(clamped / 86_400_000)),
    HH: pad(hasDays ? Math.floor(clamped / 3_600_000) % 24 : Math.floor(clamped / 3_600_000)),
    mm: pad(Math.floor(clamped / 60_000) % 60),
    ss: pad(Math.floor(clamped / 1_000) % 60),
    S: pad(clamped % 1000, 3),
  }
})

const countdownAria = computed(() =>
  getCountdownAria({ label: props.ariaLabel, formatted: formatted.value }),
)

// ── 非受控驱动（墙钟差值，后台不漂移） ──────────────────────────────
let endAt = 0
let pausedRemaining = 0
let timer: ReturnType<typeof setInterval> | null = null

function isControlled(): boolean {
  return props.modelValue !== undefined
}

function step(): void {
  const next = computeRemaining(endAt, Date.now())
  remaining.value = next
  emit('change', next)
  if (next <= 0) {
    stopTicker()
    emit('finish')
  }
}

function startTicker(): void {
  if (timer !== null || isControlled() || props.disabled) return
  const interval = props.millisecond ? 16 : 250
  timer = setInterval(step, interval)
  step()
}

function stopTicker(): void {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

/** 开始 / 恢复（非受控模式；pausedRemaining 为 0 时按 time 重新起算） */
function start(): void {
  if (isControlled() || props.disabled) return
  const base = pausedRemaining > 0 ? pausedRemaining : (props.time ?? 0)
  endAt = Date.now() + base
  pausedRemaining = 0
  startTicker()
}

/** 暂停（记住剩余，供恢复） */
function pause(): void {
  if (isControlled()) return
  pausedRemaining = Math.max(0, endAt - Date.now())
  stopTicker()
}

/** 重置：回到 time 总时长，autoStart 时立即重启 */
function reset(): void {
  if (isControlled()) return
  stopTicker()
  pausedRemaining = 0
  remaining.value = props.time ?? 0
  emit('change', remaining.value)
  if (props.autoStart) start()
}

watch(
  () => props.modelValue,
  (value) => {
    // 受控直显：外部推进剩余毫秒，组件不自驱动
    if (value !== undefined) {
      stopTicker()
      remaining.value = value
    }
  },
)

onMounted(() => {
  if (!isControlled() && props.autoStart && !props.disabled) start()
})

onBeforeUnmount(stopTicker)

defineExpose({ start, pause, reset })
</script>
