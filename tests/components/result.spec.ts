import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LhResult from '~/components/result/src/index.vue'

describe('LhResult', () => {
  it('渲染状态类与 live region 角色', () => {
    const wrapper = mount(LhResult, { props: { status: 'success' } })
    expect(wrapper.classes()).toContain('lh-result')
    expect(wrapper.classes()).toContain('lh-result--success')
    expect(wrapper.attributes('role')).toBe('status')
  })

  it('四态各渲染默认图标（SVG path 非空）', () => {
    for (const status of ['success', 'warning', 'error', 'info'] as const) {
      const wrapper = mount(LhResult, { props: { status } })
      expect(wrapper.find('.lh-result__icon').exists()).toBe(true)
      const path = wrapper.find('svg path')
      expect(path.exists()).toBe(true)
      expect(path.attributes('d')).toBeTruthy()
    }
  })

  it('自定义图标覆盖状态默认', () => {
    const wrapper = mount(LhResult, {
      props: { status: 'success', icon: 'setting' },
    })
    expect(wrapper.find('.lh-result__icon').exists()).toBe(true)
    // setting 图标 path 与 check 不同：svg 存在且 path d 非空
    const path = wrapper.find('svg path')
    expect(path.exists()).toBe(true)
    expect(path.attributes('d')).toBeTruthy()
  })

  it('icon=false 时不渲染图标（传空字符串）', () => {
    const wrapper = mount(LhResult, { props: { icon: '' } })
    expect(wrapper.find('.lh-result__icon').exists()).toBe(false)
  })

  it('标题 / 副标题属性与插槽', () => {
    const wrapper = mount(LhResult, {
      props: { title: '操作成功', subTitle: '耗时 2 秒' },
    })
    expect(wrapper.find('.lh-result__title').text()).toBe('操作成功')
    expect(wrapper.find('.lh-result__subtitle').text()).toBe('耗时 2 秒')

    const slotted = mount(LhResult, {
      props: { status: 'error' },
      slots: {
        title: '插槽标题',
        subTitle: '插槽副标题',
      },
    })
    expect(slotted.find('.lh-result__title').text()).toBe('插槽标题')
    expect(slotted.find('.lh-result__subtitle').text()).toBe('插槽副标题')
  })

  it('无副标题时不渲染副标题节点', () => {
    const wrapper = mount(LhResult, { props: { title: 'x' } })
    expect(wrapper.find('.lh-result__subtitle').exists()).toBe(false)
  })

  it('extra 插槽渲染', () => {
    const wrapper = mount(LhResult, {
      slots: { extra: '<button>返回</button>' },
    })
    expect(wrapper.find('.lh-result__extra').exists()).toBe(true)
    expect(wrapper.find('.lh-result__extra button').exists()).toBe(true)
  })

  it('非法 status 降级 info', () => {
    const wrapper = mount(LhResult, { props: { status: 'danger' as never } })
    expect(wrapper.classes()).toContain('lh-result--info')
  })
})
