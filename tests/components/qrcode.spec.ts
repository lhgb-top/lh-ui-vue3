import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhQrcode from '../../packages/components/qrcode'

const VALUE = 'https://lhgb.top'

describe('LhQrcode', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('默认渲染：根节点 + svg + 非空 path，viewBox 含默认静默区', () => {
    const wrapper = mount(LhQrcode, { props: { value: VALUE } })
    const root = wrapper.find('.lh-qrcode')
    expect(root.exists()).toBe(true)
    const svg = wrapper.find('.lh-qrcode__svg')
    expect(svg.exists()).toBe(true)
    // 16 字节 URL 自动选 v2：25 模块 + 2×4 静默区 = 33
    expect(svg.attributes('viewBox')).toBe('0 0 33 33')
    const path = wrapper.find('.lh-qrcode__path')
    expect(path.exists()).toBe(true)
    expect(path.attributes('d') ?? '').not.toBe('')
  })

  it('value 变化重算：path 随文本改变', async () => {
    const wrapper = mount(LhQrcode, { props: { value: VALUE } })
    const first = wrapper.find('.lh-qrcode__path').attributes('d')
    await wrapper.setProps({ value: '另一段文本' })
    const second = wrapper.find('.lh-qrcode__path').attributes('d')
    expect(second).not.toBe(first)
    expect(second).not.toBe('')
  })

  it('版本透传：version=4 渲染 33×33 模块矩阵（viewBox 41）', () => {
    const wrapper = mount(LhQrcode, {
      props: { value: VALUE, version: 4 },
    })
    // 4×4 + 17 = 33 模块，+ 2×4 静默区 = 41
    expect(wrapper.find('.lh-qrcode__svg').attributes('viewBox')).toBe('0 0 41 41')
  })

  it('margin 透传：margin=2 时 viewBox = size + 2×2', () => {
    const wrapper = mount(LhQrcode, {
      props: { value: VALUE, margin: 2 },
    })
    // v2 自动版本：25 + 2×2 = 29
    expect(wrapper.find('.lh-qrcode__svg').attributes('viewBox')).toBe('0 0 29 29')
  })

  it('纠错级别透传：L 与 H 的编码结果不同', () => {
    const low = mount(LhQrcode, {
      props: { value: 'lh-ui 家族组件库', level: 'L' },
    })
    const high = mount(LhQrcode, {
      props: { value: 'lh-ui 家族组件库', level: 'H' },
    })
    expect(high.find('.lh-qrcode__path').attributes('d')).not.toBe(
      low.find('.lh-qrcode__path').attributes('d'),
    )
  })

  it('margin=0：path 坐标无静默区偏移，左上角_finder 直贴 0,0', () => {
    const wrapper = mount(LhQrcode, {
      props: { value: VALUE, margin: 0 },
    })
    expect(wrapper.find('.lh-qrcode__svg').attributes('viewBox')).toBe('0 0 25 25')
    const d = wrapper.find('.lh-qrcode__path').attributes('d') ?? ''
    expect(d.startsWith('M0 0h1v1h-1z')).toBe(true)
  })

  it('超容量降级：不抛错、console.warn 记录、svg 不渲染', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // v40-M 字节模式上限约 2331 字节，3000 字节任何级别都必超
    const wrapper = mount(LhQrcode, {
      props: { value: 'a'.repeat(3000) },
    })
    await nextTick()
    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls[0][0]).toContain('lh-qrcode')
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(false)
    // 根节点仍在（空态占位）
    expect(wrapper.find('.lh-qrcode').exists()).toBe(true)
    // 空态根节点无子元素
    expect(wrapper.find('.lh-qrcode').element.children).toHaveLength(0)
    // 恢复正常长度后重新渲染
    await wrapper.setProps({ value: VALUE })
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(true)
  })

  it('指定 version 超容量同样降级（v1 装不下 16 字节）', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(LhQrcode, {
      props: { value: VALUE, version: 1 },
    })
    await nextTick()
    expect(warn).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(false)
  })

  it('空 value：空态占位，根节点在但无 svg', () => {
    const wrapper = mount(LhQrcode)
    expect(wrapper.find('.lh-qrcode').exists()).toBe(true)
    expect(wrapper.find('.lh-qrcode__svg').exists()).toBe(false)
    expect(wrapper.find('.lh-qrcode').element.children).toHaveLength(0)
  })

  it('size 透传：svg 宽高与 --lh-qrcode-size 令牌同步', () => {
    const wrapper = mount(LhQrcode, {
      props: { value: VALUE, size: 200 },
    })
    const svg = wrapper.find('.lh-qrcode__svg')
    expect(svg.attributes('width')).toBe('200')
    expect(svg.attributes('height')).toBe('200')
    expect(wrapper.find('.lh-qrcode').attributes('style')).toContain(
      '--lh-qrcode-size: 200px',
    )
  })

  it('颜色透传：color 覆盖 path fill，bgColor 绘制背景 rect', () => {
    const wrapper = mount(LhQrcode, {
      props: { value: VALUE, color: '#D9393B', bgColor: '#F5F5F5' },
    })
    const path = wrapper.find('.lh-qrcode__path')
    // jsdom 的 style 序列化把十六进制色值归一为 rgb() 形式
    expect(path.attributes('style')).toContain('fill: rgb(217, 57, 59)')
    const rect = wrapper.find('rect')
    expect(rect.exists()).toBe(true)
    expect(rect.attributes('fill')).toBe('#F5F5F5')
    expect(rect.attributes('width')).toBe('33')
  })

  it('未传 bgColor：不绘制背景 rect（透明，走样式表令牌）', () => {
    const wrapper = mount(LhQrcode, { props: { value: VALUE } })
    expect(wrapper.find('rect').exists()).toBe(false)
  })

  it('无障碍：role=img + 默认与自定义 aria-label', () => {
    const wrapper = mount(LhQrcode, { props: { value: VALUE } })
    const root = wrapper.find('.lh-qrcode')
    expect(root.attributes('role')).toBe('img')
    expect(root.attributes('aria-label')).toBe('二维码')

    const custom = mount(LhQrcode, {
      props: { value: VALUE, label: '扫码登录' },
    })
    expect(custom.find('.lh-qrcode').attributes('aria-label')).toBe('扫码登录')
  })

  it('幂等：同一 props 两次渲染 path 完全一致', () => {
    const a = mount(LhQrcode, { props: { value: VALUE, level: 'Q', margin: 2 } })
    const b = mount(LhQrcode, { props: { value: VALUE, level: 'Q', margin: 2 } })
    expect(b.find('.lh-qrcode__path').attributes('d')).toBe(
      a.find('.lh-qrcode__path').attributes('d'),
    )
  })
})
