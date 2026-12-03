import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  getNoticeBarAria,
  getNoticeBarClassNames,
  noticeLoopText,
  noticeRollDurationMs,
  resolveNoticeBarProps,
  shouldRollNotice,
  splitNoticeLines,
} from '@lh-ui/share/core/notice-bar'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { lhlocale } from '~/locale'
import type { LhNoticeBarProps } from './types'

/** 滚动动画名（与注入的 @keyframes 同名） */
const ROLL_ANIMATION_NAME = 'lh-notice-roll'

/** @keyframes 注入标记：每个 document 只注入一次（渲染层驱动，share 样式表有意不含动画） */
let rollKeyframesInjected = false
function ensureRollKeyframes() {
  if (rollKeyframesInjected || typeof document === 'undefined') return
  const style = document.createElement('style')
  // 无缝循环：内容复制为两份后，平移恰好 -50% 接回起点
  style.textContent = `@keyframes ${ROLL_ANIMATION_NAME} { from { transform: translateX(0); } to { transform: translateX(-50%); } }`
  document.head.appendChild(style)
  rollKeyframesInjected = true
}

/** 环境是否支持 CSS animation（不支持时走 rAF 兜底） */
function supportsCssAnimation(): boolean {
  if (typeof document === 'undefined') return false
  return 'animation' in document.createElement('span').style
}

/**
 * NoticeBar Composable
 *
 * 滚动几何全部委托 core 纯函数（拆行 / 是否溢出 / 时长换算 / 复制份数），
 * 本层只补 DOM 测量、CSS animation（@keyframes 平移 -50% 无缝循环）
 * 与 rAF 兜底两套驱动。
 */
export function useLhNoticeBar(
  props: LhNoticeBarProps,
  emit: (event: string, ...args: any[]) => void,
) {
  const viewportRef = ref<HTMLElement | null>(null)
  const contentRef = ref<HTMLElement | null>(null)
  /** 关闭后整体卸载（closeable） */
  const closed = ref(false)

  // 依赖响应式版本号：切换语言时触发重渲染
  const t = (path: string, fallback?: string) => {
    void lhlocale.version.value
    return lhlocale.t(path, fallback)
  }

  const resolved = computed(() => resolveNoticeBarProps(props))
  const lines = computed(() => splitNoticeLines(props.text))
  /** 当前播报条目下标（多行逐条滚动） */
  const lineIndex = ref(0)

  const containerWidth = ref(0)
  const contentWidth = ref(0)

  const lineText = computed(() => lines.value[lineIndex.value] ?? '')

  const rootClassNames = computed(() =>
    getNoticeBarClassNames({
      mode: resolved.value.mode,
      closeable: resolved.value.closeable,
    }),
  )

  const ariaLabel = computed(() => getNoticeBarAria(props.label))
  const rootStyle = computed(() => sxToStyle(props.sx ?? {}))

  const rolling = computed(() =>
    shouldRollNotice(resolved.value.mode, contentWidth.value, containerWidth.value),
  )
  const duration = computed(() =>
    noticeRollDurationMs(contentWidth.value, containerWidth.value, resolved.value.speed),
  )
  /** 渲染文本：滚动态复制为两份（无缝循环），静态单份 */
  const displayText = computed(() =>
    rolling.value
      ? noticeLoopText(lineText.value, contentWidth.value, containerWidth.value)
      : lineText.value,
  )

  /** 驱动样式：CSS animation（时长 = core 的距离 / 速率换算，首播延迟透传） */
  const contentStyle = computed(() => {
    if (!rolling.value) return {}
    return {
      animation: `${ROLL_ANIMATION_NAME} ${duration.value}ms linear ${resolved.value.delay}ms infinite`,
    }
  })

  /** 测量容器 / 内容宽度；滚动态内容已复制两份，scrollWidth 翻倍会污染时长换算，只测静态单份 */
  function measure() {
    if (!viewportRef.value || !contentRef.value) return
    if (rolling.value) return
    containerWidth.value = viewportRef.value.clientWidth
    contentWidth.value = contentRef.value.scrollWidth
  }

  /** 一个滚动循环结束：多行切下一条，并抛 replay */
  function onLoopEnd() {
    if (lines.value.length > 1) {
      lineIndex.value = (lineIndex.value + 1) % lines.value.length
    }
    emit('replay')
  }

  // ── rAF 兜底：不支持 CSS animation 的环境用逐帧位移模拟同一曲线 ──
  let rafId: number | null = null
  let rafStart: number | null = null
  let rafLoops = 0

  function stopRafLoop() {
    if (rafId != null) cancelAnimationFrame(rafId)
    rafId = null
    rafStart = null
    rafLoops = 0
    if (contentRef.value) contentRef.value.style.transform = ''
  }

  function startRafLoop() {
    if (rafId != null) return
    rafStart = null
    rafLoops = 0
    const step = (ts: number) => {
      const content = contentRef.value
      if (!content || !rolling.value) {
        stopRafLoop()
        return
      }
      if (rafStart == null) rafStart = ts + resolved.value.delay
      const elapsed = ts - rafStart
      if (elapsed < 0) {
        rafId = requestAnimationFrame(step)
        return
      }
      const dur = duration.value
      if (dur > 0) {
        // 与 CSS animation 同构：0 → -50% 线性位移
        const progress = (elapsed % dur) / dur
        content.style.transform = `translateX(${-50 * progress}%)`
        const loops = Math.floor(elapsed / dur)
        if (loops > rafLoops) {
          rafLoops = loops
          onLoopEnd()
        }
      }
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
  }

  watch(rolling, (val) => {
    if (val) {
      ensureRollKeyframes()
      if (!supportsCssAnimation()) startRafLoop()
    } else {
      stopRafLoop()
    }
  })

  // 文案变化：重置关闭态与播报条目，重新测量几何
  watch(
    () => props.text,
    () => {
      closed.value = false
      lineIndex.value = 0
      nextTick(measure)
    },
  )

  watch(
    () => props.mode,
    () => nextTick(measure),
  )

  onMounted(() => {
    measure()
  })

  onBeforeUnmount(() => {
    stopRafLoop()
  })

  function handleClose() {
    closed.value = true
    stopRafLoop()
    emit('close')
  }

  return {
    viewportRef,
    contentRef,
    closed,
    rootClassNames,
    rootStyle,
    ariaLabel,
    displayText,
    contentStyle,
    closeLabel: computed(() => t('ariaLabels.close', '关闭')),
    onLoopEnd,
    handleClose,
  }
}
