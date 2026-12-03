import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LhCountdown from '../../packages/components/countdown'

describe('LhCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('渲染根类名与 role=timer 可达名称', () => {
    const wrapper = mount(LhCountdown, {
      props: { modelValue: 65_000 },
    })
    const root = wrapper.find('.lh-countdown')
    expect(root.exists()).toBe(true)
    expect(root.attributes('role')).toBe('timer')
    expect(root.attributes('aria-label')).toBeTruthy()
    expect(root.classes()).not.toContain('lh-countdown--disabled')
  })

  it('受控直显：渲染 HH:mm:ss 各段（__value / __sep）', () => {
    // 1 小时 1 分 5 秒
    const wrapper = mount(LhCountdown, { props: { modelValue: 3_665_000 } })
    const values = wrapper.findAll('.lh-countdown__value')
    expect(values.map((v) => v.text())).toEqual(['01', '01', '05'])
    expect(wrapper.findAll('.lh-countdown__sep').map((v) => v.text())).toEqual([':', ':'])
  })

  it('受控模式不自驱动（时间推进不产生 change）', async () => {
    const wrapper = mount(LhCountdown, { props: { modelValue: 10_000 } })
    vi.advanceTimersByTime(2_000)
    expect(wrapper.emitted('change')).toBeUndefined()
    // 外部推进 modelValue 后显示同步
    await wrapper.setProps({ modelValue: 8_000 })
    expect(wrapper.findAll('.lh-countdown__value').map((v) => v.text())).toEqual(['00', '00', '08'])
  })

  it('非受控自走：time 起步逐秒递减，归零触发 finish', async () => {
    const onChange = vi.fn()
    const onFinish = vi.fn()
    mount(LhCountdown, {
      props: { time: 2_000, onChange, onFinish, millisecond: false },
    })
    vi.advanceTimersByTime(1_000)
    expect(onChange).toHaveBeenCalled()
    vi.advanceTimersByTime(1_500)
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it('autoStart=false 不自走，start() 后起算', () => {
    const wrapper = mount(LhCountdown, {
      props: { time: 60_000, autoStart: false },
    })
    vi.advanceTimersByTime(2_000)
    expect(wrapper.emitted('change')).toBeUndefined()
    ;(wrapper.vm as unknown as { start(): void }).start()
    vi.advanceTimersByTime(1_000)
    expect(wrapper.emitted('change')).toBeTruthy()
  })

  it('pause / reset 句柄（暂停不递减，重置回总时长）', async () => {
    const wrapper = mount(LhCountdown, { props: { time: 60_000, autoStart: false } })
    const vm = wrapper.vm as unknown as { start(): void; pause(): void; reset(): void }
    vm.start()
    vi.advanceTimersByTime(5_000)
    vm.pause()
    const afterPause = wrapper.emitted('change')!.at(-1)![0] as number
    vi.advanceTimersByTime(10_000)
    expect(wrapper.emitted('change')!.at(-1)![0] as number).toBe(afterPause)
    vm.reset()
    expect(wrapper.emitted('change')!.at(-1)![0] as number).toBe(60_000)
  })

  it('自定义格式：DD 天 + 毫秒段', () => {
    // 1 天 0 小时 0 分 1 秒 500 毫秒
    const wrapper = mount(LhCountdown, {
      props: { modelValue: 86_401_500, format: 'DD天HH:mm:ss.S' },
    })
    const values = wrapper.findAll('.lh-countdown__value').map((v) => v.text())
    expect(values).toEqual(['01', '00', '00', '01', '500'])
    expect(wrapper.find('.lh-countdown__sep').text()).toBe('天')
  })

  it('disabled 灰化类', () => {
    expect(
      mount(LhCountdown, { props: { modelValue: 1_000, disabled: true } }).classes(),
    ).toContain('lh-countdown--disabled')
  })
})
