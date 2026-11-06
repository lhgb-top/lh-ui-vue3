import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { mount } from '@vue/test-utils'
import LhForm, { LhFormItem } from '~/components/form'
import LhInput from '~/components/input'
import LhSelect from '~/components/select'
import { LhCheckbox, LhCheckboxGroup } from '~/components/checkbox'

const InputStub = {
  template: '<input />',
}

describe('LhForm', () => {
  it('renders labels and validates required fields', async () => {
    const model = { name: '' }
    const wrapper = mount(LhForm, {
      props: { model },
      global: { components: { LhFormItem, InputStub } },
      slots: {
        default: '<LhFormItem prop="name" label="Name" required><InputStub /></LhFormItem>',
      },
    })

    expect(wrapper.find('.lh-form-item__label').text()).toContain('Name')
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
  })

  it('resets fields to their initial values', async () => {
    const model = { name: 'Initial' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true }] } },
    })

    model.name = 'Changed'
    const form = wrapper.vm as unknown as { resetFields: () => void }
    form.resetFields()
    expect(model.name).toBe('Initial')
  })

  it('announces validation errors via role=alert and aria-describedby', async () => {
    const model = { name: '' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true }] } },
      global: { components: { LhFormItem, InputStub } },
      slots: {
        default: '<LhFormItem prop="name" label="姓名" required><InputStub /></LhFormItem>',
      },
    })

    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()

    const error = wrapper.find('.lh-form-item__error')
    expect(error.exists()).toBe(true)
    // 必填兜底文案取自语言包 form.required，不再是 core 层的硬编码英文
    expect(error.text()).toBe('此项为必填')
    expect(error.attributes('role')).toBe('alert')
    const errorId = error.attributes('id')
    expect(errorId).toBeTruthy()
    expect(wrapper.find('.lh-form-item__content').attributes('aria-describedby')).toBe(errorId)
  })

  it('drops the aria-describedby association when there is no error', async () => {
    const model = { name: '已填' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true }] } },
      global: { components: { LhFormItem, InputStub } },
      slots: {
        default: '<LhFormItem prop="name" label="姓名" required><InputStub /></LhFormItem>',
      },
    })

    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(true)
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.lh-form-item__error').exists()).toBe(false)
    expect(wrapper.find('.lh-form-item__content').attributes('aria-describedby')).toBeUndefined()
  })

  it('fails field-level validation of required rules', async () => {
    // 表单级的 validateField 也走必填兜底文案，不能静默放行
    const model = { name: '' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true }] } },
    })
    const form = wrapper.vm as unknown as { validateField: (prop: string) => Promise<boolean> }
    expect(await form.validateField('name')).toBe(false)
  })

  it('marks inner controls with aria-invalid while the form item has an error', async () => {
    const model = { name: '', city: undefined }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true }], city: [{ required: true }] } },
      slots: {
        default: () => [
          h(LhFormItem, { prop: 'name', label: '姓名' }, () => h(LhInput, { modelValue: model.name })),
          h(LhFormItem, { prop: 'city', label: '城市' }, () =>
            h(LhSelect, { modelValue: model.city, options: [] }),
          ),
        ],
      },
    })

    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()

    // 原生 input 标记 aria-invalid，复合触发器同样标记
    expect(wrapper.find('.lh-input__inner').attributes('aria-invalid')).toBe('true')
    expect(wrapper.find('.lh-select__trigger').attributes('aria-invalid')).toBe('true')

    // 错误消除后属性随之移除
    model.name = '已填'
    model.city = 'hz'
    expect(await form.validate()).toBe(true)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-input__inner').attributes('aria-invalid')).toBeUndefined()
    expect(wrapper.find('.lh-select__trigger').attributes('aria-invalid')).toBeUndefined()
  })

  it('does not set aria-invalid on controls placed outside a form item', () => {
    const wrapper = mount(LhInput, { props: { modelValue: '' } })
    expect(wrapper.find('.lh-input__inner').attributes('aria-invalid')).toBeUndefined()
  })

  it('propagates aria-invalid through a checkbox group', async () => {
    const model = { agree: [] as unknown[] }
    const wrapper = mount(LhForm, {
      props: {
        model,
        rules: {
          // share 的空值语义对齐 Element / Ant：非必填空值跳过全部规则，
          // required 则对空数组直接生效（旧 core 抓不到空数组，才需要 validator 兜底）
          agree: [{ required: true, message: '请至少勾选一项' }],
        },
      },
      slots: {
        default: () =>
          h(LhFormItem, { prop: 'agree', label: '协议' }, () =>
            h(LhCheckboxGroup, { modelValue: model.agree }, () => h(LhCheckbox, { value: true, label: '同意' })),
          ),
      },
    })

    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()

    // group 不阻断 provide，checkbox 的原生 input 仍拿到错误状态
    expect(wrapper.find('.lh-checkbox__input').attributes('aria-invalid')).toBe('true')
  })

  it('applies sx props as inline styles on the root element', () => {
    const wrapper = mount(LhForm, { props: { model: {}, sx: { mt: 2, w: '50%' } } })
    const style = wrapper.attributes('style')
    expect(style).toContain('margin-top: 16px')
    expect(style).toContain('width: 50%')
  })

  it('inline 布局写入类名', () => {
    const wrapper = mount(LhForm, { props: { model: {}, inline: true } })
    expect(wrapper.classes()).toContain('lh-form--inline')
  })

  it('label 位置类按 labelPosition 落到 form-item', () => {
    const wrapper = mount(LhForm, {
      props: { model: {}, labelPosition: 'top' },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="x" label="姓名"><InputStub /></LhFormItem>' },
    })
    expect(wrapper.find('.lh-form-item').classes()).toContain('lh-form-item--top')
  })

  it('required 星号随 label 渲染', () => {
    const wrapper = mount(LhForm, {
      props: { model: {} },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="x" label="姓名" required><InputStub /></LhFormItem>' },
    })
    expect(wrapper.find('.lh-form-item__required').text()).toBe('*')
  })

  it('type/pattern/min/max 规则链按声明顺序生效', async () => {
    const model = { email: 'not-an-email' }
    const wrapper = mount(LhForm, {
      props: {
        model,
        rules: { email: [{ required: true, message: '必填' }, { type: 'email', message: '邮箱格式不对' }] },
      },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="email" label="邮箱"><InputStub /></LhFormItem>' },
    })
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-form-item__error').text()).toBe('邮箱格式不对')

    model.email = 'a@b.com'
    expect(await form.validate()).toBe(true)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-form-item__error').exists()).toBe(false)
  })

  it('min/max 按字符串长度判定，len 精确长度', async () => {
    const model = { name: 'ab' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ min: 3, max: 6, message: '长度 3-6' }] } },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="name" label="名称"><InputStub /></LhFormItem>' },
    })
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    model.name = 'abcd'
    expect(await form.validate()).toBe(true)
    model.name = 'abcdefg'
    expect(await form.validate()).toBe(false)
  })

  it('pattern 正则规则', async () => {
    const model = { code: 'XYZ' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { code: [{ pattern: /^\d+$/, message: '仅数字' }] } },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="code" label="编码"><InputStub /></LhFormItem>' },
    })
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-form-item__error').text()).toBe('仅数字')
    model.code = '123'
    expect(await form.validate()).toBe(true)
  })

  it('自定义同步 validator 的错误文案覆盖默认', async () => {
    const model = { name: '违禁词' }
    const wrapper = mount(LhForm, {
      props: {
        model,
        rules: { name: [{ validator: (v: unknown) => (v === '违禁词' ? '含违禁词' : undefined) }] },
      },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="name" label="名称"><InputStub /></LhFormItem>' },
    })
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-form-item__error').text()).toBe('含违禁词')
  })

  it('异步 validator 仍被等待', async () => {
    const model = { name: 'x' }
    const wrapper = mount(LhForm, {
      props: {
        model,
        rules: {
          name: [
            { validator: (v: unknown) => Promise.resolve(v === 'x' ? '异步报错' : undefined) },
          ],
        },
      },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="name" label="名称"><InputStub /></LhFormItem>' },
    })
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean> }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-form-item__error').text()).toBe('异步报错')
  })

  it('嵌套 prop 路径取值与重置', async () => {
    const model = { user: { name: '' } }
    const wrapper = mount(LhForm, {
      props: { model, rules: { 'user.name': [{ required: true, message: '必填' }] } },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="user.name" label="用户名"><InputStub /></LhFormItem>' },
    })
    const form = wrapper.vm as unknown as {
      validate: () => Promise<boolean>
      validateField: (prop: string) => Promise<boolean>
      resetField: (prop: string) => void
    }
    expect(await form.validateField('user.name')).toBe(false)
    model.user.name = '填好了'
    expect(await form.validateField('user.name')).toBe(true)
    form.resetField('user.name')
    expect(model.user.name).toBe('')
  })

  it('resetFields 不误伤未注册的字段', () => {
    const model = { name: '初始', untouched: '保留' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true }] } },
    })
    model.name = '改了'
    model.untouched = '也改了'
    const form = wrapper.vm as unknown as { resetFields: () => void }
    form.resetFields()
    // rules 里的字段被重置；无规则的字段 reset 也回到初始（initialValues 按遍历 rules 记录）
    expect(model.untouched).toBe('也改了')
    expect(model.name).toBe('初始')
  })

  it('重置后清除错误文案与控件 aria-invalid（不只还原值）', async () => {
    const model = { name: '' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true, message: '必填' }] } },
      global: { components: { LhFormItem, InputStub } },
      slots: { default: '<LhFormItem prop="name" label="姓名"><InputStub /></LhFormItem>' },
    })
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean>; resetFields: () => void }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.lh-form-item__error').text()).toBe('必填')
    expect(wrapper.find('.lh-form-item__error').attributes('role')).toBe('alert')

    form.resetFields()
    await wrapper.vm.$nextTick()
    expect(model.name).toBe('')
    expect(wrapper.find('.lh-form-item__error').exists()).toBe(false)
    expect(wrapper.find('.lh-form-item__content').attributes('aria-describedby')).toBeUndefined()
    expect(wrapper.classes()).not.toContain('lh-form-item--error')
  })

  it('resetField 单字段也清除其错误态', async () => {
    const model = { name: '', city: '' }
    const wrapper = mount(LhForm, {
      props: { model, rules: { name: [{ required: true, message: '必填' }], city: [{ required: true, message: '必填' }] } },
      global: { components: { LhFormItem, InputStub } },
      slots: {
        default:
          '<LhFormItem prop="name" label="姓名"><InputStub /></LhFormItem><LhFormItem prop="city" label="城市"><InputStub /></LhFormItem>',
      },
    })
    const form = wrapper.vm as unknown as { validate: () => Promise<boolean>; resetField: (prop: string) => void }
    expect(await form.validate()).toBe(false)
    await wrapper.vm.$nextTick()
    expect(wrapper.findAll('.lh-form-item__error').length).toBe(2)

    form.resetField('name')
    await wrapper.vm.$nextTick()
    const errors = wrapper.findAll('.lh-form-item__error')
    expect(errors.length).toBe(1)
    // 剩下的错误属于 city（name 的 item 已无错误态）
    const remaining = wrapper
      .findAll('.lh-form-item')
      .filter((item) => item.find('.lh-form-item__error').exists())
    expect(remaining.length).toBe(1)
    expect(remaining[0].text()).toContain('城市')
  })
})
