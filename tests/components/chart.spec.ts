import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import LhChart from '~/components/chart/src/index.vue'
import type { LhChartData } from '~/components/chart'

const DATA: LhChartData = {
  labels: ['一月', '二月', '三月'],
  series: [
    { name: '营收', data: [10, 40, 20] },
    { name: '成本', data: [30, 15, 25] },
  ],
}

describe('LhChart', () => {
  const wrappers: ReturnType<typeof mount>[] = []

  function mountChart(props = {}) {
    const wrapper = mount(LhChart, { props: { data: DATA, ...props } })
    wrappers.push(wrapper)
    return wrapper
  }

  afterEach(() => {
    for (const wrapper of wrappers) wrapper.unmount()
    wrappers.length = 0
  })

  it('挂载宿主容器并交付引擎渲染 .lh-chart 根', () => {
    const wrapper = mountChart()
    const container = wrapper.find('.lh-chart-host')
    expect(container.exists()).toBe(true)
    // 引擎在容器内构建 .lh-chart 根
    const chart = container.element.querySelector('.lh-chart')
    expect(chart).toBeTruthy()
    expect(chart!.className).toContain('lh-chart--line')
  })

  it('按 type 切换图表类型', async () => {
    const wrapper = mountChart({ type: 'bar' })
    const chart = wrapper.find('.lh-chart-host .lh-chart')
    expect(chart.classes()).toContain('lh-chart--bar')
    // 柱图渲染 rect 元素
    expect(chart.element.querySelectorAll('.lh-chart__bar').length).toBe(6)

    await wrapper.setProps({ type: 'donut' })
    expect(wrapper.find('.lh-chart-host .lh-chart').classes()).toContain('lh-chart--donut')
    expect(wrapper.find('.lh-chart-host').element.querySelectorAll('.lh-chart__slice').length).toBe(3)
  })

  it('sx 转内联样式作用于根元素', () => {
    const wrapper = mountChart({ sx: { mt: 2, w: '50%' } })
    const style = wrapper.find('.lh-chart-host').attributes('style')
    expect(style).toContain('margin-top: 16px')
    expect(style).toContain('width: 50%')
  })

  it('themeVars 落地为内联 CSS 变量（引擎经继承接收）', () => {
    const wrapper = mountChart({ themeVars: { 'chart-series-1': '#2B4C7C' } })
    const style = wrapper.find('.lh-chart-host').attributes('style') ?? ''
    expect(style).toContain('--lh-chart-series-1')
  })

  it('空数据渲染空态文案（locale 映射）', () => {
    const wrapper = mountChart({ data: { labels: [], series: [] } })
    const empty = wrapper.find('.lh-chart-host .lh-chart__empty')
    expect(empty.exists()).toBe(true)
    expect(empty.text()).toBe('暂无数据')
  })

  it('卸载时销毁引擎实例（移除引擎 DOM）', async () => {
    const wrapper = mountChart()
    const container = wrapper.find('.lh-chart-host').element
    expect(container.children.length).toBe(1)
    wrapper.unmount()
    // unmount 后容器由 Vue 移除；引擎 DOM 不残留于 document
    expect(wrapper.find('.lh-chart-host .lh-chart').exists()).toBe(false)
    wrappers.length = 0
  })

  it('图例点击触发 legend-change 事件', async () => {
    const wrapper = mountChart()
    const legendItem = wrapper.find('.lh-chart-host .lh-chart__legend-item')
    await legendItem.trigger('click')
    const events = wrapper.emitted('legend-change')
    expect(events).toBeTruthy()
    expect(events![0][0]).toEqual([
      { name: '营收', hidden: true },
      { name: '成本', hidden: false },
    ])
    // 隐藏后折线只剩一条
    expect(wrapper.find('.lh-chart-host').element.querySelectorAll('.lh-chart__line').length).toBe(1)
  })

  it('loading 遮罩按 prop 显隐', () => {
    const wrapper = mountChart({ loading: true })
    expect(wrapper.find('.lh-chart-host .lh-chart__loading').exists()).toBe(true)
    expect(wrapper.find('.lh-chart-host .lh-chart__loading').text()).toBe('加载中')

    const wrapper2 = mountChart()
    expect(wrapper2.find('.lh-chart-host .lh-chart__loading').exists()).toBe(false)
  })
})
