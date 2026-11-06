import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhColorPicker from '~/components/color-picker/src/index.vue'

const PREDEFINE = ['#2B4C7C', '#3A7D5A', '#A63D40']

const mountOptions = {
  global: {
    stubs: { Teleport: { template: '<div><slot/></div>' } },
  },
}

describe('LhColorPicker', () => {
  it('渲染触发器与色块，回显 hex 值', () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    expect(wrapper.classes()).toContain('lh-color-picker')
    expect(wrapper.find('.lh-color-picker__swatch').exists()).toBe(true)
    expect(wrapper.find('.lh-color-picker__value').text()).toBe('#2b4c7c')
  })

  it('hex 与 rgb 双格式回显', () => {
    const rgb = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C', format: 'rgb' },
    })
    expect(rgb.find('.lh-color-picker__value').text()).toBe('rgb(43, 76, 124)')
  })

  it('空值显示占位与 empty 态', () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '', placeholder: '请选择颜色' },
    })
    expect(wrapper.find('.lh-color-picker__value').text()).toBe('请选择颜色')
    expect(wrapper.find('.lh-color-picker__value--empty').exists()).toBe(true)
  })

  it('尺寸与禁用修饰类', () => {
    const small = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '', size: 'small' },
    })
    expect(small.classes()).toContain('lh-color-picker--small')

    const disabled = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '', disabled: true },
    })
    expect(disabled.classes()).toContain('lh-color-picker--disabled')
  })

  it('点击触发器开 / 关面板（aria-expanded 联动）', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    await wrapper.trigger('click')
    expect(wrapper.find('.lh-color-picker__panel').exists()).toBe(true)
    expect(wrapper.attributes('aria-expanded')).toBe('true')
    await wrapper.trigger('click')
    expect(wrapper.find('.lh-color-picker__panel').exists()).toBe(false)
  })

  it('Enter / 空格键也能展开（键盘可达）', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    await wrapper.trigger('keydown', { key: 'Enter' })
    expect(wrapper.find('.lh-color-picker__panel').exists()).toBe(true)
  })

  it('面板含饱和度板、色相滑杆、hex 输入；showAlpha 时含透明度滑杆', async () => {
    const withoutAlpha = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    await withoutAlpha.trigger('click')
    // 饱和度板与色相滑杆恒在
    expect(withoutAlpha.find('.lh-color-picker__saturation').exists()).toBe(true)
    expect(withoutAlpha.find('.lh-color-picker__hue').exists()).toBe(true)
    expect(withoutAlpha.find('.lh-color-picker__alpha').exists()).toBe(false)

    const withAlpha = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C', showAlpha: true },
    })
    await withAlpha.trigger('click')
    expect(withAlpha.find('.lh-color-picker__alpha').exists()).toBe(true)
  })

  it('滑杆为 APG slider（role/valuemin/max/valuenow）', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    await wrapper.trigger('click')
    const hue = wrapper.find('.lh-color-picker__hue')
    expect(hue.attributes('role')).toBe('slider')
    expect(hue.attributes('aria-valuemin')).toBe('0')
    expect(hue.attributes('aria-valuemax')).toBe('360')
    // #2B4C7C 的色相约 216
    expect(Number(hue.attributes('aria-valuenow'))).toBeGreaterThan(200)
    expect(Number(hue.attributes('aria-valuenow'))).toBeLessThan(230)
  })

  it('色相滑杆方向键改色（emit update:modelValue）', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    wrapper.vm.open?.()
    await wrapper.vm.$nextTick()
    await wrapper.find('.lh-color-picker__hue').trigger('keydown', { key: 'ArrowRight' })
    const emitted = wrapper.emitted('update:modelValue')
    expect(emitted).toBeTruthy()
    expect(emitted![0][0]).toMatch(/^#[0-9a-f]{6}$/)
    expect(emitted![0][0]).not.toBe('#2b4c7c')
  })

  it('透明度滑杆方向键改变 alpha（输出 8 位 hex）', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C', showAlpha: true },
    })
    wrapper.vm.open?.()
    await wrapper.vm.$nextTick()
    await wrapper.find('.lh-color-picker__alpha').trigger('keydown', { key: 'ArrowLeft' })
    const emitted = wrapper.emitted('update:modelValue')
    expect(emitted).toBeTruthy()
    expect(emitted![0][0]).toMatch(/^#[0-9a-f]{8}$/)
  })

  it('预设色板点击选色', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '', predefine: PREDEFINE },
    })
    wrapper.vm.open?.()
    await wrapper.vm.$nextTick()
    await wrapper.find('.lh-color-picker__predefine-item').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['#2B4C7C']])
    expect(wrapper.emitted('change')).toBeTruthy()
  })

  it('hex 输入合法值提交，非法值回退显示', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    wrapper.vm.open?.()
    await wrapper.vm.$nextTick()
    const input = wrapper.find('.lh-color-picker__input')
    await input.setValue('#FF8800')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')).toEqual([['#ff8800']])

    const wrapper2 = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    wrapper2.vm.open?.()
    await wrapper2.vm.$nextTick()
    const input2 = wrapper2.find('.lh-color-picker__input')
    await input2.setValue('not-a-color')
    await input2.trigger('keydown', { key: 'Enter' })
    expect(wrapper2.emitted('update:modelValue')).toBeFalsy()
  })

  it('clearable 清除按钮置空', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C', clearable: true },
    })
    await wrapper.find('.lh-color-picker__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['']])
    expect(wrapper.emitted('clear')).toBeTruthy()
  })

  it('Esc 关闭面板', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
    })
    await wrapper.trigger('click')
    await wrapper.trigger('keydown', { key: 'Escape' })
    expect(wrapper.find('.lh-color-picker__panel').exists()).toBe(false)
  })

  it('点击组件外部关闭面板', async () => {
    const wrapper = mount(LhColorPicker, {
      ...mountOptions,
      props: { modelValue: '#2B4C7C' },
      attachTo: document.body,
    })
    await wrapper.trigger('click')
    expect(wrapper.find('.lh-color-picker__panel').exists()).toBe(true)
    document.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-color-picker__panel').exists()).toBe(false)
  })
})
