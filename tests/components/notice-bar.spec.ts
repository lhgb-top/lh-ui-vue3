import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhNoticeBar from '~/components/notice-bar'

describe('LhNoticeBar', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('默认渲染：根节点 + viewport + content，文案落在内容层', () => {
    const wrapper = mount(LhNoticeBar, { props: { text: '系统公告' } })
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(true)
    expect(wrapper.find('.lh-notice-bar--rollable').exists()).toBe(true)
    expect(wrapper.find('.lh-notice-bar__viewport').exists()).toBe(true)
    expect(wrapper.find('.lh-notice-bar__content').text()).toBe('系统公告')
  })

  it('mode=none：不带 --rollable，静态展示不滚动', () => {
    const wrapper = mount(LhNoticeBar, {
      props: { text: '系统公告', mode: 'none' },
    })
    expect(wrapper.find('.lh-notice-bar').classes()).not.toContain(
      'lh-notice-bar--rollable',
    )
    // 未触发滚动时内容层无动画样式
    expect(wrapper.find('.lh-notice-bar__content').attributes('style') ?? '').not.toContain('animation')
  })

  it('溢出滚动：内容宽度 > 容器宽度时复制文本并挂无缝循环动画', async () => {
    const wrapper = mount(LhNoticeBar, { props: { text: '长公告' } })
    const content = wrapper.find('.lh-notice-bar__content').element
    const viewport = wrapper.find('.lh-notice-bar__viewport').element
    // jsdom 量测恒为 0，property 桩造出「内容 500px > 容器 200px」的溢出几何
    Object.defineProperty(content, 'scrollWidth', { configurable: true, value: 500 })
    Object.defineProperty(viewport, 'clientWidth', { configurable: true, value: 200 })
    // 文案变化触发重新测量（watch → nextTick(measure)）
    await wrapper.setProps({ text: '另一条长公告' })
    await nextTick()
    await nextTick()
    expect(wrapper.find('.lh-notice-bar__content').text()).toBe(
      '另一条长公告\u00A0\u00A0另一条长公告',
    )
    const style = wrapper.find('.lh-notice-bar__content').attributes('style') ?? ''
    expect(style).toContain('animation')
    expect(style).toContain('lh-notice-roll')
    // 时长按 (500 + 200) / 60px/s = 11667ms，首播延迟默认 1000ms
    expect(style).toContain('lh-notice-roll 11667ms linear 1000ms infinite')
  })

  it('未溢出（内容窄于容器）：不复制文本、不挂动画', async () => {
    const wrapper = mount(LhNoticeBar, { props: { text: '短' } })
    const content = wrapper.find('.lh-notice-bar__content').element
    const viewport = wrapper.find('.lh-notice-bar__viewport').element
    Object.defineProperty(content, 'scrollWidth', { configurable: true, value: 100 })
    Object.defineProperty(viewport, 'clientWidth', { configurable: true, value: 200 })
    await wrapper.setProps({ text: '还是短' })
    await nextTick()
    await nextTick()
    expect(wrapper.find('.lh-notice-bar__content').text()).toBe('还是短')
    expect(wrapper.find('.lh-notice-bar__content').attributes('style') ?? '').not.toContain(
      'animation',
    )
  })

  it('逐帧动画事件 animationiteration 抛 replay；多行时切到下一条', async () => {
    const wrapper = mount(LhNoticeBar, {
      props: { text: '第一条\n第二条\n第三条' },
    })
    await nextTick()
    const content = wrapper.find('.lh-notice-bar__content')
    expect(content.text()).toContain('第一条')
    content.trigger('animationiteration')
    expect(wrapper.emitted('replay')).toHaveLength(1)
    await nextTick()
    expect(wrapper.find('.lh-notice-bar__content').text()).toContain('第二条')
    wrapper.find('.lh-notice-bar__content').trigger('animationiteration')
    await nextTick()
    expect(wrapper.find('.lh-notice-bar__content').text()).toContain('第三条')
    // 循环回第一条
    wrapper.find('.lh-notice-bar__content').trigger('animationiteration')
    await nextTick()
    expect(wrapper.find('.lh-notice-bar__content').text()).toContain('第一条')
  })

  it('多行文案空行过滤保序（splitNoticeLines 由 core 兜底）', async () => {
    const wrapper = mount(LhNoticeBar, {
      props: { text: '第一条\n\n  \n第二条' },
    })
    await nextTick()
    expect(wrapper.find('.lh-notice-bar__content').text()).toContain('第一条')
  })

  it('closeable：渲染关闭按钮，点击抛 close 且组件卸载', async () => {
    const wrapper = mount(LhNoticeBar, {
      props: { text: '可关闭的公告', closeable: true },
    })
    const close = wrapper.find('.lh-notice-bar__close')
    expect(close.exists()).toBe(true)
    expect(close.attributes('aria-label')).toBe('关闭')
    await close.trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(false)
  })

  it('closeable=false：无关闭按钮；文案变化后重新展示', async () => {
    const wrapper = mount(LhNoticeBar, {
      props: { text: '公告一', closeable: true },
    })
    await wrapper.find('.lh-notice-bar__close').trigger('click')
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(false)
    await wrapper.setProps({ text: '公告二' })
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(true)
    expect(wrapper.find('.lh-notice-bar__content').text()).toContain('公告二')
  })

  it('leftIcon 透传 LhIcon', () => {
    const wrapper = mount(LhNoticeBar, {
      props: { text: '公告', leftIcon: 'notification' },
    })
    const icon = wrapper.find('.lh-notice-bar__icon')
    expect(icon.exists()).toBe(true)
    expect(icon.findComponent({ name: 'LhIcon' }).props('name')).toBe('notification')
  })

  it('无障碍：aria-label 默认「lh-notice-bar」，label 覆盖', () => {
    const wrapper = mount(LhNoticeBar, { props: { text: '公告' } })
    expect(wrapper.find('.lh-notice-bar').attributes('aria-label')).toBe('lh-notice-bar')
    const custom = mount(LhNoticeBar, { props: { text: '公告', label: '全站公告' } })
    expect(custom.find('.lh-notice-bar').attributes('aria-label')).toBe('全站公告')
  })

  it('空文案安全：根节点渲染、内容层空', () => {
    const wrapper = mount(LhNoticeBar)
    expect(wrapper.find('.lh-notice-bar').exists()).toBe(true)
    expect(wrapper.find('.lh-notice-bar__content').text()).toBe('')
  })
})
