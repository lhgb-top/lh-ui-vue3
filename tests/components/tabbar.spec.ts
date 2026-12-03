import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhTabbar from '~/components/tabbar'

const ITEMS = [
  { text: '首页', icon: 'home' },
  { text: '发现', icon: 'search', activeIcon: 'search-filled' },
  { text: '我的', icon: 'user', disabled: true },
]

describe('LhTabbar', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('渲染 items：每项一个按钮 + 文本，默认 fixed / safe-area 类', () => {
    const wrapper = mount(LhTabbar, { props: { items: ITEMS } })
    const root = wrapper.find('.lh-tabbar')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('lh-tabbar--fixed')
    expect(root.classes()).toContain('lh-tabbar--safe-area')
    const buttons = wrapper.findAll('.lh-tabbar__item')
    expect(buttons).toHaveLength(3)
    expect(buttons[0].find('.lh-tabbar__text').text()).toBe('首页')
  })

  it('默认 fixed + placeholder：渲染占位块；非 fixed 不渲染', () => {
    const fixed = mount(LhTabbar, { props: { items: ITEMS } })
    expect(fixed.find('.lh-tabbar__placeholder').exists()).toBe(true)

    const normal = mount(LhTabbar, { props: { items: ITEMS, fixed: false } })
    expect(normal.find('.lh-tabbar__placeholder').exists()).toBe(false)
    expect(normal.find('.lh-tabbar').classes()).not.toContain('lh-tabbar--fixed')
  })

  it('受控激活态：modelValue=1 第二项 --active + aria-current，其余不激活', () => {
    const wrapper = mount(LhTabbar, { props: { items: ITEMS, modelValue: 1 } })
    const buttons = wrapper.findAll('.lh-tabbar__item')
    expect(buttons[1].classes()).toContain('lh-tabbar__item--active')
    expect(buttons[1].attributes('aria-current')).toBe('true')
    expect(buttons[0].classes()).not.toContain('lh-tabbar__item--active')
    expect(buttons[0].attributes('aria-current')).toBeUndefined()
  })

  it('modelValue 越界钳制：99 落到最后一项激活', () => {
    const wrapper = mount(LhTabbar, { props: { items: ITEMS, modelValue: 99 } })
    const buttons = wrapper.findAll('.lh-tabbar__item')
    expect(buttons[2].classes()).toContain('lh-tabbar__item--active')
  })

  it('点击非禁用项抛 select（激活下标）与 update:modelValue', async () => {
    const wrapper = mount(LhTabbar, { props: { items: ITEMS } })
    await wrapper.findAll('.lh-tabbar__item')[1].trigger('click')
    const selectEvents = wrapper.emitted('select')
    expect(selectEvents).toHaveLength(1)
    // 事件参数为激活项下标（与五端契约一致）
    expect(selectEvents![0][0]).toBe(1)
    const updateEvents = wrapper.emitted('update:modelValue')
    expect(updateEvents).toHaveLength(1)
    expect(updateEvents![0][0]).toBe(1)
    // 非受控激活态内部回退
    expect(wrapper.findAll('.lh-tabbar__item')[1].classes()).toContain(
      'lh-tabbar__item--active',
    )
  })

  it('禁用项：--disabled 类 + disabled 属性，点击不抛事件', async () => {
    const wrapper = mount(LhTabbar, { props: { items: ITEMS } })
    const disabled = wrapper.findAll('.lh-tabbar__item')[2]
    expect(disabled.classes()).toContain('lh-tabbar__item--disabled')
    expect(disabled.attributes('disabled')).toBeDefined()
    await disabled.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('角标格式化：5 → 数字、120 → 99+、badge=true → 圆点、dot=true → 圆点', () => {
    const items = [
      { text: 'A', badge: 5 },
      { text: 'B', badge: 120 },
      { text: 'C', badge: true as const },
      { text: 'D', dot: true },
      { text: 'E', badge: 0 },
    ]
    const wrapper = mount(LhTabbar, { props: { items } })
    const icons = wrapper.findAll('.lh-tabbar__icon')
    expect(icons[0].find('.lh-tabbar__badge').text()).toBe('5')
    expect(icons[1].find('.lh-tabbar__badge').text()).toBe('99+')
    expect(icons[2].find('.lh-tabbar__dot').exists()).toBe(true)
    expect(icons[3].find('.lh-tabbar__dot').exists()).toBe(true)
    // 0 / 负数不渲染角标
    expect(icons[4].find('.lh-tabbar__badge').exists()).toBe(false)
    expect(icons[4].find('.lh-tabbar__dot').exists()).toBe(false)
  })

  it('badge 与 dot 同传时 badge 优先（badge=true 画圆点，非数字角标）', () => {
    const wrapper = mount(LhTabbar, {
      props: { items: [{ text: 'A', dot: true, badge: 3 }] },
    })
    const icon = wrapper.find('.lh-tabbar__icon')
    expect(icon.find('.lh-tabbar__badge').text()).toBe('3')
    expect(icon.find('.lh-tabbar__dot').exists()).toBe(false)
  })

  it('激活态图标：激活时用 activeIcon，未传回退 icon', () => {
    const wrapper = mount(LhTabbar, {
      props: { items: ITEMS, modelValue: 1 },
    })
    const icons = wrapper.findAll('.lh-tabbar__icon')
    // 第 2 项激活：activeIcon 生效
    expect(icons[1].findComponent({ name: 'LhIcon' }).props('name')).toBe(
      'search-filled',
    )
    // 未激活项用 icon
    expect(icons[0].findComponent({ name: 'LhIcon' }).props('name')).toBe('home')
  })

  it('无障碍：项 aria-label 含「第 n 项」，激活项追加「当前」', () => {
    const wrapper = mount(LhTabbar, {
      props: { items: ITEMS, modelValue: 0 },
    })
    const buttons = wrapper.findAll('.lh-tabbar__item')
    expect(buttons[0].attributes('aria-label')).toContain('当前')
    expect(buttons[0].attributes('aria-label')).toContain('第 1 项')
    expect(buttons[1].attributes('aria-label')).toBe('发现，第 2 项')
  })

  it('空 items 安全：不渲染项按钮，不抛错', () => {
    const wrapper = mount(LhTabbar)
    expect(wrapper.findAll('.lh-tabbar__item')).toHaveLength(0)
    expect(wrapper.find('.lh-tabbar').exists()).toBe(true)
  })
})
