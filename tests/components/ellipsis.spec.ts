import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhEllipsis from '../../packages/components/ellipsis'

const longText = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备'

describe('LhEllipsis', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('渲染根类名与文本内容（end 位置默认单行 line-clamp）', () => {
    const wrapper = mount(LhEllipsis, { props: { content: longText } })
    expect(wrapper.find('.lh-ellipsis').exists()).toBe(true)
    expect(wrapper.find('.lh-ellipsis__text').text()).toBe(longText)
    // 行数 CSS 变量
    expect((wrapper.find('.lh-ellipsis__text').element as HTMLElement).style.getPropertyValue('--lh-ellipsis-rows')).toBe('1')
    // 无 action
    expect(wrapper.find('.lh-ellipsis__action').exists()).toBe(false)
  })

  it('rows=3 透传为 CSS 变量', () => {
    const wrapper = mount(LhEllipsis, { props: { content: longText, rows: 3 } })
    expect((wrapper.find('.lh-ellipsis__text').element as HTMLElement).style.getPropertyValue('--lh-ellipsis-rows')).toBe('3')
  })

  it('rows 非法值（0 / 负数）按 1 处理', () => {
    const zero = mount(LhEllipsis, { props: { content: longText, rows: 0 } })
    expect((zero.find('.lh-ellipsis__text').element as HTMLElement).style.getPropertyValue('--lh-ellipsis-rows')).toBe('1')
    const neg = mount(LhEllipsis, { props: { content: longText, rows: -2 } })
    expect((neg.find('.lh-ellipsis__text').element as HTMLElement).style.getPropertyValue('--lh-ellipsis-rows')).toBe('1')
  })

  it('middle 位置：JS 截断首尾 8 字符 + 中段省略号', () => {
    const wrapper = mount(LhEllipsis, { props: { content: longText, position: 'middle' } })
    const text = wrapper.find('.lh-ellipsis__text').text()
    expect(text).toContain('…')
    expect(text.startsWith('lh-ui 是')).toBe(true)
    expect(text.endsWith('站齐备')).toBe(true)
    expect(wrapper.find('.lh-ellipsis').classes()).toContain('lh-ellipsis--middle')
    // middle 位置不设 line-clamp 变量
    expect((wrapper.find('.lh-ellipsis__text').element as HTMLElement).style.getPropertyValue('--lh-ellipsis-rows')).toBe('')
  })

  it('middle 位置：短于阈值不截断', () => {
    const wrapper = mount(LhEllipsis, { props: { content: '短文本', position: 'middle' } })
    expect(wrapper.find('.lh-ellipsis__text').text()).toBe('短文本')
  })

  it('expandable：渲染 action + 点击切换（非受控）', async () => {
    const wrapper = mount(LhEllipsis, {
      props: { content: longText, expandable: true },
    })
    const action = wrapper.find('.lh-ellipsis__action')
    expect(action.exists()).toBe(true)
    expect(action.text()).toBe('展开')
    expect(action.attributes('aria-expanded')).toBe('false')

    await action.trigger('click')
    expect(wrapper.emitted('onChange')).toEqual([[true]])
    expect(wrapper.emitted('onClickAction')).toHaveLength(1)
    expect(wrapper.emitted('update:expanded')).toEqual([[true]])
    expect(wrapper.find('.lh-ellipsis__action').text()).toBe('收起')
    expect(wrapper.find('.lh-ellipsis__action').attributes('aria-expanded')).toBe('true')
  })

  it('受控模式：expanded 传入时 action 点击回写不改变外部值（由使用方控制）', async () => {
    const wrapper = mount(LhEllipsis, {
      props: { content: longText, expandable: true, expanded: false },
    })
    expect(wrapper.find('.lh-ellipsis__action').attributes('aria-expanded')).toBe('false')
    await wrapper.find('.lh-ellipsis__action').trigger('click')
    expect(wrapper.emitted('update:expanded')).toEqual([[true]])
    expect(wrapper.find('.lh-ellipsis__action').attributes('aria-expanded')).toBe('false')
  })

  it('actionText 自定义文案（不随展开态切换）', async () => {
    const wrapper = mount(LhEllipsis, {
      props: { content: longText, expandable: true, actionText: '更多' },
    })
    expect(wrapper.find('.lh-ellipsis__action').text()).toBe('更多')
    await wrapper.find('.lh-ellipsis__action').trigger('click')
    expect(wrapper.find('.lh-ellipsis__action').text()).toBe('更多')
  })

  it('键盘操作：Enter / Space 触发 action', async () => {
    const wrapper = mount(LhEllipsis, {
      props: { content: longText, expandable: true },
    })
    const action = wrapper.find('.lh-ellipsis__action')
    await action.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('onChange')).toEqual([[true]])
    await action.trigger('keydown', { key: 'Space' })
    expect(wrapper.emitted('onChange')).toEqual([[true], [false]])
  })

  it('无障碍标签：自定义优先 / 内容摘要兜底', () => {
    const custom = mount(LhEllipsis, {
      props: { content: longText, ellipsisLabel: '详情' },
    })
    expect(custom.attributes('aria-label')).toBe('详情')
    const fallback = mount(LhEllipsis, { props: { content: '一二三四五六' } })
    expect(fallback.attributes('aria-label')).toBe('一二三四五六')
  })
})
