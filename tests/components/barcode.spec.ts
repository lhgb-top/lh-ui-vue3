import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhBarcode from '~/components/barcode'
import {
  encodeBarcode,
  countBarcodeDarkModules,
} from '@lh-ui/share/core/barcode'

const VALUE = 'LH-UI-2026'

describe('LhBarcode', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('默认渲染：根节点 + svg + 非空 path，viewBox 含默认静默区', () => {
    const wrapper = mount(LhBarcode, { props: { value: VALUE } })
    const root = wrapper.find('.lh-barcode')
    expect(root.exists()).toBe(true)
    const svg = wrapper.find('.lh-barcode__svg')
    expect(svg.exists()).toBe(true)
    const modules = encodeBarcode(VALUE, { margin: 10 }).modules
    expect(svg.attributes('viewBox')).toBe(`0 0 ${modules} 1`)
    expect(wrapper.find('.lh-barcode__path').attributes('d') ?? '').not.toBe('')
  })

  it('默认不渲染可读文字；showText=true 渲染原文', () => {
    const plain = mount(LhBarcode, { props: { value: VALUE } })
    expect(plain.find('.lh-barcode__text').exists()).toBe(false)

    const withText = mount(LhBarcode, { props: { value: VALUE, showText: true } })
    expect(withText.find('.lh-barcode__text').text()).toBe(VALUE)
  })

  it('EAN13：12 位输入自动补校验位，文字为 13 位', () => {
    const wrapper = mount(LhBarcode, {
      props: { value: '690123456789', type: 'EAN13', showText: true },
    })
    const modules = encodeBarcode('690123456789', { margin: 10, type: 'EAN13' }).modules
    expect(wrapper.find('.lh-barcode__svg').attributes('viewBox')).toBe(
      `0 0 ${modules} 1`,
    )
    // 690123456789 的标准校验位为 2
    expect(wrapper.find('.lh-barcode__text').text()).toBe('6901234567892')
  })

  it('EAN13 校验位不匹配：降级空态（console.warn + 不渲染 svg）', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(LhBarcode, {
      props: { value: '6901234567893', type: 'EAN13' },
    })
    await nextTick()
    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls[0][0]).toContain('lh-barcode')
    expect(wrapper.find('.lh-barcode__svg').exists()).toBe(false)
    expect(wrapper.find('.lh-barcode').exists()).toBe(true)
  })

  it('CODE128 含非 ASCII 字符：降级空态', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const wrapper = mount(LhBarcode, { props: { value: '中文条码' } })
    await nextTick()
    expect(warn).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.lh-barcode__svg').exists()).toBe(false)
    // 恢复合法值后重新渲染
    await wrapper.setProps({ value: VALUE })
    expect(wrapper.find('.lh-barcode__svg').exists()).toBe(true)
  })

  it('空 value：空态占位，根节点在但无 svg', () => {
    const wrapper = mount(LhBarcode)
    expect(wrapper.find('.lh-barcode').exists()).toBe(true)
    expect(wrapper.find('.lh-barcode__svg').exists()).toBe(false)
  })

  it('margin 透传：viewBox 模块数随静默区变化', () => {
    const narrow = mount(LhBarcode, { props: { value: VALUE, margin: 2 } })
    const wide = mount(LhBarcode, { props: { value: VALUE, margin: 10 } })
    const narrowModules = parseInt(
      narrow.find('.lh-barcode__svg').attributes('viewBox')!.split(' ')[2],
      10,
    )
    const wideModules = parseInt(
      wide.find('.lh-barcode__svg').attributes('viewBox')!.split(' ')[2],
      10,
    )
    expect(narrowModules).toBe(wideModules - 16)
  })

  it('尺寸与颜色透传：svg 宽高、color 覆盖 fill、bgColor 绘制背景 rect', () => {
    const wrapper = mount(LhBarcode, {
      props: { value: VALUE, height: 80, color: '#D9393B', bgColor: '#F5F5F5' },
    })
    const svg = wrapper.find('.lh-barcode__svg')
    expect(svg.attributes('height')).toBe('80')
    // 宽 = 模块数 × 2（单模块 2px）
    const modules = parseInt(svg.attributes('viewBox')!.split(' ')[2], 10)
    expect(svg.attributes('width')).toBe(String(modules * 2))
    expect(wrapper.find('.lh-barcode__path').attributes('style')).toContain(
      'fill: rgb(217, 57, 59)',
    )
    const rect = wrapper.find('rect')
    expect(rect.exists()).toBe(true)
    expect(rect.attributes('fill')).toBe('#F5F5F5')
  })

  it('未传 bgColor：不绘制背景 rect（透明，走样式表令牌）', () => {
    const wrapper = mount(LhBarcode, { props: { value: VALUE } })
    expect(wrapper.find('rect').exists()).toBe(false)
  })

  it('条模块统计与编码一致（countBarcodeDarkModules 对账）', () => {
    const wrapper = mount(LhBarcode, { props: { value: VALUE } })
    const result = encodeBarcode(VALUE, { margin: 10 })
    // path 段数 = 深色模块数（每条一个 M 段）
    const segments = (wrapper.find('.lh-barcode__path').attributes('d') ?? '').match(/M/g)
    expect(segments).toHaveLength(countBarcodeDarkModules(result))
  })

  it('无障碍：role=img + 默认与自定义 aria-label', () => {
    const wrapper = mount(LhBarcode, { props: { value: VALUE } })
    const root = wrapper.find('.lh-barcode')
    expect(root.attributes('role')).toBe('img')
    expect(root.attributes('aria-label')).toBe('条形码')

    const custom = mount(LhBarcode, {
      props: { value: VALUE, label: '快递单号' },
    })
    expect(custom.find('.lh-barcode').attributes('aria-label')).toBe('快递单号')
  })

  it('幂等：同一 props 两次渲染 path 完全一致', () => {
    const a = mount(LhBarcode, { props: { value: VALUE, margin: 4 } })
    const b = mount(LhBarcode, { props: { value: VALUE, margin: 4 } })
    expect(b.find('.lh-barcode__path').attributes('d')).toBe(
      a.find('.lh-barcode__path').attributes('d'),
    )
  })
})
