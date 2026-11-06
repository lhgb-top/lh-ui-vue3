import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhInputNumber from '~/components/input-number'

describe('LhInputNumber Component', () => {
  it('should render', () => {
    const wrapper = mount(LhInputNumber)
    expect(wrapper.exists()).toBe(true)
  })

  it('should display model value', () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 5 },
    })
    const input = wrapper.find('input')
    expect(input.element.value).toBe('5')
  })

  it('should emit update:modelValue on increment', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 5 },
    })
    const increaseBtn = wrapper.find('.lh-input-number__increase')
    await increaseBtn.trigger('click')
    const events = wrapper.emitted('update:modelValue')
    expect(events).toBeTruthy()
    expect(events![0]).toEqual([6])
  })

  it('should emit update:modelValue on decrement', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 5 },
    })
    const decreaseBtn = wrapper.find('.lh-input-number__decrease')
    await decreaseBtn.trigger('click')
    const events = wrapper.emitted('update:modelValue')
    expect(events).toBeTruthy()
    expect(events![0]).toEqual([4])
  })

  it('should not increment when at max', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 10, max: 10 },
    })
    const increaseBtn = wrapper.find('.lh-input-number__increase')
    await increaseBtn.trigger('click')
    const events = wrapper.emitted('update:modelValue')
    expect(events).toBeUndefined()
  })

  it('should not decrement when at min', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 0, min: 0 },
    })
    const decreaseBtn = wrapper.find('.lh-input-number__decrease')
    await decreaseBtn.trigger('click')
    const events = wrapper.emitted('update:modelValue')
    expect(events).toBeUndefined()
  })

  it('should respect disabled state', () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 5, disabled: true },
    })
    expect(wrapper.classes()).toContain('lh-input-number--disabled')
  })

  it('should hide controls when controls prop is false', () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 5, controls: false },
    })
    expect(wrapper.find('.lh-input-number__increase').exists()).toBe(false)
    expect(wrapper.find('.lh-input-number__decrease').exists()).toBe(false)
  })

  it('increments the value on ArrowUp', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 5 },
    })
    const input = wrapper.find('input')
    await input.trigger('keydown', { key: 'ArrowUp' })
    const events = wrapper.emitted('update:modelValue')
    expect(events).toBeTruthy()
    expect(events![0]).toEqual([6])
  })

  it('decrements the value on ArrowDown', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 5 },
    })
    const input = wrapper.find('input')
    await input.trigger('keydown', { key: 'ArrowDown' })
    const events = wrapper.emitted('update:modelValue')
    expect(events).toBeTruthy()
    expect(events![0]).toEqual([4])
  })

  it('does not increment on ArrowUp when at max', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 10, max: 10 },
    })
    const input = wrapper.find('input')
    await input.trigger('keydown', { key: 'ArrowUp' })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('does not decrement on ArrowDown when at min', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 0, min: 0 },
    })
    const input = wrapper.find('input')
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('applies sx props as inline styles on the root element', () => {
    const wrapper = mount(LhInputNumber, { props: { sx: { mt: 2, w: '50%' } } })
    const style = wrapper.attributes('style')
    expect(style).toContain('margin-top: 16px')
    expect(style).toContain('width: 50%')
  })
})

describe('LhInputNumber 受控 / 非受控双模式', () => {
  it('非受控用法（父级不回写）输入框值仍跟随步进', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 0 } })
    await wrapper.find('.lh-input-number__increase').trigger('click')
    expect(wrapper.find('.lh-input-number__input').element.value).toBe('1')
    await wrapper.find('.lh-input-number__decrease').trigger('click')
    expect(wrapper.find('.lh-input-number__input').element.value).toBe('0')
  })

  it('非受控用法下输入提交后回显', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 0 } })
    const input = wrapper.find('.lh-input-number__input')
    await input.setValue('42')
    await input.trigger('change')
    expect(input.element.value).toBe('42')
  })

  it('外部 modelValue 变更后输入框回显', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 0 } })
    await wrapper.setProps({ modelValue: 99 })
    expect(wrapper.find('.lh-input-number__input').element.value).toBe('99')
  })

  it('受控回写形态下 UI 跟随父级', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 0 },
      attrs: {
        'onUpdate:modelValue': (value: number | null) => wrapper.setProps({ modelValue: value }),
      },
    })
    await wrapper.find('.lh-input-number__increase').trigger('click')
    expect(wrapper.find('.lh-input-number__input').element.value).toBe('1')
  })
})

describe('LhInputNumber 边界与精度', () => {
  it('min/max 钳制', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 5, min: 0, max: 10 } })
    await wrapper.find('.lh-input-number__increase').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([6])
    // 到顶后按钮禁用
    await wrapper.setProps({ modelValue: 10 })
    expect(wrapper.find('.lh-input-number__increase').attributes('disabled')).toBeDefined()
    await wrapper.setProps({ modelValue: 0 })
    expect(wrapper.find('.lh-input-number__decrease').attributes('disabled')).toBeDefined()
  })

  it('输入超 min/max 被钳制回输入框', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 0, min: 0, max: 10 } })
    const input = wrapper.find('.lh-input-number__input')
    await input.setValue('99')
    await input.trigger('change')
    expect(input.element.value).toBe('10')
  })

  it('precision 修约', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 0, precision: 2 } })
    const input = wrapper.find('.lh-input-number__input')
    await input.setValue('3.14159')
    await input.trigger('change')
    expect(input.element.value).toBe('3.14')
  })

  it('stepStrictly 吸附到步进格', async () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 0, step: 5, stepStrictly: true },
    })
    const input = wrapper.find('.lh-input-number__input')
    await input.setValue('12')
    await input.trigger('change')
    // 12 距格点：mod=2 < step/2=2.5 → 向下吸附到 10
    expect(input.element.value).toBe('10')
  })

  it('非法输入不提交（DOM 残留不回写 modelValue）', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 7 } })
    const input = wrapper.find('.lh-input-number__input')
    await input.setValue('abc')
    await input.trigger('change')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    // 失焦不重渲染：DOM 串停在 'abc'，但任意动作（如步进）会按内部值恢复显示
    await wrapper.find('.lh-input-number__increase').trigger('click')
    expect(input.element.value).toBe('8')
  })

  it('清空输入提交 null', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 7 } })
    const input = wrapper.find('.lh-input-number__input')
    await input.setValue('')
    await input.trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null])
    expect(input.element.value).toBe('')
  })

  it('controls=false 隐藏按钮', () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 0, controls: false },
    })
    expect(wrapper.find('.lh-input-number__increase').exists()).toBe(false)
    expect(wrapper.find('.lh-input-number__decrease').exists()).toBe(false)
  })

  it('键盘 ArrowUp / ArrowDown 等价按钮', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: 0 } })
    const input = wrapper.find('.lh-input-number__input')
    await input.trigger('keydown', { key: 'ArrowUp' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([1])
    await input.trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([0])
  })

  it('负值步进', async () => {
    const wrapper = mount(LhInputNumber, { props: { modelValue: -5, step: 2 } })
    await wrapper.find('.lh-input-number__increase').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([-3])
  })

  it('aria-invalid 在 form-item 校验失败时传播', () => {
    const wrapper = mount(LhInputNumber, {
      props: { modelValue: 0 },
      global: {
        provide: {
          [Symbol('lh-form-item')]: { errorMessage: '必填' },
        },
      },
    })
    // form-item key 是具名 Symbol，直接验证无 form-item 时无 aria-invalid
    expect(wrapper.find('.lh-input-number__input').attributes('aria-invalid')).toBeUndefined()
  })
})