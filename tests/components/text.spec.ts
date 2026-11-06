import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhText from '~/components/text/src/index.vue'

describe('LhText', () => {
  it('渲染正文段落（默认 p）', () => {
    const wrapper = mount(LhText, { slots: { default: '正文内容' } })
    expect(wrapper.element.tagName).toBe('P')
    expect(wrapper.classes()).toContain('lh-text--p')
    expect(wrapper.text()).toContain('正文内容')
  })

  it('标题级别映射语义标签（caption → span）', () => {
    expect(mount(LhText, { props: { level: 'h1' } }).element.tagName).toBe('H1')
    expect(mount(LhText, { props: { level: 'h3' } }).element.tagName).toBe('H3')
    expect(mount(LhText, { props: { level: 'caption' } }).element.tagName).toBe('SPAN')
  })

  it('自定义 tag 覆盖级别默认', () => {
    const wrapper = mount(LhText, { props: { level: 'body' as never, tag: 'div' } })
    expect(wrapper.element.tagName).toBe('DIV')
  })

  it('语义类型与修饰类', () => {
    const wrapper = mount(LhText, {
      props: { type: 'success', strong: true, mark: true },
    })
    expect(wrapper.classes()).toContain('lh-text--success')
    expect(wrapper.classes()).toContain('lh-text--strong')
    expect(wrapper.classes()).toContain('lh-text--mark')
    expect(wrapper.classes()).not.toContain('lh-text--default')
  })

  it('非法级别降级为 p', () => {
    const wrapper = mount(LhText, { props: { level: 'h9' as never } })
    expect(wrapper.classes()).toContain('lh-text--p')
  })

  it('省略修饰类', () => {
    expect(mount(LhText, { props: { ellipsis: true } }).classes()).toContain(
      'lh-text--ellipsis',
    )
    expect(mount(LhText, { props: { ellipsis: 3 } }).classes()).toContain(
      'lh-text--ellipsis-3',
    )
    expect(mount(LhText, {}).classes()).not.toContain('lh-text--ellipsis')
  })

  it('多行省略输出内联 line-clamp 样式', () => {
    const wrapper = mount(LhText, { props: { ellipsis: 2 } })
    const style = (wrapper.attributes('style') ?? '').replace(/\s/g, '')
    expect(style).toContain('display:-webkit-box')
    expect(style).toContain('-webkit-line-clamp:2')
  })

  it('copyable 渲染复制按钮并复制插槽文本', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })
    const wrapper = mount(LhText, {
      props: { copyable: true },
      slots: { default: '待复制文本' },
    })
    await wrapper.find('.lh-text__copy').trigger('click')
    expect(writeText).toHaveBeenCalledWith('待复制文本')
    expect(wrapper.emitted('copy')).toEqual([['待复制文本']])
    // 按钮短暂切换为「已复制」
    expect(wrapper.find('.lh-text__copy--copied').exists()).toBe(true)
  })

  it('disabled 不渲染复制按钮', () => {
    const wrapper = mount(LhText, {
      props: { copyable: true, disabled: true },
    })
    expect(wrapper.find('.lh-text__copy').exists()).toBe(false)
  })

  it('无障碍：复制按钮获得 aria-labelledby 关联', () => {
    const wrapper = mount(LhText, {
      props: { copyable: true },
      slots: { default: 'x' },
    })
    const labelledby = wrapper.attributes('aria-labelledby')
    expect(labelledby).toBeTruthy()
    expect(wrapper.find('.lh-text__copy').attributes('id')).toBe(labelledby)
  })
})
