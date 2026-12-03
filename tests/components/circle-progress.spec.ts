import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhCircleProgress from '../../packages/components/circle-progress'

// 默认尺寸 120 / 描边 6：r = (120 - 6) / 2 = 57
const RADIUS = 57
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

describe('LhCircleProgress', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认渲染：svg 结构 + viewBox / cx / cy / r 与默认文案', () => {
    const wrapper = mount(LhCircleProgress)
    const svg = wrapper.find('.lh-circle-progress__svg')
    expect(svg.exists()).toBe(true)
    expect(svg.attributes('width')).toBe('120')
    expect(svg.attributes('height')).toBe('120')
    expect(svg.attributes('viewBox')).toBe('0 0 120 120')
    const circles = wrapper.findAll('circle')
    expect(circles).toHaveLength(2)
    expect(circles[0].classes()).toContain('lh-circle-progress__track')
    expect(circles[1].classes()).toContain('lh-circle-progress__arc')
    circles.forEach((c) => {
      expect(c.attributes('cx')).toBe('60')
      expect(c.attributes('cy')).toBe('60')
      expect(c.attributes('r')).toBe(String(RADIUS))
      expect(c.attributes('stroke-width')).toBe('6')
      expect(c.attributes('fill')).toBe('none')
    })
    // 默认文案：0%
    expect(wrapper.find('.lh-circle-progress__text').text()).toBe('0%')
  })

  it('dasharray 随 modelValue 变化', () => {
    const wrapper = mount(LhCircleProgress, { props: { modelValue: 50 } })
    const arc = wrapper.find('.lh-circle-progress__arc')
    const visible = (CIRCUMFERENCE * 50) / 100
    expect(arc.attributes('stroke-dasharray')).toBe(`${visible} ${CIRCUMFERENCE}`)
    expect(arc.attributes('stroke-dashoffset')).toBe('0')
    expect(wrapper.find('.lh-circle-progress__text').text()).toBe('50%')
  })

  it('越界钳制：modelValue 150 / -20 均按 100 / 0 渲染', () => {
    const over = mount(LhCircleProgress, { props: { modelValue: 150 } })
    expect(over.find('.lh-circle-progress__text').text()).toBe('100%')
    const full = `${CIRCUMFERENCE} ${CIRCUMFERENCE}`
    expect(over.find('.lh-circle-progress__arc').attributes('stroke-dasharray')).toBe(full)

    const under = mount(LhCircleProgress, { props: { modelValue: -20 } })
    expect(under.find('.lh-circle-progress__text').text()).toBe('0%')
    expect(under.find('.lh-circle-progress__arc').attributes('stroke-dasharray')).toBe(
      `0 ${CIRCUMFERENCE}`,
    )
  })

  it('clockwise=false：svg 追加 scaleX(-1)', () => {
    const cw = mount(LhCircleProgress, { props: { modelValue: 40 } })
    const cwStyle = cw.find('.lh-circle-progress__svg').attributes('style') ?? ''
    expect(cwStyle).toContain('rotate(-90deg)')
    expect(cwStyle).not.toContain('scaleX(-1)')

    const ccw = mount(LhCircleProgress, { props: { modelValue: 40, clockwise: false } })
    const ccwStyle = ccw.find('.lh-circle-progress__svg').attributes('style') ?? ''
    expect(ccwStyle).toContain('rotate(-90deg)')
    expect(ccwStyle).toContain('scaleX(-1)')
  })

  it('startAngle：旋转角 = startAngle - 90', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 40, startAngle: 90 },
    })
    const style = wrapper.find('.lh-circle-progress__svg').attributes('style') ?? ''
    expect(style).toContain('rotate(0deg)')
  })

  it('渐变色：linearGradient defs + stops 首尾对齐，arc 引用 url(#id)', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 60, color: ['#2B4C7C', '#D9393B'] },
    })
    const gradient = wrapper.find('linearGradient')
    expect(gradient.exists()).toBe(true)
    const id = gradient.attributes('id')
    expect(id).toMatch(/^lh-circle-gradient-/)
    const arcStyle = wrapper.find('.lh-circle-progress__arc').attributes('style') ?? ''
    // jsdom 的 cssstyle 把 url(#id) 序列化为带引号形式
    expect(arcStyle).toContain(`stroke: url("#${id}")`)

    const stops = wrapper.findAll('stop')
    expect(stops).toHaveLength(2)
    expect(stops[0].attributes('offset')).toBe('0')
    expect(stops[0].attributes('stop-color')).toBe('#2B4C7C')
    expect(stops[1].attributes('offset')).toBe('1')
    expect(stops[1].attributes('stop-color')).toBe('#D9393B')
  })

  it('单色 color 走内联 stroke，无渐变 defs', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 60, color: '#2B4C7C' },
    })
    expect(wrapper.find('linearGradient').exists()).toBe(false)
    const arcStyle = wrapper.find('.lh-circle-progress__arc').attributes('style') ?? ''
    expect(arcStyle).toContain('stroke: rgb(43, 76, 124)')
  })

  it('showText=false：根节点加 --no-text 修饰', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 60, showText: false },
    })
    expect(wrapper.find('.lh-circle-progress').classes()).toContain(
      'lh-circle-progress--no-text',
    )
    const visible = mount(LhCircleProgress, { props: { modelValue: 60 } })
    expect(visible.find('.lh-circle-progress').classes()).not.toContain(
      'lh-circle-progress--no-text',
    )
  })

  it('format 自定义文案', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 66, format: (v) => `已完成 ${v}%` },
    })
    expect(wrapper.find('.lh-circle-progress__text').text()).toBe('已完成 66%')
  })

  it('默认插槽覆盖默认文案（插槽收到钳制后的百分比）', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 88 },
      slots: {
        default: '<template #default="{ percentage }">进度 {{ percentage }} 分</template>',
      },
    })
    expect(wrapper.find('.lh-circle-progress__text').text()).toBe('进度 88 分')
    expect(wrapper.text()).not.toContain('88%')
  })

  it('trackColor 透传到轨道圆内联样式', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 30, trackColor: '#EDE8E0' },
    })
    const trackStyle = wrapper.find('.lh-circle-progress__track').attributes('style') ?? ''
    expect(trackStyle).toContain('stroke: rgb(237, 232, 224)')
    // 未传时轨道无内联 stroke，走样式表令牌
    const tokenized = mount(LhCircleProgress, { props: { modelValue: 30 } })
    expect(tokenized.find('.lh-circle-progress__track').attributes('style')).toBeUndefined()
  })

  it('无障碍：role=progressbar + 值域，label 作为 aria-label', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 42, label: '上传进度' },
    })
    const root = wrapper.find('.lh-circle-progress')
    expect(root.attributes('role')).toBe('progressbar')
    expect(root.attributes('aria-valuemin')).toBe('0')
    expect(root.attributes('aria-valuemax')).toBe('100')
    expect(root.attributes('aria-valuenow')).toBe('42')
    expect(root.attributes('aria-label')).toBe('上传进度')
    // 越界钳制进 aria 值
    const clamped = mount(LhCircleProgress, {
      props: { modelValue: 150, label: '上传进度' },
    })
    expect(clamped.find('.lh-circle-progress').attributes('aria-valuenow')).toBe('100')
  })

  it('sx 透传为根节点样式', () => {
    const wrapper = mount(LhCircleProgress, {
      props: { modelValue: 42, sx: { mt: 1 } },
    })
    expect((wrapper.find('.lh-circle-progress').element as HTMLElement).style.marginTop).toBe(
      '8px',
    )
  })
})
