import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhFloatingPanel from '../../packages/components/floating-panel'

/** jsdom 默认视口高度 768：'40%' 锚点 = 307.2 */
const VIEWPORT_H = 768
const ANCHOR_40 = (VIEWPORT_H * 40) / 100

/** 与 image-preview spec 同口径：直接 dispatchEvent 喂 clientY
 * （VTU trigger 无法改写 MouseEvent 只读属性） */
function dispatchPointer(el: Element, type: string, y: number): void {
  el.dispatchEvent(new PointerEvent(type, { bubbles: true, clientY: y, button: 0 }))
}

describe('LhFloatingPanel', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认渲染：root 类 + 把手 + 默认档位高度 60px + 修饰（safe-area / content-draggable）', () => {
    const wrapper = mount(LhFloatingPanel)
    const root = wrapper.find('.lh-floating-panel')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('lh-floating-panel--safe-area')
    expect(root.classes()).toContain('lh-floating-panel--content-draggable')
    expect(root.attributes('style')).toContain('height: 60px')
    expect(wrapper.find('.lh-floating-panel__handle').exists()).toBe(true)
    expect(wrapper.find('.lh-floating-panel__header').exists()).toBe(true)
    expect(wrapper.find('.lh-floating-panel__content').exists()).toBe(true)
    // 默认无 dragging 修饰
    expect(root.classes()).not.toContain('lh-floating-panel--dragging')
  })

  it('默认锚点 [60, "40%"]：非受控时落在最低档，aria 标签「第 1 / 2 档」', () => {
    const wrapper = mount(LhFloatingPanel)
    expect(wrapper.find('.lh-floating-panel').attributes('aria-label')).toBe(
      '悬浮面板 第 1 / 2 档',
    )
  })

  it('normalizeAnchors 百分比换算：anchors=["50%"] 高度 = 视口一半', () => {
    const wrapper = mount(LhFloatingPanel, { props: { anchors: ['50%'] } })
    expect(wrapper.find('.lh-floating-panel').attributes('style')).toContain(
      `height: ${VIEWPORT_H / 2}px`,
    )
  })

  it('锚点乱序自动升序：[300, 100] 默认落最低档 100px', () => {
    const wrapper = mount(LhFloatingPanel, { props: { anchors: [300, 100] } })
    expect(wrapper.find('.lh-floating-panel').attributes('style')).toContain('height: 100px')
  })

  it('拖拽跟手与松手吸附（非受控）：超过半程吸附到高挡，抛 change / update:modelValue / heightChange', async () => {
    const wrapper = mount(LhFloatingPanel)
    const root = wrapper.find('.lh-floating-panel')
    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    // 拖拽中：--dragging 修饰 + 跟手高度（startY 708 - currentY 608 = 100 → 160）
    dispatchPointer(header.element, 'pointermove', 608)
    await nextTick()
    expect(root.classes()).toContain('lh-floating-panel--dragging')
    expect(root.attributes('style')).toContain('height: 160px')
    expect(wrapper.emitted('heightChange')![0]).toEqual([160])
    // 再拖高：60 + (708 - 200) = 568 → 钳制到 307.2
    dispatchPointer(header.element, 'pointermove', 200)
    await nextTick()
    expect(root.attributes('style')).toContain(`height: ${ANCHOR_40}px`)
    // 松手：吸附到第 1 档（最近锚点）
    dispatchPointer(header.element, 'pointerup', 200)
    await nextTick()
    expect(wrapper.emitted('change')![0]).toEqual([1])
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([1])
    // 跟手过程中的 heightChange 已发射，吸附后高度 = 档位高度
    const heights = wrapper.emitted('heightChange')!.map((args) => args[0])
    expect(heights).toContain(ANCHOR_40)
    // 松手后退出 dragging 修饰
    expect(root.classes()).not.toContain('lh-floating-panel--dragging')
  })

  it('拖拽不足半程：吸附回原档，不抛 change', async () => {
    const wrapper = mount(LhFloatingPanel)
    const root = wrapper.find('.lh-floating-panel')
    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    dispatchPointer(header.element, 'pointermove', 688)
    await nextTick()
    expect(root.attributes('style')).toContain('height: 80px')
    dispatchPointer(header.element, 'pointerup', 688)
    await nextTick()
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(root.attributes('style')).toContain('height: 60px')
  })

  it('受控模式：modelValue 决定档位；拖拽松手只抛事件不改内部态（父组件不更新则回弹）', async () => {
    const wrapper = mount(LhFloatingPanel, { props: { modelValue: 0 } })
    const root = wrapper.find('.lh-floating-panel')
    expect(root.attributes('style')).toContain('height: 60px')
    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    dispatchPointer(header.element, 'pointermove', 200)
    dispatchPointer(header.element, 'pointerup', 200)
    await nextTick()
    // 松手抛 update:modelValue + change，但 modelValue 未变 → 高度回弹到第 0 档
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([1])
    expect(wrapper.emitted('change')![0]).toEqual([1])
    expect(root.attributes('style')).toContain('height: 60px')
    // 外部受控切换：modelValue=1 落到 40% 档
    await wrapper.setProps({ modelValue: 1 })
    expect(root.attributes('style')).toContain(`height: ${ANCHOR_40}px`)
  })

  it('受控模式：modelValue 越界钳制到最近档', async () => {
    const wrapper = mount(LhFloatingPanel, { props: { modelValue: 5 } })
    expect(wrapper.find('.lh-floating-panel').attributes('style')).toContain(
      `height: ${ANCHOR_40}px`,
    )
    await wrapper.setProps({ modelValue: -3 })
    expect(wrapper.find('.lh-floating-panel').attributes('style')).toContain('height: 60px')
  })

  it('heightChange：高度变化即发射（跟手 + 吸附两口径）', async () => {
    const wrapper = mount(LhFloatingPanel)
    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    dispatchPointer(header.element, 'pointermove', 608)
    dispatchPointer(header.element, 'pointermove', 508)
    dispatchPointer(header.element, 'pointerup', 508)
    const heights = wrapper.emitted('heightChange')!.map((args) => args[0])
    expect(heights).toEqual([160, 260, ANCHOR_40])
  })

  it('disabled：--disabled 修饰 + 头部不响应拖拽', async () => {
    const wrapper = mount(LhFloatingPanel, { props: { disabled: true } })
    const root = wrapper.find('.lh-floating-panel')
    expect(root.classes()).toContain('lh-floating-panel--disabled')
    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    dispatchPointer(header.element, 'pointermove', 200)
    dispatchPointer(header.element, 'pointerup', 200)
    expect(wrapper.emitted('heightChange')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(root.attributes('style')).toContain('height: 60px')
  })

  it('safeAreaInsetBottom=false：去掉 --safe-area 修饰', () => {
    const wrapper = mount(LhFloatingPanel, { props: { safeAreaInsetBottom: false } })
    expect(wrapper.find('.lh-floating-panel').classes()).not.toContain(
      'lh-floating-panel--safe-area',
    )
  })

  it('header 插槽：覆盖默认把手，拖拽手势仍在头部生效', async () => {
    const wrapper = mount(LhFloatingPanel, {
      slots: {
        header: '<template #header><div class="custom-handle">拖我</div></template>',
      },
    })
    expect(wrapper.find('.lh-floating-panel__handle').exists()).toBe(false)
    expect(wrapper.find('.custom-handle').text()).toBe('拖我')
    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    dispatchPointer(header.element, 'pointermove', 200)
    dispatchPointer(header.element, 'pointerup', 200)
    expect(wrapper.emitted('change')![0]).toEqual([1])
  })

  it('默认插槽渲染面板内容', () => {
    const wrapper = mount(LhFloatingPanel, {
      slots: { default: '<div class="panel-body">面板内容</div>' },
    })
    expect(wrapper.find('.lh-floating-panel__content .panel-body').text()).toBe('面板内容')
  })

  it('contentDraggable=false：内容区不参与拖拽，头部仍可拖', async () => {
    const wrapper = mount(LhFloatingPanel, { props: { contentDraggable: false } })
    const root = wrapper.find('.lh-floating-panel')
    expect(root.classes()).not.toContain('lh-floating-panel--content-draggable')
    const content = wrapper.find('.lh-floating-panel__content')
    dispatchPointer(content.element, 'pointerdown', 708)
    dispatchPointer(content.element, 'pointermove', 200)
    dispatchPointer(content.element, 'pointerup', 200)
    expect(wrapper.emitted('heightChange')).toBeUndefined()
    expect(root.attributes('style')).toContain('height: 60px')

    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    dispatchPointer(header.element, 'pointermove', 200)
    dispatchPointer(header.element, 'pointerup', 200)
    expect(wrapper.emitted('change')![0]).toEqual([1])
  })

  it('内容区默认可拖（contentDraggable=true）：从内容区起拖同样跟手吸附', async () => {
    const wrapper = mount(LhFloatingPanel)
    const content = wrapper.find('.lh-floating-panel__content')
    dispatchPointer(content.element, 'pointerdown', 708)
    dispatchPointer(content.element, 'pointermove', 200)
    dispatchPointer(content.element, 'pointerup', 200)
    expect(wrapper.emitted('change')![0]).toEqual([1])
  })

  it('锚点含数值与百分比混合：[60, "40%", 600] 升序后默认落最低档', async () => {
    const wrapper = mount(LhFloatingPanel, {
      props: { anchors: [60, '40%', 600] },
    })
    const root = wrapper.find('.lh-floating-panel')
    expect(root.attributes('style')).toContain('height: 60px')
    const header = wrapper.find('.lh-floating-panel__header')
    dispatchPointer(header.element, 'pointerdown', 708)
    dispatchPointer(header.element, 'pointermove', 208)
    await nextTick()
    // 60 + (708 - 208) = 560，钳制在 [60, 600] 区间内
    expect(root.attributes('style')).toContain('height: 560px')
    // 560 离最高档 600 最近 → 吸附到第 2 档
    dispatchPointer(header.element, 'pointerup', 208)
    expect(wrapper.emitted('change')![0]).toEqual([2])
  })

  it('sx 透传为根节点样式', () => {
    const wrapper = mount(LhFloatingPanel, { props: { sx: { mt: 1 } } })
    expect((wrapper.find('.lh-floating-panel').element as HTMLElement).style.marginTop).toBe(
      '8px',
    )
  })
})
