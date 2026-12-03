import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhIndexBar from '../../packages/components/index-bar'
import LhIndexBarGroup from '../../packages/components/index-bar/src/group.vue'
import LhIndexBarItem from '../../packages/components/index-bar/src/item.vue'

/**
 * jsdom 无布局：为侧栏 / 内容区 / 锚点分别桩出 getBoundingClientRect，
 * 使触摸换算与 scroll-spy 度量在测试中可计算。
 *
 * 度量口径（measureGroups）：offset = anchorTop - contentTop + scrollTop
 * 锚点 A/B/C 的 top 为 10/210/510，内容区 top 10 → offset 0/200/500。
 */
function mockRects(): void {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: HTMLElement,
  ) {
    const base = { left: 0, right: 0, bottom: 0, width: 28, height: 0, x: 0, y: 0, toJSON() {} }
    if (this.classList.contains('lh-index-bar__sidebar')) {
      return { ...base, top: 100, height: 260 }
    }
    if (this.classList.contains('lh-index-bar__content')) {
      return { ...base, top: 10, height: 600, width: 300 }
    }
    if (this.hasAttribute('data-lh-index-anchor')) {
      const key = this.getAttribute('data-lh-index-anchor')
      const baseTop = key === 'A' ? 10 : key === 'B' ? 210 : key === 'C' ? 510 : 10
      // 锚点 rect 随内容滚动上移（模拟真实布局，使度量结果与 scrollTop 无关）
      const scrolled = this.closest('.lh-index-bar__content')?.scrollTop ?? 0
      return { ...base, top: baseTop - scrolled, height: 30, width: 300 }
    }
    return { ...base, top: 0 }
  })
}

function mountBar(props: Record<string, unknown> = {}) {
  return mount(LhIndexBar, {
    props,
    slots: {
      default: `
        <lh-index-bar-group index="A"><lh-index-bar-item>甲</lh-index-bar-item></lh-index-bar-group>
        <lh-index-bar-group index="B"><lh-index-bar-item>乙</lh-index-bar-item></lh-index-bar-group>
        <lh-index-bar-group index="C"><lh-index-bar-item>丙</lh-index-bar-item></lh-index-bar-group>
      `,
    },
    global: { components: { LhIndexBarGroup, LhIndexBarItem } },
  })
}

function touch(el: Element, type: string, clientY: number): void {
  el.dispatchEvent(new TouchEvent(type, { touches: [{ clientY } as Touch], bubbles: true }))
}

describe('LhIndexBar', () => {
  beforeEach(() => {
    mockRects()
  })
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('默认渲染 A-Z 26 项侧栏', () => {
    const wrapper = mountBar()
    const indexes = wrapper.findAll('.lh-index-bar__index')
    expect(indexes).toHaveLength(26)
    expect(indexes[0].text()).toBe('A')
    expect(indexes[25].text()).toBe('Z')
  })

  it('自定义 indexList 渲染对应项；空数组无侧栏', async () => {
    const wrapper = mountBar({ indexList: ['一', '二', '三'] })
    expect(wrapper.findAll('.lh-index-bar__index')).toHaveLength(3)
    const empty = mountBar({ indexList: [] })
    expect(empty.find('.lh-index-bar__sidebar').exists()).toBe(false)
  })

  it('渲染分组锚点与条目（group / item 子件）', () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'] })
    const anchors = wrapper.findAll('[data-lh-index-anchor]')
    expect(anchors.map((a) => a.text())).toEqual(['A', 'B', 'C'])
    expect(wrapper.findAll('.lh-index-bar__item').map((i) => i.text())).toEqual(['甲', '乙', '丙'])
  })

  it('点击侧栏项触发 select 事件并滚动到锚点', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'] })
    const content = wrapper.find('.lh-index-bar__content').element as HTMLDivElement
    const indexes = wrapper.findAll('.lh-index-bar__index')
    await indexes[2].trigger('click')
    expect(wrapper.emitted('select')).toEqual([['C']])
    expect(content.scrollTop).toBe(500)
    await nextTick()
    expect(wrapper.findAll('.lh-index-bar__index')[2].classes()).toContain(
      'lh-index-bar__index--active',
    )
  })

  it('scroll-spy：滚动位置激活对应分组锚点', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'] })
    const content = wrapper.find('.lh-index-bar__content').element as HTMLDivElement
    content.scrollTop = 250
    content.dispatchEvent(new Event('scroll'))
    await nextTick()
    const anchors = wrapper.findAll('.lh-index-bar__anchor')
    expect(anchors[1].classes()).toContain('lh-index-bar__anchor--active')
    expect(wrapper.findAll('.lh-index-bar__index')[1].classes()).toContain(
      'lh-index-bar__index--active',
    )
  })

  it('触摸侧栏：start/move 实时换算并显示提示气泡，end 隐藏', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C', 'D'] })
    const sidebar = wrapper.find('.lh-index-bar__sidebar')
    touch(sidebar.element, 'touchstart', 100)
    await nextTick()
    expect(wrapper.find('.lh-index-bar__toast').text()).toBe('A')
    expect(wrapper.emitted('select')).toEqual([['A']])
    touch(sidebar.element, 'touchmove', 200)
    await nextTick()
    expect(wrapper.find('.lh-index-bar__toast').text()).toBe('B')
    expect(wrapper.emitted('select')).toEqual([['A'], ['B']])
    touch(sidebar.element, 'touchend', 200)
    await nextTick()
    expect(wrapper.find('.lh-index-bar__toast').exists()).toBe(false)
  })

  it('触摸越界不换算（hitIndexBar 返回 null 保留上一命中）', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C', 'D'] })
    const sidebar = wrapper.find('.lh-index-bar__sidebar')
    touch(sidebar.element, 'touchstart', 50) // 侧栏 top=100，越上界
    await nextTick()
    expect(wrapper.find('.lh-index-bar__toast').exists()).toBe(false)
    expect(wrapper.emitted('select')).toBeUndefined()
  })

  it('highlightColor 自定义高亮色作用于激活索引项', async () => {
    const wrapper = mountBar({ indexList: ['A', 'B', 'C'], highlightColor: '#f00' })
    const indexes = wrapper.findAll('.lh-index-bar__index')
    await indexes[1].trigger('click')
    // jsdom 归一化颜色值
    expect((indexes[1].element as HTMLElement).style.color).toBe('rgb(255, 0, 0)')
  })

  it('item 插槽自定义索引项渲染', () => {
    const wrapper = mount(LhIndexBar, {
      props: { indexList: ['A'] },
      slots: { item: '<template #item="{ index }"><b>项{{ index }}</b></template>' },
    })
    expect(wrapper.find('.lh-index-bar__index').html()).toContain('<b>项A</b>')
  })

  it('sticky=true 根节点带吸顶修饰', () => {
    const wrapper = mountBar({ sticky: true })
    expect(wrapper.find('.lh-index-bar').classes()).toContain('lh-index-bar--sticky')
    const flat = mountBar({ sticky: false })
    expect(flat.find('.lh-index-bar').classes()).not.toContain('lh-index-bar--sticky')
  })

  it('IndexBarItem disabled 加禁用修饰类', () => {
    const wrapper = mount(LhIndexBarItem, { props: { disabled: true } })
    expect(wrapper.find('.lh-index-bar__item').classes()).toContain('lh-index-bar__item--disabled')
    const plain = mount(LhIndexBarItem)
    expect(plain.find('.lh-index-bar__item').classes()).not.toContain(
      'lh-index-bar__item--disabled',
    )
  })
})
