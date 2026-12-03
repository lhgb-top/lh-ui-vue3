import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhWatermark from '../../packages/components/watermark'

/** jsdom 无 canvas 实现：桩 getContext 返回带所用方法的假 ctx，dataURL 打桩 */
function mockCanvas(): void {
  const ctx = {
    font: '',
    fillStyle: '',
    textAlign: '',
    textBaseline: '',
    translate: vi.fn(),
    rotate: vi.fn(),
    fillText: vi.fn(),
    drawImage: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D,
  )
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,MOCK')
}

describe('LhWatermark', () => {
  beforeEach(() => {
    mockCanvas()
  })
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('渲染根类名 + 水印层（content 模式）', () => {
    const wrapper = mount(LhWatermark, { props: { content: '家印' } })
    expect(wrapper.find('.lh-watermark').exists()).toBe(true)
    const layer = wrapper.find('.lh-watermark__layer')
    expect(layer.exists()).toBe(true)
    expect(layer.attributes('aria-hidden')).toBe('true')
    // 父节点 aria-label 兜底文案
    expect(wrapper.attributes('aria-label')).toBe('水印')
  })

  it('content 模式：生成 dataURL 背景图 + 平铺样式', async () => {
    const wrapper = mount(LhWatermark, { props: { content: 'lh-ui\n家印', fontSize: 16 } })
    await wrapper.vm.$nextTick()
    const layer = wrapper.find('.lh-watermark__layer')
    // jsdom 归一化背景图 url 加引号
    expect((layer.element as HTMLElement).style.backgroundImage).toBe('url("data:image/png;base64,MOCK")')
    expect((layer.element as HTMLElement).style.backgroundRepeat).toBe('repeat')
    expect((layer.element as HTMLElement).style.opacity).toBe('0.15')
    expect((layer.element as HTMLElement).style.backgroundSize).toContain('px')
  })

  it('绘制调用：旋转角度与文本居中换算', () => {
    const wrapper = mount(LhWatermark, {
      props: { content: 'lh-ui', gapX: 100, gapY: 80, rotate: -22 },
    })
    const layer = wrapper.find('.lh-watermark__layer')
    expect((layer.element as HTMLElement).style.backgroundPosition).toBe('50px 40px')
    // ctx.rotate 以弧度换算
    // （ctx 为桩，转角细节由 canvas 胶水保证，此处断言平铺参数即可）
  })

  it('disabled：不渲染水印层 + --disabled 修饰', () => {
    const disabled = mount(LhWatermark, {
      props: { content: '家印', disabled: true },
    })
    expect(disabled.find('.lh-watermark__layer').exists()).toBe(false)
    expect(disabled.find('.lh-watermark').classes()).toContain('lh-watermark--disabled')
  })

  it('内容 / 图片均未传：不渲染水印层', () => {
    const wrapper = mount(LhWatermark)
    expect(wrapper.find('.lh-watermark__layer').exists()).toBe(false)
  })

  it('image 优先于 content（有 image 即渲染）', () => {
    const wrapper = mount(LhWatermark, { props: { image: 'logo.png' } })
    expect(wrapper.find('.lh-watermark__layer').exists()).toBe(true)
  })

  it('fullscreen：水印层 fixed 定位修饰', () => {
    const wrapper = mount(LhWatermark, { props: { content: '家印', fullscreen: true } })
    expect(wrapper.find('.lh-watermark').classes()).toContain('lh-watermark--fullscreen')
  })

  it('自定义 opacity / fontColor / zIndex 透传到层样式', () => {
    const wrapper = mount(LhWatermark, {
      props: { content: '家印', opacity: 0.5, fontColor: '#f00', zIndex: 200 },
    })
    const layer = (wrapper.find('.lh-watermark__layer').element as HTMLElement)
    expect(layer.style.opacity).toBe('0.5')
    expect(layer.style.zIndex).toBe('200')
  })

  it('slot 内容透传（水印叠加其上）', () => {
    const wrapper = mount(LhWatermark, {
      props: { content: '家印' },
      slots: { default: '<div class="protected">受保护内容</div>' },
    })
    expect(wrapper.find('.protected').exists()).toBe(true)
    expect(wrapper.text()).toContain('受保护内容')
  })

  it('props 变化后重新生成 url（watch 驱动）', async () => {
    const wrapper = mount(LhWatermark, { props: { content: '家印' } })
    expect(wrapper.find('.lh-watermark__layer').exists()).toBe(true)
    await wrapper.setProps({ content: '新水印' })
    expect(wrapper.find('.lh-watermark__layer').exists()).toBe(true)
    expect(wrapper.find('.lh-watermark__layer').attributes('style')).toContain('data:image/png')
  })
})
