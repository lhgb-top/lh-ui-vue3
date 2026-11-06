import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import LhCollapse, { LhCollapseItem } from '~/components/collapse'

const Host = defineComponent({
  components: { LhCollapse, LhCollapseItem },
  props: { modelValue: { type: undefined, default: undefined }, accordion: Boolean },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit }) {
    return () =>
      h(LhCollapse, {
        modelValue: props.modelValue,
        accordion: props.accordion,
        'onUpdate:modelValue': (v: unknown) => emit('update:modelValue', v),
        onChange: (v: unknown) => emit('change', v),
      }, () => [
        h(LhCollapseItem, { name: 'a', title: '面板甲' }, () => '内容甲'),
        h(LhCollapseItem, { name: 'b', title: '面板乙' }, () => '内容乙'),
        h(LhCollapseItem, { name: 'c', title: '禁用面板', disabled: true }, () => '内容丙'),
      ])
  },
})

const findHeaders = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('.lh-collapse__header')

describe('LhCollapse Component', () => {
  it('renders headers as buttons with aria-expanded and regions with ids', async () => {
    const wrapper = mount(Host)
    const headers = findHeaders(wrapper)
    expect(headers.length).toBe(3)
    expect(headers[0].attributes('aria-expanded')).toBe('false')
    const region = wrapper.find('.lh-collapse__wrap')
    expect(region.attributes('role')).toBe('region')
    expect(region.attributes('aria-labelledby')).toBe(headers[0].attributes('id'))
    expect(region.attributes('aria-controls')).toBeUndefined()
    expect(headers[0].attributes('aria-controls')).toBe(region.attributes('id'))
  })

  it('toggles panels and expands content', async () => {
    const wrapper = mount(Host)
    await findHeaders(wrapper)[0].trigger('click')
    expect(findHeaders(wrapper)[0].attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.lh-collapse__item--active').exists()).toBe(true)
  })

  it('enforces the accordion constraint', async () => {
    const wrapper = mount(Host, { props: { accordion: true } })
    await findHeaders(wrapper)[0].trigger('click')
    await findHeaders(wrapper)[1].trigger('click')
    const expanded = findHeaders(wrapper).filter((h) => h.attributes('aria-expanded') === 'true')
    expect(expanded.length).toBe(1)
    expect(expanded[0].text()).toContain('面板乙')
  })

  it('blocks disabled items', async () => {
    const wrapper = mount(Host)
    await findHeaders(wrapper)[2].trigger('click')
    expect(findHeaders(wrapper)[2].attributes('aria-expanded')).toBe('false')
    expect(findHeaders(wrapper)[2].attributes('disabled')).toBeDefined()
  })

  it('非受控（无 modelValue）切换时抛 change 全量数组', async () => {
    const wrapper = mount(Host)
    await findHeaders(wrapper)[0].trigger('click')
    await findHeaders(wrapper)[1].trigger('click')
    expect(wrapper.emitted('change')?.[0]).toEqual([['a']])
    expect(wrapper.emitted('change')?.[1]).toEqual([['a', 'b']])
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('手风琴非受控时 change 抛单值', async () => {
    const wrapper = mount(Host, { props: { accordion: true } })
    await findHeaders(wrapper)[0].trigger('click')
    expect(wrapper.emitted('change')?.[0]).toEqual(['a'])
    await findHeaders(wrapper)[1].trigger('click')
    expect(wrapper.emitted('change')?.[1]).toEqual(['b'])
  })

  it('受控模式：点击只抛 update:modelValue，内部不落值', async () => {
    const wrapper = mount(Host, { props: { modelValue: [] } })
    await findHeaders(wrapper)[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a']])
    expect(wrapper.emitted('change')).toBeUndefined()
    // 未回写时 UI 不自行展开（受控语义）
    expect(findHeaders(wrapper)[0].attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('受控模式：外部 modelValue 变更后 UI 回显', async () => {
    const wrapper = mount(Host, { props: { modelValue: [] } })
    expect(findHeaders(wrapper)[0].attributes('aria-expanded')).toBe('false')
    await wrapper.setProps({ modelValue: ['a', 'b'] })
    expect(findHeaders(wrapper)[0].attributes('aria-expanded')).toBe('true')
    expect(findHeaders(wrapper)[1].attributes('aria-expanded')).toBe('true')
    expect(findHeaders(wrapper)[2].attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('受控回写形态下切换闭环', async () => {
    const active = ref<string[]>([])
    const wrapper = mount(Host, {
      props: { modelValue: active.value },
      attrs: {
        'onUpdate:modelValue': (v: string[]) => {
          active.value = v
          wrapper.setProps({ modelValue: v })
        },
      },
    })
    await findHeaders(wrapper)[0].trigger('click')
    expect(active.value).toEqual(['a'])
    expect(findHeaders(wrapper)[0].attributes('aria-expanded')).toBe('true')
    await findHeaders(wrapper)[0].trigger('click')
    expect(active.value).toEqual([])
    expect(findHeaders(wrapper)[0].attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('title 插槽覆盖默认标题', () => {
    const Custom = defineComponent({
      components: { LhCollapse, LhCollapseItem },
      setup() {
        return () =>
          h(LhCollapse, {}, () => [
            h(LhCollapseItem, { name: 'a' }, { title: () => '插槽标题', default: () => '内容' }),
          ])
      },
    })
    const wrapper = mount(Custom)
    expect(wrapper.find('.lh-collapse__header').text()).toContain('插槽标题')
    expect(wrapper.find('.lh-collapse__content').text()).toBe('内容')
  })
})
