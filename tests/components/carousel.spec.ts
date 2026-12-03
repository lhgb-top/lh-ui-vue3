import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhCarousel from '../../packages/components/carousel'

const mountCarousel = (props = {}, slots?: Record<string, unknown>) =>
  mount(LhCarousel, { props, slots })

const firePointer = (el: Element, type: string, clientX: number) => {
  // jsdom 无 PointerEvent 构造器且 VTU trigger 无法覆盖 clientX：原生 MouseEvent
  // 透传 clientX，pointerId 缺省（down/up 一致即可通过组件的 pointerId 守卫）
  el.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX } as MouseEventInit))
}

describe('LhCarousel', () => {
  it('渲染根类名（指示器形态/位置）与 aria 播报', () => {
    const wrapper = mountCarousel({ ariaLabel: '画卷' })
    const root = wrapper.find('.lh-carousel')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('lh-carousel--indicator-dots')
    expect(root.classes()).toContain('lh-carousel--indicator-bottom')
    expect(root.attributes('role')).toBe('region')
    expect(root.attributes('aria-label')).toBe('画卷')
  })

  it('默认插槽计页：3 个子节点渲染 3 页与 3 个指示点', () => {
    const wrapper = mountCarousel({}, {
      default: [
        '<div>第一页</div>',
        '<div>第二页</div>',
        '<div>第三页</div>',
      ],
    } as never)
    expect(wrapper.findAll('.lh-carousel__page')).toHaveLength(3)
    expect(wrapper.findAll('.lh-carousel__dot')).toHaveLength(3)
  })

  it('非 loop：末页 next 不再切换；首页 prev 不再切换', async () => {
    const wrapper = mountCarousel({ loop: false, autoplay: 0 }, {
      default: ['<div>一</div>', '<div>二</div>'],
    } as never)
    const vm = wrapper.vm as unknown as { next(): void; prev(): void }
    vm.next()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
    vm.next()
    await wrapper.vm.$nextTick()
    // 已到末页，change 不再发出新值
    expect(wrapper.emitted('change')).toHaveLength(1)
    vm.prev()
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(0)
  })

  it('受控 v-model：外部推进当前页', async () => {
    const wrapper = mountCarousel({ modelValue: 0 }, {
      default: ['<div>一</div>', '<div>二</div>'],
    } as never)
    await wrapper.setProps({ modelValue: 1 })
    expect(
      (wrapper.vm.$data as unknown as { _: unknown })._ === undefined,
    ).toBe(true)
    // 轨道位移反映当前页
    const track = wrapper.find('.lh-carousel__track')
    expect(track.attributes('style')).toContain('-100%')
  })

  it('拖拽手势：pointer 位移超阈值翻页', async () => {
    const wrapper = mountCarousel({ loop: false }, {
      default: ['<div>一</div>', '<div>二</div>'],
    } as never)
    const el = wrapper.find('.lh-carousel').element as HTMLElement
    Object.defineProperty(el, 'clientWidth', { value: 300, configurable: true })
    firePointer(el, 'pointerdown', 200)
    firePointer(el, 'pointermove', 100)
    firePointer(el, 'pointerup', 100)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
  })

  it('自动轮播：autoplay 到点推进并在末页（非 loop）停止', async () => {
    vi.useFakeTimers()
    const wrapper = mountCarousel({ autoplay: 100, loop: false }, {
      default: ['<div>一</div>', '<div>二</div>'],
    } as never)
    vi.advanceTimersByTime(120)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
    vi.advanceTimersByTime(200)
    await wrapper.vm.$nextTick()
    // 末页非 loop 停止，不再发 change
    expect(wrapper.emitted('change')).toHaveLength(1)
    vi.useRealTimers()
  })

  it('disabled 灰化类且手势不翻页', async () => {
    const wrapper = mountCarousel({ disabled: true }, {
      default: ['<div>一</div>', '<div>二</div>'],
    } as never)
    expect(wrapper.classes()).toContain('lh-carousel--disabled')
    const el = wrapper.find('.lh-carousel').element as HTMLElement
    firePointer(el, 'pointerdown', 200)
    firePointer(el, 'pointermove', 0)
    firePointer(el, 'pointerup', 0)
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('指示器点击跳页', async () => {
    const wrapper = mountCarousel({}, { default: ['<div>一</div>', '<div>二</div>'] } as never)
    const dots = wrapper.findAll('.lh-carousel__dot')
    await dots[1].trigger('click')
    expect(wrapper.emitted('change')?.at(-1)?.[0]).toBe(1)
    expect(dots[1].classes()).toContain('lh-carousel__dot--active')
  })
})
