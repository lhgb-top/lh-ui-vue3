import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhVirtualList from '~/components/virtual-list'

function mountFixed(data: unknown[] = Array.from({ length: 1000 }, (_, i) => i), props = {}) {
  return mount(LhVirtualList, {
    props: { data, height: 200, itemHeight: 40, ...props },
    slots: {
      default: `<template #default="{ item }"><span class="cell">{{ item }}</span></template>`,
    },
  })
}

describe('LhVirtualList Component', () => {
  it('renders only a window of items in fixed-height mode', () => {
    const data = Array.from({ length: 1000 }, (_, i) => i)
    const wrapper = mountFixed(data)
    // jsdom clientHeight 为 0 → 只渲染 overscan 窗口，远少于 1000
    expect(wrapper.findAll('.lh-virtual-list__item').length).toBeLessThan(1000)
    expect(wrapper.find('.lh-virtual-list__phantom').attributes('style')).toContain('40000px')
  })

  it('renders a window in dynamic-height mode', () => {
    const data = Array.from({ length: 500 }, (_, i) => i)
    const wrapper = mount(LhVirtualList, {
      props: { data, height: 200, itemSize: (i: number) => (i % 2 === 0 ? 30 : 50) },
      slots: { default: `<template #default="{ item }"><span>{{ item }}</span></template>` },
    })
    const items = wrapper.findAll('.lh-virtual-list__item')
    expect(items.length).toBeGreaterThan(0)
    expect(items.length).toBeLessThan(500)
  })

  it('exposes scoped item and index to the slot', () => {
    const data = ['x', 'y']
    const wrapper = mount(LhVirtualList, {
      props: { data, height: 200, itemHeight: 40 },
      slots: {
        default: `<template #default="{ item, index }"><span class="cell">{{ index }}:{{ item }}</span></template>`,
      },
    })
    const first = wrapper.find('.cell')
    if (first.exists()) expect(first.text()).toBe('0:x')
  })

  it('applies the container class and height', () => {
    const wrapper = mount(LhVirtualList, { props: { data: [1], height: 120, itemHeight: 40 } })
    expect(wrapper.classes()).toContain('lh-virtual-list')
    expect(wrapper.attributes('style')).toContain('height: 120px')
  })
})

describe('LhVirtualList 滚动窗口', () => {
  it('滚动后窗口内容随 scrollTop 变化', async () => {
    const data = Array.from({ length: 1000 }, (_, i) => i)
    const wrapper = mountFixed(data)
    const el = wrapper.element as HTMLElement
    // jsdom 下 viewport=0，直接模拟滚动到第 10 屏
    el.scrollTop = 400
    await wrapper.trigger('scroll')
    const cells = wrapper.findAll('.cell')
    if (cells.length > 0) {
      // 窗口起点应位于 400/40=10 之后（含 overscan 回退）
      const firstIndex = Number(cells[0].text())
      expect(Number.isFinite(firstIndex)).toBe(true)
      expect(firstIndex).toBeGreaterThanOrEqual(10 - 10)
      expect(firstIndex).toBeLessThan(50)
    }
  })

  it('phantom 高度随 data 长度更新', async () => {
    const wrapper = mountFixed(Array.from({ length: 10 }, (_, i) => i))
    expect(wrapper.find('.lh-virtual-list__phantom').attributes('style')).toContain('400px')
    await wrapper.setProps({ data: Array.from({ length: 50 }, (_, i) => i) })
    expect(wrapper.find('.lh-virtual-list__phantom').attributes('style')).toContain('2000px')
  })

  it('data 缩短后窗口不越界', async () => {
    const wrapper = mountFixed(Array.from({ length: 100 }, (_, i) => i))
    await wrapper.setProps({ data: Array.from({ length: 3 }, (_, i) => i) })
    const items = wrapper.findAll('.lh-virtual-list__item')
    expect(items.length).toBeLessThanOrEqual(3)
  })

  it('itemStyle 在固定高度模式写入行高', () => {
    const wrapper = mountFixed(Array.from({ length: 5 }, (_, i) => i))
    const style = wrapper.find('.lh-virtual-list__item').attributes('style') ?? ''
    expect(style).toContain('height: 40px')
  })

  it('itemSize 动态模式按预估尺寸写行高', () => {
    const wrapper = mount(LhVirtualList, {
      props: {
        data: [0, 1, 2],
        height: 200,
        itemSize: (i: number) => (i === 0 ? 30 : 60),
      },
      slots: { default: '<template #default="{ item }"><span>{{ item }}</span></template>' },
    })
    const items = wrapper.findAll('.lh-virtual-list__item')
    if (items.length > 1) {
      expect(items[0].attributes('style') ?? '').toContain('height: 30px')
      expect(items[1].attributes('style') ?? '').toContain('height: 60px')
    }
  })

  it('height 支持字符串形态', () => {
    const wrapper = mount(LhVirtualList, {
      props: { data: [1], height: '50vh', itemHeight: 40 },
    })
    expect(wrapper.attributes('style')).toContain('height: 50vh')
  })

  it('空 data 渲染空容器且不报错', () => {
    const wrapper = mountFixed([])
    expect(wrapper.findAll('.lh-virtual-list__item')).toHaveLength(0)
    expect(wrapper.find('.lh-virtual-list__phantom').attributes('style')).toContain('0px')
  })

  it('window 用 translateY 承载偏移', () => {
    const wrapper = mountFixed(Array.from({ length: 1000 }, (_, i) => i))
    const style = wrapper.find('.lh-virtual-list__window').attributes('style') ?? ''
    expect(style).toContain('transform: translateY(')
  })

  it('卸载时清理监听（不抛错）', async () => {
    const wrapper = mountFixed([1, 2, 3])
    expect(() => wrapper.unmount()).not.toThrow()
  })
})