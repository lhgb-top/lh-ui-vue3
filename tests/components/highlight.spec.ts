import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhHighlight from '../../packages/components/highlight'

const content = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发'

describe('LhHighlight', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认分段渲染：命中段 mark、普通段纯文本', () => {
    const wrapper = mount(LhHighlight, {
      props: { content, keywords: '跨端' },
    })
    expect(wrapper.find('.lh-highlight').exists()).toBe(true)
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks).toHaveLength(1)
    expect(marks[0].text()).toBe('跨端')
    // 普通段原样渲染
    expect(wrapper.text()).toBe(content)
    // 有命中：无 --plain 修饰
    expect(wrapper.find('.lh-highlight').classes()).not.toContain('lh-highlight--plain')
  })

  it('大小写归一：默认大小写不敏感，命中文本原样输出', () => {
    const wrapper = mount(LhHighlight, {
      props: { content: 'LH-UI 跨端组件库', keywords: 'lh-ui' },
    })
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks).toHaveLength(1)
    // 命中段保留内容原样大小写，不是关键词的小写形态
    expect(marks[0].text()).toBe('LH-UI')
  })

  it('caseSensitive=true：大小写敏感，仅精确命中', () => {
    const sensitive = mount(LhHighlight, {
      props: { content: 'LH-UI 跨端组件库 lh-ui', keywords: 'lh-ui', caseSensitive: true },
    })
    expect(sensitive.findAll('.lh-highlight__mark')).toHaveLength(1)
    expect(sensitive.findAll('.lh-highlight__mark')[0].text()).toBe('lh-ui')

    const insensitive = mount(LhHighlight, {
      props: { content: 'LH-UI 跨端组件库 lh-ui', keywords: 'lh-ui' },
    })
    expect(insensitive.findAll('.lh-highlight__mark')).toHaveLength(2)
  })

  it('多关键词：同位置重叠取最长匹配', () => {
    const wrapper = mount(LhHighlight, {
      props: { content: '组件库家族', keywords: ['组件', '组件库'] },
    })
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks).toHaveLength(1)
    expect(marks[0].text()).toBe('组件库')
  })

  it('多关键词：多处命中分别渲染', () => {
    const wrapper = mount(LhHighlight, {
      props: { content: '双血脉架构，八仓齐发', keywords: ['血脉', '八仓'] },
    })
    const marks = wrapper.findAll('.lh-highlight__mark')
    expect(marks).toHaveLength(2)
    expect(marks[0].text()).toBe('血脉')
    expect(marks[1].text()).toBe('八仓')
  })

  it('无命中：整段 --plain 修饰、不渲染 mark', () => {
    const wrapper = mount(LhHighlight, {
      props: { content, keywords: '不存在的关键词' },
    })
    expect(wrapper.findAll('.lh-highlight__mark')).toHaveLength(0)
    expect(wrapper.find('.lh-highlight').classes()).toContain('lh-highlight--plain')
    expect(wrapper.text()).toBe(content)
  })

  it('highlightClass / highlightStyle 透传到 mark', () => {
    const wrapper = mount(LhHighlight, {
      props: {
        content,
        keywords: '跨端',
        highlightClass: 'custom-mark',
        highlightStyle: 'color: red;',
      },
    })
    const mark = wrapper.find('.lh-highlight__mark')
    expect(mark.classes()).toContain('custom-mark')
    expect((mark.element as HTMLElement).style.color).toBe('red')
  })

  it('maxLength：内容超长截断并追加 …', () => {
    const wrapper = mount(LhHighlight, {
      props: { content, keywords: '跨端', maxLength: 10 },
    })
    // 截断发生在切分前：前 10 字符 + …，关键词若在截断范围内仍命中
    expect(wrapper.text()).toBe(content.slice(0, 10) + '…')
  })

  it('maxLength=0 / 负数：不截断', () => {
    const wrapper = mount(LhHighlight, {
      props: { content, keywords: '跨端', maxLength: 0 },
    })
    expect(wrapper.text()).toBe(content)
  })

  it('无障碍标签：自定义优先 / 内容摘要兜底', () => {
    const custom = mount(LhHighlight, {
      props: { content, keywords: '跨端', highlightLabel: '搜索结果' },
    })
    expect(custom.attributes('aria-label')).toBe('搜索结果')
    const fallback = mount(LhHighlight, {
      props: { content: '一二三四五六', keywords: '三四' },
    })
    expect(fallback.attributes('aria-label')).toBe('一二三四五六')
  })

  it('highlight 作用域插槽：自定义命中段渲染（替换默认 mark 文本）', () => {
    const wrapper = mount(LhHighlight, {
      props: { content: '双血脉架构', keywords: ['血脉'] },
      slots: {
        highlight: '<template #highlight="{ keyword, index, segment }">'
          + '<b class="custom-hit">{{ index }}:{{ keyword }}-{{ segment.text }}</b>'
          + '</template>',
      },
    })
    const hit = wrapper.find('.custom-hit')
    expect(hit.exists()).toBe(true)
    expect(hit.text()).toBe('0:血脉-血脉')
    // 默认 mark 文本被插槽替换
    expect(wrapper.find('.lh-highlight__mark').text()).toBe('0:血脉-血脉')
    // 普通段原样
    expect(wrapper.text()).toContain('双')
    expect(wrapper.text()).toContain('架构')
  })

  it('sx 透传为根节点样式', () => {
    const wrapper = mount(LhHighlight, {
      props: { content, keywords: '跨端', sx: { mt: 1 } },
    })
    expect((wrapper.find('.lh-highlight').element as HTMLElement).style.marginTop).toBe('8px')
  })
})
