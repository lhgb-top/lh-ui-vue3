import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhMentions from '~/components/mentions/src/index.vue'

const OPTIONS = [
  { label: '张三', value: 'zhangsan' },
  { label: '李四', value: 'lisi' },
  { label: '王五' },
]

const mountOptions = {
  global: {
    stubs: { Teleport: { template: '<div><slot/></div>' } },
  },
}

function setCaret(input: HTMLInputElement, pos: number) {
  input.setSelectionRange(pos, pos)
}

describe('LhMentions', () => {
  it('渲染单行 input（可切 textarea）', () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    expect(wrapper.find('.lh-mentions__input').exists()).toBe(true)
    expect(wrapper.find('textarea').exists()).toBe(false)

    const multi = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS, multiline: true },
    })
    expect(multi.find('textarea').exists()).toBe(true)
  })

  it('输入 @ 前缀触发建议面板', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('你好@')
    const el = input.element as HTMLInputElement
    setCaret(el, 3)
    await input.trigger('keyup')
    expect(wrapper.find('.lh-mentions__listbox').exists()).toBe(true)
    expect(wrapper.findAll('.lh-mentions__option')).toHaveLength(3)
  })

  it('搜索串过滤（@李）', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('你好@李')
    setCaret(input.element as HTMLInputElement, 4)
    await input.trigger('keyup')
    const labels = wrapper.findAll('.lh-mentions__option').map((li) => li.text())
    expect(labels).toEqual(['李四'])
  })

  it('邮箱伪前缀不触发（a@b.com）', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('a@b.com')
    setCaret(input.element as HTMLInputElement, 7)
    await input.trigger('keyup')
    expect(wrapper.find('.lh-mentions__listbox').exists()).toBe(false)
  })

  it('@ 后含空白不触发', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('@张三 你好')
    setCaret(input.element as HTMLInputElement, 6)
    await input.trigger('keyup')
    expect(wrapper.find('.lh-mentions__listbox').exists()).toBe(false)
  })

  it('选中建议：写回文本（label + 空格）并抛 select', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('提醒@')
    setCaret(input.element as HTMLInputElement, 3)
    await input.trigger('keyup')
    await wrapper.findAll('.lh-mentions__option')[0].trigger('mousedown')
    // 输入「提醒@」也会 emit 一次 update:modelValue，选中再 emit 一次
    expect(wrapper.emitted('update:modelValue')).toEqual([['提醒@'], ['提醒@张三 ']])
    expect(wrapper.emitted('select')).toBeTruthy()
    expect(wrapper.emitted('select')![0][0]).toMatchObject({ label: '张三', value: 'zhangsan' })
    // 面板关闭
    expect(wrapper.find('.lh-mentions__listbox').exists()).toBe(false)
  })

  it('键盘 ArrowDown/Enter 选中', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('@')
    setCaret(input.element as HTMLInputElement, 1)
    await input.trigger('keyup')
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.findAll('.lh-mentions__option--highlighted')).toHaveLength(1)
    await input.trigger('keydown', { key: 'Enter' })
    // 输入「@」一次 + 选中一次
    expect(wrapper.emitted('update:modelValue')).toEqual([['@'], ['@张三 ']])
  })

  it('无匹配展示空态（默认文案）', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('@不存在')
    setCaret(input.element as HTMLInputElement, 4)
    await input.trigger('keyup')
    expect(wrapper.find('.lh-mentions__empty').text()).toContain('无匹配成员')
  })

  it('Esc 关闭面板', async () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-mentions__input')
    await input.setValue('@')
    setCaret(input.element as HTMLInputElement, 1)
    await input.trigger('keyup')
    await input.trigger('keydown', { key: 'Escape' })
    expect(wrapper.find('.lh-mentions__listbox').exists()).toBe(false)
  })

  it('disabled 禁用输入', () => {
    const wrapper = mount(LhMentions, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS, disabled: true },
    })
    expect(wrapper.find('.lh-mentions__input').attributes('disabled')).toBeDefined()
    expect(wrapper.classes()).toContain('lh-mentions--disabled')
  })
})
