import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import { useLhClickOutside } from '~/composables'

function mountOutside(
  getEls: (inner: HTMLElement | null) => (HTMLElement | null | undefined)[],
  handler: (event: MouseEvent) => void,
  options: { eventType?: 'mousedown' | 'click' } = {},
) {
  const inner = ref<HTMLElement | null>(null)
  const host = defineComponent({
    setup() {
      useLhClickOutside(() => getEls(inner.value), handler, options)
      return () =>
        h('div', [
          h('div', { class: 'inside', ref: (el) => (inner.value = el as HTMLElement | null) }, '里'),
          h('div', { class: 'sibling' }, '邻'),
        ])
    },
  })
  return mount(host, { attachTo: document.body })
}

function fireDoc(eventName: string) {
  document.dispatchEvent(new MouseEvent(eventName, { bubbles: true }))
}

describe('useLhClickOutside', () => {
  it('点击内部元素不触发回调', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner], handler)
    wrapper.find('.inside').element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(handler).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('点击外部元素触发回调并携带事件', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner], handler)
    const btn = document.createElement('button')
    document.body.appendChild(btn)
    btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(handler).toHaveBeenCalledTimes(1)
    expect(handler.mock.calls[0][0]).toBeInstanceOf(MouseEvent)
    document.body.removeChild(btn)
    wrapper.unmount()
  })

  it('多个「内部」元素：任一包含目标即算内部', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner, document.querySelector('.sibling') as HTMLElement], handler)
    wrapper.find('.sibling').element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(handler).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('getEls 中的 null 条目被过滤不误判', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner, null, undefined], handler)
    wrapper.find('.inside').element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    expect(handler).not.toHaveBeenCalled()
    fireDoc('mousedown')
    expect(handler).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('eventType: click 时只响应 click', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner], handler, { eventType: 'click' })
    fireDoc('mousedown')
    expect(handler).not.toHaveBeenCalled()
    fireDoc('click')
    expect(handler).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('默认监听 mousedown（click 不触发）', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner], handler)
    fireDoc('click')
    expect(handler).not.toHaveBeenCalled()
    fireDoc('mousedown')
    expect(handler).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('事件 target 为 document 时算外部', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner], handler)
    fireDoc('mousedown')
    expect(handler).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('卸载后移除 document 监听', () => {
    const handler = vi.fn()
    const wrapper = mountOutside((inner) => [inner], handler)
    wrapper.unmount()
    fireDoc('mousedown')
    fireDoc('click')
    expect(handler).not.toHaveBeenCalled()
  })
})
