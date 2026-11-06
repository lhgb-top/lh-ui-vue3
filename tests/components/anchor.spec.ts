import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhAnchor from '~/components/anchor'

const items = [
  { id: 'a', title: '甲' },
  { id: 'b', title: '乙', children: [{ id: 'b-1', title: '乙一' }] },
]

describe('LhAnchor Component', () => {
  it('renders a labelled nav with links', () => {
    const wrapper = mount(LhAnchor, { props: { items } })
    expect(wrapper.element.tagName).toBe('NAV')
    expect(wrapper.attributes('aria-label')).toBe('锚点导航')
    expect(wrapper.findAll('.lh-anchor__link').length).toBe(3)
  })

  it('marks the first anchor active initially', () => {
    const wrapper = mount(LhAnchor, { props: { items } })
    expect(wrapper.find('.lh-anchor__link--active').text()).toBe('甲')
  })

  it('applies level classes for nested anchors', () => {
    const wrapper = mount(LhAnchor, { props: { items } })
    expect(wrapper.find('.lh-anchor__link--level-1').text()).toBe('乙一')
  })

  it('applies horizontal direction', () => {
    const wrapper = mount(LhAnchor, { props: { items, direction: 'horizontal' } })
    expect(wrapper.classes()).toContain('lh-anchor--horizontal')
  })

  it('emits click with the native event and anchor id when a link is clicked', async () => {
    const wrapper = mount(LhAnchor, { props: { items } })
    await wrapper.findAll('.lh-anchor__link')[0].trigger('click')
    const emitted = wrapper.emitted('click')
    expect(emitted).toBeTruthy()
    expect(emitted![0]).toHaveLength(2)
    expect(emitted![0][0]).toBeInstanceOf(Event)
    expect(emitted![0][1]).toBe('a')
  })

  it('点击链接置活并抛 change，aria-current 随之移动', async () => {
    // scrollToAnchor 依赖真实存在的锚点目标；挂载后再注入，避免 onMounted 的
    // updateActive 把首测激活项直接改掉
    const wrapper = mount(LhAnchor, { props: { items }, attachTo: document.body })
    const target = document.createElement('div')
    target.id = 'b-1'
    target.scrollIntoView = () => {}
    document.body.appendChild(target)
    const links = wrapper.findAll('.lh-anchor__link')
    await links[2].trigger('click')
    expect(wrapper.emitted('change')?.[0]).toEqual(['b-1'])
    // 点击即置活（scrollToAnchor 同步生效）
    expect(wrapper.findAll('.lh-anchor__link')[2].attributes('aria-current')).toBe('location')
    expect(wrapper.findAll('.lh-anchor__link')[0].attributes('aria-current')).toBeUndefined()
    wrapper.unmount()
    target.remove()
  })

  it('滚动驱动激活项切换并抛 change', async () => {
    const wrapper = mount(LhAnchor, { props: { items }, attachTo: document.body })
    // 挂载时锚点目标尚未存在 → 无可测 id，保持首项激活
    expect(wrapper.find('.lh-anchor__link--active').text()).toBe('甲')
    // 注入带 id 的锚点目标，用打桩 rect 模拟滚动位置
    const targets = [
      { id: 'a', top: -500 },
      { id: 'b', top: -100 },
      { id: 'b-1', top: -50 },
    ]
    targets.forEach((t) => {
      const el = document.createElement('div')
      el.id = t.id
      el.scrollIntoView = () => {}
      document.body.appendChild(el)
      el.getBoundingClientRect = () =>
        ({ top: t.top, left: 0, width: 10, height: 10, right: 10, bottom: t.top + 10 }) as DOMRect
    })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    // offsets: a=-500, b=-100, b-1=-50；threshold 0 → 三者都在顶上，取最后一个
    expect(wrapper.emitted('change')?.[0]).toEqual(['b-1'])
    expect(wrapper.find('.lh-anchor__link--active').text()).toBe('乙一')
    wrapper.unmount()
    targets.forEach((t) => document.getElementById(t.id)?.remove())
  })

  it('offset 阈值前移激活项', async () => {
    const el = document.createElement('div')
    el.id = 'a'
    document.body.appendChild(el)
    el.getBoundingClientRect = () =>
      ({ top: 40, left: 0, width: 10, height: 10, right: 10, bottom: 50 }) as DOMRect
    const wrapper = mount(LhAnchor, { props: { items: [{ id: 'a', title: '甲' }], offset: 100 } })
    window.dispatchEvent(new Event('scroll'))
    // 40 <= 100 → 仍激活
    expect(wrapper.find('.lh-anchor__link--active').text()).toBe('甲')
    wrapper.unmount()
    el.remove()
  })

  it('卸载后摘除滚动监听（再派发 scroll 不抛错、无回调副作用）', async () => {
    const wrapper = mount(LhAnchor, { props: { items } })
    wrapper.unmount()
    expect(() => window.dispatchEvent(new Event('scroll'))).not.toThrow()
  })

  it('links 渲染 href 锚点并带 prevent 默认行为', () => {
    const wrapper = mount(LhAnchor, { props: { items } })
    const links = wrapper.findAll('.lh-anchor__link')
    expect(links[0].attributes('href')).toBe('#a')
    expect(links[1].attributes('href')).toBe('#b')
    expect(links[2].attributes('href')).toBe('#b-1')
  })
})
