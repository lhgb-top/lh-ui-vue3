import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhNavbar from '~/components/navbar'

describe('LhNavbar', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认渲染：nav 根节点 + 标题，默认带分隔线（无 --borderless）', () => {
    const wrapper = mount(LhNavbar, { props: { title: '标题' } })
    const root = wrapper.find('.lh-navbar')
    expect(root.exists()).toBe(true)
    expect(root.element.tagName).toBe('NAV')
    expect(root.classes()).not.toContain('lh-navbar--borderless')
    expect(wrapper.find('.lh-navbar__title').text()).toBe('标题')
  })

  it('bordered=false：追加 --borderless 修饰', () => {
    const wrapper = mount(LhNavbar, { props: { title: '标题', bordered: false } })
    expect(wrapper.find('.lh-navbar').classes()).toContain('lh-navbar--borderless')
  })

  it('左右两侧默认不渲染（无文案 / 图标 / 槽）', () => {
    const wrapper = mount(LhNavbar, { props: { title: '标题' } })
    expect(wrapper.find('.lh-navbar__left').exists()).toBe(false)
    expect(wrapper.find('.lh-navbar__right').exists()).toBe(false)
  })

  it('leftText / leftIcon 任一即渲染左侧；rightText 同理', () => {
    const textOnly = mount(LhNavbar, { props: { leftText: '返回' } })
    expect(textOnly.find('.lh-navbar__left').exists()).toBe(true)
    expect(textOnly.find('.lh-navbar__btn').text()).toContain('返回')

    const iconOnly = mount(LhNavbar, { props: { leftIcon: 'arrow-left' } })
    expect(iconOnly.find('.lh-navbar__left').exists()).toBe(true)
    expect(iconOnly.find('.lh-navbar__icon').exists()).toBe(true)

    const right = mount(LhNavbar, { props: { rightText: '更多', rightIcon: 'more' } })
    expect(right.find('.lh-navbar__right').exists()).toBe(true)
    expect(right.find('.lh-navbar__right .lh-navbar__icon').exists()).toBe(true)
  })

  it('点击左侧按钮抛 left-click，aria-label 默认取 locales「返回」', async () => {
    const wrapper = mount(LhNavbar, { props: { leftIcon: 'arrow-left' } })
    const btn = wrapper.find('.lh-navbar__left .lh-navbar__btn')
    expect(btn.attributes('aria-label')).toBe('返回')
    await btn.trigger('click')
    expect(wrapper.emitted('left-click')).toHaveLength(1)
  })

  it('leftText 覆盖左侧 aria-label；右侧按钮文案即 aria-label', async () => {
    const wrapper = mount(LhNavbar, {
      props: { leftText: '首页', rightText: '设置' },
    })
    expect(wrapper.find('.lh-navbar__left .lh-navbar__btn').attributes('aria-label')).toBe('首页')
    expect(wrapper.find('.lh-navbar__right .lh-navbar__btn').attributes('aria-label')).toBe('设置')
    await wrapper.find('.lh-navbar__right .lh-navbar__btn').trigger('click')
    expect(wrapper.emitted('right-click')).toHaveLength(1)
  })

  it('fixed：追加 --fixed 并渲染占位块；非 fixed 无占位', () => {
    const fixed = mount(LhNavbar, { props: { title: '标题', fixed: true } })
    expect(fixed.find('.lh-navbar').classes()).toContain('lh-navbar--fixed')
    expect(fixed.find('.lh-navbar__placeholder').exists()).toBe(true)

    const normal = mount(LhNavbar, { props: { title: '标题' } })
    expect(normal.find('.lh-navbar').classes()).not.toContain('lh-navbar--fixed')
    expect(normal.find('.lh-navbar__placeholder').exists()).toBe(false)
  })

  it('placeholder=false：fixed 下也不渲染占位块', () => {
    const wrapper = mount(LhNavbar, {
      props: { title: '标题', fixed: true, placeholder: false },
    })
    expect(wrapper.find('.lh-navbar--fixed').exists()).toBe(true)
    expect(wrapper.find('.lh-navbar__placeholder').exists()).toBe(false)
  })

  it('插槽：title / left / right 三槽覆盖 props', () => {
    const wrapper = mount(LhNavbar, {
      props: { title: 'props 标题' },
      slots: {
        title: '<span class="t-slot">槽标题</span>',
        left: '<span class="l-slot">槽左侧</span>',
        right: '<span class="r-slot">槽右侧</span>',
      },
    })
    expect(wrapper.find('.lh-navbar__title .t-slot').exists()).toBe(true)
    expect(wrapper.find('.lh-navbar__left .l-slot').exists()).toBe(true)
    expect(wrapper.find('.lh-navbar__right .r-slot').exists()).toBe(true)
  })

  it('无障碍：aria-label 默认「lh-navbar」，label prop 覆盖', () => {
    const wrapper = mount(LhNavbar, { props: { title: '标题' } })
    expect(wrapper.find('.lh-navbar').attributes('aria-label')).toBe('lh-navbar')

    const custom = mount(LhNavbar, { props: { title: '标题', label: '主导航' } })
    expect(custom.find('.lh-navbar').attributes('aria-label')).toBe('主导航')
  })

  it('sx 透传：根节点行内样式', () => {
    const wrapper = mount(LhNavbar, { props: { title: '标题', sx: { mt: 1 } } })
    expect(wrapper.find('.lh-navbar').attributes('style')).toContain('margin-top: 8px')
  })
})
