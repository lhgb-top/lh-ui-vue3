import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhAutocomplete from '~/components/autocomplete/src/index.vue'

const OPTIONS = [
  { label: 'Vue' },
  { label: 'Vue Router' },
  { label: 'Vite' },
  { label: 'Vitest' },
]

const mountOptions = {
  global: {
    stubs: { Teleport: { template: '<div><slot/></div>' } },
  },
}

describe('LhAutocomplete', () => {
  it('渲染 combobox 输入框', () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-autocomplete__input')
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-expanded')).toBe('false')
    expect(input.attributes('aria-haspopup')).toBe('listbox')
  })

  it('聚焦展开全部建议（空查询）', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    await wrapper.find('.lh-autocomplete__input').trigger('focus')
    expect(wrapper.findAll('.lh-autocomplete__option')).toHaveLength(4)
  })

  it('输入过滤建议（大小写不敏感、包含匹配）', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-autocomplete__input')
    await input.trigger('focus')
    await input.setValue('vu')
    const labels = wrapper.findAll('.lh-autocomplete__option').map((li) => li.text())
    expect(labels).toEqual(['Vue', 'Vue Router'])
  })

  it('无匹配时展示空态（默认文案）', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-autocomplete__input')
    await input.trigger('focus')
    await input.setValue('zzz')
    expect(wrapper.find('.lh-autocomplete__empty').text()).toContain('无匹配')
  })

  it('键盘 ArrowDown/Up 移动高亮，aria-activedescendant 联动', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-autocomplete__input')
    await input.trigger('focus')
    await input.trigger('keydown', { key: 'ArrowDown' })
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(input.attributes('aria-activedescendant')).toContain('option-1')
    expect(wrapper.findAll('.lh-autocomplete__option--highlighted')).toHaveLength(1)
    await input.trigger('keydown', { key: 'ArrowUp' })
    expect(input.attributes('aria-activedescendant')).toContain('option-0')
  })

  it('Enter 选中高亮项：回填输入值并抛 select', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-autocomplete__input')
    await input.trigger('focus')
    await input.trigger('keydown', { key: 'ArrowDown' })
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toEqual([['Vue']])
    expect(wrapper.emitted('select')).toBeTruthy()
    expect(wrapper.emitted('select')![0][1]).toMatchObject({ label: 'Vue' })
    // 选中后关闭面板
    expect(wrapper.find('.lh-autocomplete__listbox').exists()).toBe(false)
  })

  it('点击选项直接选中（含 value 提交值）', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: {
        modelValue: '',
        options: [{ label: '张三', value: 'zhangsan' }],
      },
    })
    await wrapper.find('.lh-autocomplete__input').trigger('focus')
    await wrapper.find('.lh-autocomplete__option').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['zhangsan']])
    expect(wrapper.emitted('select')![0][0]).toBe('zhangsan')
  })

  it('禁用项不可选', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: {
        modelValue: '',
        options: [{ label: '禁用项', disabled: true }],
      },
    })
    await wrapper.find('.lh-autocomplete__input').trigger('focus')
    expect(wrapper.find('.lh-autocomplete__option--disabled').exists()).toBe(true)
    await wrapper.find('.lh-autocomplete__option--disabled').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('Esc 关闭面板', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
    })
    const input = wrapper.find('.lh-autocomplete__input')
    await input.trigger('focus')
    expect(wrapper.find('.lh-autocomplete__listbox').exists()).toBe(true)
    await input.trigger('keydown', { key: 'Escape' })
    expect(wrapper.find('.lh-autocomplete__listbox').exists()).toBe(false)
  })

  it('点击组件外部关闭面板', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS },
      attachTo: document.body,
    })
    await wrapper.find('.lh-autocomplete__input').trigger('focus')
    expect(wrapper.find('.lh-autocomplete__listbox').exists()).toBe(true)
    document.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-autocomplete__listbox').exists()).toBe(false)
  })

  it('openOnFocus=false 时聚焦不开面板', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS, openOnFocus: false },
    })
    await wrapper.find('.lh-autocomplete__input').trigger('focus')
    expect(wrapper.find('.lh-autocomplete__listbox').exists()).toBe(false)
  })

  it('disabled 不展开面板', async () => {
    const wrapper = mount(LhAutocomplete, {
      ...mountOptions,
      props: { modelValue: '', options: OPTIONS, disabled: true },
    })
    await wrapper.find('.lh-autocomplete__input').trigger('focus')
    expect(wrapper.find('.lh-autocomplete__listbox').exists()).toBe(false)
  })
})
