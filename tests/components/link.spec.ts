import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhLink from '~/components/link/src/index.vue'

describe('LhLink', () => {
  it('默认渲染为带 href 的 a', () => {
    const wrapper = mount(LhLink, {
      props: { href: 'https://example.com' },
      slots: { default: '链接文本' },
    })
    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBe('https://example.com')
    expect(wrapper.text()).toContain('链接文本')
  })

  it('target 透传', () => {
    const wrapper = mount(LhLink, {
      props: { href: '/x', target: '_blank' },
    })
    expect(wrapper.attributes('target')).toBe('_blank')
  })

  it('语义类型与下划线形态类', () => {
    const wrapper = mount(LhLink, {
      props: { type: 'primary', underline: 'always' },
    })
    expect(wrapper.classes()).toContain('lh-link--primary')
    expect(wrapper.classes()).toContain('lh-link--underline-always')
    // hover 为默认形态，不输出修饰类
    expect(mount(LhLink, { props: { underline: 'hover' } }).classes()).not.toContain(
      'lh-link--underline-hover',
    )
  })

  it('disabled 渲染为 span 且无 href', () => {
    const wrapper = mount(LhLink, {
      props: { href: '/x', disabled: true },
    })
    expect(wrapper.element.tagName).toBe('SPAN')
    expect(wrapper.attributes('href')).toBeUndefined()
    expect(wrapper.classes()).toContain('lh-link--disabled')
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    expect(wrapper.attributes('role')).toBe('link')
  })

  it('current 输出 aria-current', () => {
    const wrapper = mount(LhLink, {
      props: { current: 'page' },
    })
    expect(wrapper.attributes('aria-current')).toBe('page')
  })

  it('点击抛出 click 事件', async () => {
    const wrapper = mount(LhLink, { slots: { default: 'x' } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('前后缀插槽渲染', () => {
    const wrapper = mount(LhLink, {
      slots: {
        default: '正文',
        prefix: '前',
        suffix: '后',
      },
    })
    expect(wrapper.text()).toContain('前')
    expect(wrapper.text()).toContain('正文')
    expect(wrapper.text()).toContain('后')
  })
})
