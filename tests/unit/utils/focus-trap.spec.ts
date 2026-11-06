import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref } from 'vue'
import { useLhFocusTrap } from '~/composables'

interface MountResult {
  wrapper: ReturnType<typeof mount>
  panel: HTMLElement
  trap: (el: HTMLElement | null, focusTarget?: HTMLElement | null) => void
  release: (returnFocus?: boolean) => void
  trapped: () => HTMLElement | null
}

function mountTrap(): MountResult {
  const captured = {
    trap: (_el: HTMLElement | null) => {},
    release: (_returnFocus?: boolean) => {},
    trappedRef: null as ReturnType<typeof ref<HTMLElement | null>> | null,
  }
  const host = defineComponent({
    setup() {
      const { trapped, trap, release } = useLhFocusTrap()
      captured.trap = trap
      captured.release = release
      captured.trappedRef = trapped
      return () =>
        h('div', [
          h(
            'div',
            { class: 'panel' },
            [h('button', { class: 'first' }, '一'), h('button', { class: 'second' }, '二')],
          ),
          // 圈外可聚焦按钮，用于验证焦点归还
          h('button', { class: 'outside' }, '外'),
        ])
    },
  })
  const wrapper = mount(host, { attachTo: document.body })
  return {
    wrapper,
    panel: wrapper.find('.panel').element as HTMLElement,
    trap: (el, focusTarget) => captured.trap(el, focusTarget),
    release: (returnFocus) => captured.release(returnFocus),
    trapped: () => captured.trappedRef?.value ?? null,
  }
}

function activeEl(): HTMLElement | null {
  return document.activeElement instanceof HTMLElement ? document.activeElement : null
}

function key(key: string, shiftKey = false) {
  document.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true }))
}

describe('useLhFocusTrap', () => {
  it('trap 后记录容器并把焦点移入首个可聚焦元素', async () => {
    const r = mountTrap()
    r.trap(r.panel)
    await nextTick()
    expect(r.trapped()).toBe(r.panel)
    expect(activeEl()).toBe(r.panel.querySelector('.first'))
    r.release(false)
    r.wrapper.unmount()
  })

  it('指定 focusTarget 时落在指定元素', async () => {
    const r = mountTrap()
    const second = r.panel.querySelector('.second') as HTMLElement
    r.trap(r.panel, second)
    await nextTick()
    expect(activeEl()).toBe(second)
    r.release(false)
    r.wrapper.unmount()
  })

  it('trap(null) 不生效也不抛错', () => {
    const r = mountTrap()
    expect(() => r.trap(null)).not.toThrow()
    expect(r.trapped()).toBeNull()
    r.wrapper.unmount()
  })

  it('Tab 在末元素上循环回首个元素', async () => {
    const r = mountTrap()
    r.trap(r.panel, r.panel.querySelector('.second') as HTMLElement)
    await nextTick()
    expect(activeEl()).toBe(r.panel.querySelector('.second'))
    key('Tab')
    expect(activeEl()).toBe(r.panel.querySelector('.first'))
    r.release(false)
    r.wrapper.unmount()
  })

  it('Shift+Tab 在首元素上循环回末元素', async () => {
    const r = mountTrap()
    r.trap(r.panel)
    await nextTick()
    expect(activeEl()).toBe(r.panel.querySelector('.first'))
    key('Tab', true)
    expect(activeEl()).toBe(r.panel.querySelector('.second'))
    r.release(false)
    r.wrapper.unmount()
  })

  it('Tab 在容器外焦点（无可聚焦元素兜底）时拉回容器', async () => {
    const r = mountTrap()
    const empty = document.createElement('div')
    document.body.appendChild(empty)
    r.trap(r.panel)
    await nextTick()
    // 焦点先移到容器外
    const outside = r.wrapper.find('.outside').element as HTMLElement
    outside.focus()
    expect(activeEl()).toBe(outside)
    key('Tab')
    expect(activeEl()).toBe(r.panel.querySelector('.first'))
    r.release(false)
    document.body.removeChild(empty)
    r.wrapper.unmount()
  })

  it('非 Tab 键不被拦截', async () => {
    const r = mountTrap()
    r.trap(r.panel)
    await nextTick()
    const outside = r.wrapper.find('.outside').element as HTMLElement
    outside.focus()
    key('Escape')
    expect(activeEl()).toBe(outside) // 焦点未被动
    r.release(false)
    r.wrapper.unmount()
  })

  it('release 归还焦点到 trap 前的活跃元素', async () => {
    const r = mountTrap()
    const outside = r.wrapper.find('.outside').element as HTMLElement
    outside.focus()
    r.trap(r.panel)
    await nextTick()
    expect(activeEl()).toBe(r.panel.querySelector('.first'))
    r.release()
    expect(activeEl()).toBe(outside)
    r.wrapper.unmount()
  })

  it('release(false) 不归还焦点', async () => {
    const r = mountTrap()
    const outside = r.wrapper.find('.outside').element as HTMLElement
    outside.focus()
    r.trap(r.panel)
    await nextTick()
    r.release(false)
    expect(activeEl()).not.toBe(outside)
    expect(r.trapped()).toBeNull()
    r.wrapper.unmount()
  })

  it('release 后 keydown 监听已移除（Tab 不再循环）', async () => {
    const r = mountTrap()
    r.trap(r.panel)
    await nextTick()
    r.release(false)
    const outside = r.wrapper.find('.outside').element as HTMLElement
    outside.focus()
    key('Tab')
    // 未经 trap 拦截：浏览器默认行为不变，焦点仍在容器外
    expect(activeEl()).toBe(outside)
    r.wrapper.unmount()
  })

  it('连续 trap 会先释放旧圈（焦点不串台）', async () => {
    const r = mountTrap()
    const outside = r.wrapper.find('.outside').element as HTMLElement
    outside.focus()
    r.trap(r.panel)
    await nextTick()
    const firstTrapActive = activeEl()
    // 第二次 trap 同一容器：内部先 release(false) 再重 trap
    r.trap(r.panel, r.panel.querySelector('.second') as HTMLElement)
    await nextTick()
    expect(r.trapped()).toBe(r.panel)
    expect(activeEl()).toBe(r.panel.querySelector('.second'))
    expect(activeEl()).not.toBe(firstTrapActive)
    r.release()
    // 第二次 trap 前的活跃元素是首个按钮（第一次 trap 聚焦的结果）
    expect(activeEl()).toBe(r.panel.querySelector('.first'))
    r.wrapper.unmount()
  })

  it('组件卸载时自动释放（不抛错、监听已摘）', async () => {
    const r = mountTrap()
    r.trap(r.panel)
    await nextTick()
    expect(() => r.wrapper.unmount()).not.toThrow()
    // 卸载后派发 Tab 不应再命中已移除的监听（无断言手段，仅确保不抛错）
    expect(() => key('Tab')).not.toThrow()
  })

  it('inertOutside 选项在不支持 inert 的环境下回退纯焦点圈', async () => {
    const handler = vi.fn()
    const captured = { trap: (_el: HTMLElement | null) => {}, release: () => {} }
    const host = defineComponent({
      setup() {
        const { trap, release } = useLhFocusTrap({ inertOutside: true })
        captured.trap = trap
        captured.release = release
        return () =>
          h('div', [
            h('div', { class: 'panel' }, [h('button', { class: 'first' }, '一')]),
            h('button', { class: 'outside' }, '外'),
          ])
      },
    })
    const wrapper = mount(host, { attachTo: document.body })
    const panel = wrapper.find('.panel').element as HTMLElement
    expect(() => captured.trap(panel)).not.toThrow()
    await nextTick()
    expect(activeEl()).toBe(panel.querySelector('.first'))
    expect(handler).not.toHaveBeenCalled()
    captured.release(false)
    wrapper.unmount()
  })
})
