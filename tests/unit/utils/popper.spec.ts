import { describe, expect, it, beforeAll, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref, type Ref } from 'vue'
import { useLhPopper } from '~/composables'
import type { LhPlacement } from '@lh-ui/share/core/shared/popper'

/** 给元素挂一个固定的 getBoundingClientRect（jsdom 默认全 0） */
function stubRect(
  el: HTMLElement,
  r: { top: number; left: number; right: number; bottom: number },
) {
  el.getBoundingClientRect = () =>
    ({
      top: r.top,
      left: r.left,
      width: r.right - r.left,
      height: r.bottom - r.top,
      right: r.right,
      bottom: r.bottom,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }) as DOMRect
}

/** 弹出层几何取 offsetWidth/offsetHeight（jsdom 默认 0），单独打桩 */
function stubSize(el: HTMLElement, width: number, height: number) {
  Object.defineProperty(el, 'offsetWidth', { value: width, configurable: true })
  Object.defineProperty(el, 'offsetHeight', { value: height, configurable: true })
}

interface MountResult {
  wrapper: ReturnType<typeof mount>
  trigger: HTMLElement
  popper: HTMLElement
  visible: Ref<boolean>
  placement: Ref<LhPlacement>
  style: () => Record<string, string>
  actual: () => LhPlacement
  updatePosition: () => void
}

/**
 * composable 的 visible watcher 在 flush 内再 `nextTick(updatePosition)`：
 * spec 侧单次 `await nextTick()` 拿到的是 resolvedPromise，其 continuation
 * 会排在 watcher 链式回调之前执行，断言因此早于定位计算。两次 tick 可确保
 * 链式回调先跑完（placement 切换的 watch 同理）。
 */
async function settled() {
  await nextTick()
  await nextTick()
}

function mountPopper(opts: {
  placement?: LhPlacement
  gap?: number
  flip?: boolean
  shift?: boolean
  onScrollOut?: () => void
} = {}): MountResult {
  const triggerRef = ref<HTMLElement | null>(null)
  const popperRef = ref<HTMLElement | null>(null)
  const visible = ref(false)
  const placement = ref<LhPlacement>(opts.placement ?? 'bottom')
  const captured = {
    popperStyle: ref<Record<string, string>>({}),
    actualPlacement: ref<LhPlacement>('bottom'),
    updatePosition: () => {},
  }

  const host = defineComponent({
    setup() {
      const { popperStyle, actualPlacement, updatePosition } = useLhPopper({
        triggerRef,
        popperRef,
        visible,
        placement: opts.placement ?? placement,
        gap: opts.gap,
        flip: opts.flip,
        shift: opts.shift,
        onScrollOut: opts.onScrollOut,
      })
      captured.popperStyle = popperStyle
      captured.actualPlacement = actualPlacement
      captured.updatePosition = updatePosition
      return () =>
        h('div', [
          h(
            'div',
            {
              class: 'trigger',
              ref: (el) => (triggerRef.value = el as HTMLElement | null),
            },
            'trigger',
          ),
          h(
            'div',
            {
              class: 'popper',
              style: popperStyle.value,
              ref: (el) => (popperRef.value = el as HTMLElement | null),
            },
            'popper',
          ),
        ])
    },
  })

  const wrapper = mount(host, { attachTo: document.body })
  return {
    wrapper,
    trigger: wrapper.find('.trigger').element as HTMLElement,
    popper: wrapper.find('.popper').element as HTMLElement,
    visible,
    placement,
    style: () => captured.popperStyle.value,
    actual: () => captured.actualPlacement.value,
    updatePosition: () => captured.updatePosition(),
  }
}

describe('useLhPopper', () => {
  beforeAll(() => {
    // jsdom 默认 1024x768，显式固定防止环境差异
    window.innerWidth = 1024
    window.innerHeight = 768
  })

  it('可见时计算 fixed 定位（bottom 居中）', async () => {
    const r = mountPopper()
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    const style = r.style()
    expect(style.position).toBe('fixed')
    // 触发器底 132 + gap 8
    expect(style.top).toBe('140px')
    // 触发器中心 140 - 弹出层半宽 60
    expect(style.left).toBe('80px')
    expect('--lh-arrow-offset' in style).toBe(true)
    expect(r.actual()).toBe('bottom')
    r.wrapper.unmount()
  })

  it('gap 透传到几何计算', async () => {
    const r = mountPopper({ gap: 20 })
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    expect(r.style().top).toBe('152px')
    r.wrapper.unmount()
  })

  it('主轴溢出时翻转方位（bottom → top）', async () => {
    const r = mountPopper()
    // 触发器贴视口底部：下方放不下 40 高的弹出层
    stubRect(r.trigger, { top: 700, left: 100, right: 180, bottom: 732 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    expect(r.actual()).toBe('top')
    // 翻转后 top = 700 - 8 - 40
    expect(r.style().top).toBe('652px')
    r.wrapper.unmount()
  })

  it('flip: false 时接受主轴溢出（仅保留低侧钳制）', async () => {
    const r = mountPopper({ flip: false })
    stubRect(r.trigger, { top: 700, left: 100, right: 180, bottom: 732 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    expect(r.actual()).toBe('bottom')
    // 不翻转、不主动夹回：触发器底 732 + gap 8，调用方明确接受溢出
    expect(r.style().top).toBe('740px')
    r.wrapper.unmount()
  })

  it('交叉轴溢出时夹回视口（shift）', async () => {
    const r = mountPopper()
    // 触发器贴左缘，弹出层超宽
    stubRect(r.trigger, { top: 100, left: 0, right: 40, bottom: 132 })
    stubSize(r.popper, 200, 40)
    r.visible.value = true
    await settled()
    // left 算得 -80，主动夹回到 viewport.left + padding = 8
    expect(r.style().left).toBe('8px')
    r.wrapper.unmount()
  })

  it('隐藏时清空定位样式并回到期望方位', async () => {
    const r = mountPopper()
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    expect(r.style().position).toBe('fixed')
    r.visible.value = false
    await nextTick()
    expect(r.style()).toEqual({})
    expect(r.actual()).toBe('bottom')
    r.wrapper.unmount()
  })

  it('placement 为响应式引用时切换方位后重定位', async () => {
    const r = mountPopper()
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    expect(r.actual()).toBe('bottom')
    r.placement.value = 'top'
    await settled()
    expect(r.actual()).toBe('top')
    // top 方位：100 - 8 - 40
    expect(r.style().top).toBe('52px')
    r.wrapper.unmount()
  })

  it('updatePosition 可手动调用重定位', async () => {
    const r = mountPopper()
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    stubRect(r.trigger, { top: 300, left: 100, right: 180, bottom: 332 })
    r.updatePosition()
    expect(r.style().top).toBe('340px')
    r.wrapper.unmount()
  })

  it('窗口 resize 触发重定位', async () => {
    const r = mountPopper()
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    expect(r.style().top).toBe('140px')
    // 触发器挪位置后派发 resize
    stubRect(r.trigger, { top: 200, left: 60, right: 140, bottom: 232 })
    window.dispatchEvent(new Event('resize'))
    await nextTick()
    expect(r.style().top).toBe('240px')
    // 新中心 60 + 40（半宽）- 60（弹出层半宽）
    expect(r.style().left).toBe('40px')
    r.wrapper.unmount()
  })

  it('触发器整体滚出视口时回调 onScrollOut 且不重定位', async () => {
    const onScrollOut = vi.fn()
    const r = mountPopper({ onScrollOut })
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    // 完全位于视口上方
    stubRect(r.trigger, { top: -600, left: 100, right: 180, bottom: -568 })
    window.dispatchEvent(new Event('scroll'))
    expect(onScrollOut).toHaveBeenCalledTimes(1)
    // 早退：位置保持
    expect(r.style().top).toBe('140px')
    r.wrapper.unmount()
  })

  it('不可见时 scroll/resize 不触发 onScrollOut', async () => {
    const onScrollOut = vi.fn()
    const r = mountPopper({ onScrollOut })
    stubRect(r.trigger, { top: -600, left: 100, right: 180, bottom: -568 })
    window.dispatchEvent(new Event('scroll'))
    window.dispatchEvent(new Event('resize'))
    expect(onScrollOut).not.toHaveBeenCalled()
    r.wrapper.unmount()
  })

  it('卸载后移除监听（resize/scroll 不再回调）', async () => {
    const onScrollOut = vi.fn()
    const r = mountPopper({ onScrollOut })
    stubRect(r.trigger, { top: 100, left: 100, right: 180, bottom: 132 })
    stubSize(r.popper, 120, 40)
    r.visible.value = true
    await settled()
    r.wrapper.unmount()
    stubRect(r.trigger, { top: -600, left: 100, right: 180, bottom: -568 })
    window.dispatchEvent(new Event('scroll'))
    window.dispatchEvent(new Event('resize'))
    expect(onScrollOut).not.toHaveBeenCalled()
  })
})
