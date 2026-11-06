import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhInputTag from '~/components/input-tag/src/index.vue'

function mountWithModel(modelValue: string[] = []) {
  return mount(LhInputTag, {
    props: { modelValue },
  })
}

describe('LhInputTag', () => {
  it('渲染既有标签与输入框', () => {
    const wrapper = mountWithModel(['vue', 'ui'])
    expect(wrapper.findAll('.lh-input-tag__tag')).toHaveLength(2)
    expect(wrapper.find('.lh-input-tag__input').exists()).toBe(true)
    expect(wrapper.classes()).toContain('lh-input-tag')
  })

  it('Enter 提交标签（v-model + add 事件）', async () => {
    const wrapper = mountWithModel([])
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('新标签')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[['新标签']]])
    expect(wrapper.emitted('add')).toEqual([['新标签']])
    // 提交后清空输入框
    expect((input.element as HTMLInputElement).value).toBe('')
  })

  it('空白输入不提交', async () => {
    const wrapper = mountWithModel()
    await wrapper.find('.lh-input-tag__input').setValue('   ')
    await wrapper.find('.lh-input-tag__input').trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('默认禁重复', async () => {
    const wrapper = mountWithModel(['a'])
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('a')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('allowDuplicate 允许重复', async () => {
    const wrapper = mount(LhInputTag, {
      props: { modelValue: ['a'], allowDuplicate: true },
    })
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('a')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[['a', 'a']]])
  })

  it('max 上限拦截', async () => {
    const wrapper = mount(LhInputTag, {
      props: { modelValue: ['a', 'b'], max: 2 },
    })
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('c')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('trigger=comma / space 提交', async () => {
    const comma = mount(LhInputTag, { props: { modelValue: [], trigger: 'comma' } })
    await comma.find('.lh-input-tag__input').setValue('x')
    await comma.find('.lh-input-tag__input').trigger('keydown', { key: ',' })
    expect(comma.emitted('add')).toEqual([['x']])

    const space = mount(LhInputTag, { props: { modelValue: [], trigger: 'space' } })
    await space.find('.lh-input-tag__input').setValue('y')
    await space.find('.lh-input-tag__input').trigger('keydown', { key: ' ' })
    expect(space.emitted('add')).toEqual([['y']])
  })

  it('Backspace 在输入为空时删除末尾标签', async () => {
    const wrapper = mountWithModel(['a', 'b'])
    const input = wrapper.find('.lh-input-tag__input')
    await input.trigger('keydown', { key: 'Backspace' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[['a']]])
    expect(wrapper.emitted('remove')).toEqual([['b']])
  })

  it('Backspace 有输入时不删标签', async () => {
    const wrapper = mountWithModel(['a'])
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('bc')
    await input.trigger('keydown', { key: 'Backspace' })
    expect(wrapper.emitted('remove')).toBeFalsy()
  })

  it('点 × 删除指定标签', async () => {
    const wrapper = mountWithModel(['a', 'b'])
    await wrapper.findAll('.lh-input-tag__tag-close')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[['b']]])
    expect(wrapper.emitted('remove')).toEqual([['a']])
  })

  it('disabled / readonly 不渲染删除按钮且禁用提交', async () => {
    const disabled = mount(LhInputTag, {
      props: { modelValue: ['a'], disabled: true },
    })
    expect(disabled.find('.lh-input-tag__tag-close').exists()).toBe(false)
    expect(disabled.classes()).toContain('lh-input-tag--disabled')

    const readonly = mount(LhInputTag, {
      props: { modelValue: ['a'], readonly: true },
    })
    expect(readonly.find('.lh-input-tag__tag-close').exists()).toBe(false)
    await readonly.find('.lh-input-tag__input').setValue('x')
    await readonly.find('.lh-input-tag__input').trigger('keydown', { key: 'Enter' })
    expect(readonly.emitted('add')).toBeFalsy()
  })

  it('失焦时提交未完成的输入', async () => {
    const wrapper = mountWithModel()
    const input = wrapper.find('.lh-input-tag__input')
    await input.setValue('blur-tag')
    await input.trigger('blur')
    expect(wrapper.emitted('add')).toEqual([['blur-tag']])
  })

  it('无障碍：输入框带 aria-label，删除按钮带 aria-label', () => {
    const wrapper = mountWithModel(['a'])
    expect(wrapper.find('.lh-input-tag__input').attributes('aria-label')).toBeTruthy()
    expect(wrapper.find('.lh-input-tag__tag-close').attributes('aria-label')).toBeTruthy()
  })
})
