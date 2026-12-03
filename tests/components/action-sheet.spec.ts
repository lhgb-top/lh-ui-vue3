import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhActionSheet from '~/components/action-sheet'

const ITEMS = [
  { name: '拍一张', subname: '从相机拍摄' },
  { name: '相册', group: 'lib' },
  { name: '文档', group: 'lib' },
  { name: '删除', color: 'danger' as const },
  { name: '不可用', disabled: true },
]

describe('LhActionSheet', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('modelValue=false：不渲染面板与遮罩', () => {
    mount(LhActionSheet, { props: { modelValue: false, items: ITEMS } })
    expect(document.querySelector('.lh-action-sheet')).toBeNull()
    expect(document.querySelector('.lh-action-sheet__mask')).toBeNull()
  })

  it('modelValue=true：渲染遮罩 + 面板 + 标题 + 动作项（Teleport 到 body）', async () => {
    mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS, title: '选择来源' },
    })
    await nextTick()
    const panel = document.querySelector('.lh-action-sheet')
    expect(panel).not.toBeNull()
    expect(document.querySelector('.lh-action-sheet__mask')).not.toBeNull()
    expect(panel!.querySelector('.lh-action-sheet__header')?.textContent).toBe('选择来源')
    expect(panel!.querySelectorAll('.lh-action-sheet__name')).toHaveLength(5)
    expect(panel!.querySelector('.lh-action-sheet__subname')?.textContent).toBe('从相机拍摄')
  })

  it('点击非禁用项抛 select（item 引用 + 全局下标）并关闭', async () => {
    const wrapper = mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS },
    })
    await nextTick()
    const buttons = document.querySelectorAll('.lh-action-sheet__item')
    ;(buttons[3] as HTMLElement).click()
    const selectEvents = wrapper.emitted('select')
    expect(selectEvents).toHaveLength(1)
    expect(selectEvents![0][0]).toMatchObject({ name: '删除' })
    // 第 4 项（下标 3）为全局下标
    expect(selectEvents![0][1]).toBe(3)
    const updateEvents = wrapper.emitted('update:modelValue')
    expect(updateEvents).toHaveLength(1)
    expect(updateEvents![0][0]).toBe(false)
    // 关闭后面板卸载
    await nextTick()
    expect(document.querySelector('.lh-action-sheet')).toBeNull()
  })

  it('禁用项：--disabled 类 + 不抛 select 也不关闭', async () => {
    const wrapper = mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS },
    })
    await nextTick()
    const buttons = document.querySelectorAll('.lh-action-sheet__item')
    expect(buttons[4].className).toContain('lh-action-sheet__item--disabled')
    ;(buttons[4] as HTMLElement).click()
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(document.querySelector('.lh-action-sheet')).not.toBeNull()
  })

  it('danger 项追加 --danger；自定义色值落到行内样式', async () => {
    mount(LhActionSheet, {
      props: {
        modelValue: true,
        items: [ITEMS[3], { name: '自定义', color: '#D9393B' }],
      },
    })
    await nextTick()
    const buttons = document.querySelectorAll('.lh-action-sheet__item')
    expect(buttons[0].className).toContain('lh-action-sheet__item--danger')
    expect(buttons[0].getAttribute('style') ?? '').not.toContain('#D9393B')
    // 非 Danger 的自定义色走行内样式（jsdom 把十六进制归一为 rgb()）
    expect(buttons[1].getAttribute('style')).toContain('rgb(217, 57, 59)')
  })

  it('遮罩点击关闭（closeOnClickMask 默认 true）', async () => {
    const wrapper = mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS },
    })
    await nextTick()
    ;(document.querySelector('.lh-action-sheet__mask') as HTMLElement).click()
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(false)
  })

  it('closeOnClickMask=false：遮罩点击不关闭', async () => {
    const wrapper = mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS, closeOnClickMask: false },
    })
    await nextTick()
    ;(document.querySelector('.lh-action-sheet__mask') as HTMLElement).click()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(document.querySelector('.lh-action-sheet')).not.toBeNull()
  })

  it('取消按钮：默认文案「取消」，点击抛 cancel 并关闭', async () => {
    const wrapper = mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS },
    })
    await nextTick()
    const cancel = document.querySelector('.lh-action-sheet__cancel') as HTMLElement
    expect(cancel.textContent).toBe('取消')
    cancel.click()
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    await nextTick()
    expect(document.querySelector('.lh-action-sheet')).toBeNull()
  })

  it('cancelText 显式空串：不渲染取消按钮', async () => {
    mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS, cancelText: '' },
    })
    await nextTick()
    expect(document.querySelector('.lh-action-sheet__cancel')).toBeNull()
  })

  it('分组：相邻同 group 划组，组间分隔（两个 __group 节点）', async () => {
    mount(LhActionSheet, { props: { modelValue: true, items: ITEMS } })
    await nextTick()
    const groups = document.querySelectorAll('.lh-action-sheet__group')
    // 默认组（拍一张）+ lib 组（相册 / 文档）+ 尾部相邻默认组（删除 / 不可用）
    expect(groups).toHaveLength(3)
  })

  it('Esc 关闭（document keydown），且面板卸载', async () => {
    const wrapper = mount(LhActionSheet, {
      props: { modelValue: true, items: ITEMS },
    })
    await nextTick()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    await nextTick()
    expect(document.querySelector('.lh-action-sheet')).toBeNull()
  })

  it('modelValue 外部切换：true → 打开 / false → 关闭', async () => {
    const wrapper = mount(LhActionSheet, {
      props: { modelValue: false, items: ITEMS },
    })
    expect(document.querySelector('.lh-action-sheet')).toBeNull()
    await wrapper.setProps({ modelValue: true })
    expect(document.querySelector('.lh-action-sheet')).not.toBeNull()
    await wrapper.setProps({ modelValue: false })
    expect(document.querySelector('.lh-action-sheet')).toBeNull()
  })
})
