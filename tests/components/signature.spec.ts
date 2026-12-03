import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhSignature from '../../packages/components/signature'
import type { LhSignaturePoint } from '@lh-ui/share/core/signature'

/** 假 ctx：jsdom 无 canvas 实现，记录绘制调用与合成态写入轨迹 */
interface SignatureMockCtx {
  lineWidth: number
  strokeStyle: string
  fillStyle: string
  lineCap: string
  lineJoin: string
  save: ReturnType<typeof vi.fn>
  restore: ReturnType<typeof vi.fn>
  beginPath: ReturnType<typeof vi.fn>
  moveTo: ReturnType<typeof vi.fn>
  quadraticCurveTo: ReturnType<typeof vi.fn>
  lineTo: ReturnType<typeof vi.fn>
  stroke: ReturnType<typeof vi.fn>
  clearRect: ReturnType<typeof vi.fn>
  fillRect: ReturnType<typeof vi.fn>
  setLineDash: ReturnType<typeof vi.fn>
  getImageData: ReturnType<typeof vi.fn>
  /** globalCompositeOperation 写入轨迹（橡皮擦合成态断言用） */
  __compositeOps: string[]
  /** toDataURL 桩（断言入参用） */
  __toDataURL: ReturnType<typeof vi.fn>
}

let ctx: SignatureMockCtx

/**
 * 桩 getContext 返回带所用方法的假 ctx，getImageData 按用例喂像素数据
 * （默认全透明 = 空白），toDataURL 按入参回 dataURL
 */
function mockCanvas(imageData?: Uint8ClampedArray): void {
  const compositeOps: string[] = []
  const toDataURL = vi.fn(
    (type?: string, _quality?: number) => `data:${type ?? 'image/png'};base64,MOCK`,
  )
  const mock: Record<string, unknown> = {
    lineWidth: 0,
    strokeStyle: '',
    fillStyle: '',
    lineCap: '',
    lineJoin: '',
    save: vi.fn(),
    restore: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    quadraticCurveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    setLineDash: vi.fn(),
    getImageData: vi.fn(() => ({ data: imageData ?? new Uint8ClampedArray(4) })),
    __compositeOps: compositeOps,
    __toDataURL: toDataURL,
  }
  Object.defineProperty(mock, 'globalCompositeOperation', {
    get: () => 'source-over',
    set: (value: string) => {
      compositeOps.push(value)
    },
    configurable: true,
  })
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    mock as unknown as CanvasRenderingContext2D,
  )
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockImplementation(toDataURL)
  ctx = mock as unknown as SignatureMockCtx
}

/** 与 image-preview spec 同口径：直接 dispatchEvent 喂坐标
 * （VTU trigger 无法改写 MouseEvent 只读属性） */
function dispatchPointer(el: Element, type: string, x = 0, y = 0): void {
  el.dispatchEvent(
    new PointerEvent(type, { bubbles: true, clientX: x, clientY: y, button: 0 }),
  )
}

/** 画一笔（down → move → up） */
async function drawStroke(
  wrapper: ReturnType<typeof mount>,
  from: { x: number; y: number },
  to: { x: number; y: number },
): Promise<void> {
  const canvas = wrapper.find('.lh-signature__canvas')
  dispatchPointer(canvas.element, 'pointerdown', from.x, from.y)
  dispatchPointer(canvas.element, 'pointermove', to.x, to.y)
  dispatchPointer(canvas.element, 'pointerup')
  await nextTick()
}

/** defineExpose 方法在 vm 代理上无类型，统一转壳调用（对齐 image-preview spec 口径） */
function api(
  wrapper: ReturnType<typeof mount>,
): {
  toDataURL: (type?: string, quality?: number) => string
  clear: () => void
  undo: () => void
  isEmpty: () => boolean
} {
  return wrapper.vm as unknown as {
    toDataURL: (type?: string, quality?: number) => string
    clear: () => void
    undo: () => void
    isEmpty: () => boolean
  }
}

describe('LhSignature', () => {
  beforeEach(() => {
    mockCanvas()
  })
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('默认渲染：根类 + canvas + 空态提示 + 默认高度 200 + aria', () => {
    const wrapper = mount(LhSignature)
    const root = wrapper.find('.lh-signature')
    expect(root.exists()).toBe(true)
    expect(root.find('.lh-signature__canvas').exists()).toBe(true)
    expect(root.attributes('style')).toContain('height: 200px')
    expect(root.find('.lh-signature__placeholder').text()).toBe('请在此签名')
    expect(root.attributes('role')).toBe('img')
    expect(root.attributes('aria-label')).toBe('签名画布')
  })

  it('绘制流程：start → signing（归一坐标与时间戳）→ end，笔迹入快照', async () => {
    const wrapper = mount(LhSignature)
    const canvas = wrapper.find('.lh-signature__canvas')
    dispatchPointer(canvas.element, 'pointerdown', 10, 20)
    expect(wrapper.emitted('start')).toHaveLength(1)
    dispatchPointer(canvas.element, 'pointermove', 40, 60)
    const signing = wrapper.emitted('signing')
    expect(signing).toHaveLength(1)
    const point = signing![0][0] as LhSignaturePoint
    expect(point.x).toBe(40)
    expect(point.y).toBe(60)
    expect(point.t).toBeGreaterThanOrEqual(0)
    // 增量平滑：二次贝塞尔中点段已提交给 ctx
    expect(ctx.beginPath).toHaveBeenCalled()
    expect(ctx.moveTo).toHaveBeenCalledWith(10, 20)
    expect(ctx.quadraticCurveTo).toHaveBeenCalled()
    expect(ctx.stroke).toHaveBeenCalled()
    dispatchPointer(canvas.element, 'pointerup')
    expect(wrapper.emitted('end')).toHaveLength(1)
    expect(api(wrapper).isEmpty()).toBe(false)
    // 有笔迹后空态提示隐去
    await nextTick()
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(false)
  })

  it('笔色与线宽：默认深色 #1D2129 / lineWidth 3，props 可覆盖', async () => {
    const wrapper = mount(LhSignature, { props: { penColor: '#D9393B', lineWidth: 5 } })
    await drawStroke(wrapper, { x: 0, y: 0 }, { x: 30, y: 30 })
    expect(ctx.strokeStyle).toBe('#D9393B')
    expect(ctx.lineWidth).toBe(5)

    const plain = mount(LhSignature)
    await drawStroke(plain, { x: 0, y: 0 }, { x: 30, y: 30 })
    // 同一用例内两个桩共享 ctx（第二个 mount 的绘制覆盖第一个的取值）
    expect(ctx.strokeStyle).toBe('#1D2129')
    expect(ctx.lineWidth).toBe(3)
  })

  it('toDataURL：包装 canvas.toDataURL，透传 type / quality', () => {
    const wrapper = mount(LhSignature)
    expect(api(wrapper).toDataURL()).toBe('data:image/png;base64,MOCK')
    expect(api(wrapper).toDataURL('image/jpeg', 0.8)).toBe('data:image/jpeg;base64,MOCK')
    expect(ctx.__toDataURL).toHaveBeenCalledWith('image/jpeg', 0.8)
  })

  it('clear：清空快照与画布，回到空态并重绘背景 / 辅助线', async () => {
    // 背景色口径下，空白像素 = 全为背景色（喂白色像素数据）
    mockCanvas(new Uint8ClampedArray([255, 255, 255, 255]))
    const wrapper = mount(LhSignature, {
      props: { backgroundColor: '#FFFFFF', guideline: true },
    })
    await drawStroke(wrapper, { x: 5, y: 5 }, { x: 50, y: 50 })
    expect(api(wrapper).isEmpty()).toBe(false)
    ctx.clearRect.mockClear()
    api(wrapper).clear()
    expect(api(wrapper).isEmpty()).toBe(true)
    expect(ctx.clearRect).toHaveBeenCalled()
    // 重绘时背景与辅助线一并画回
    expect(ctx.fillRect).toHaveBeenCalled()
    expect(ctx.setLineDash).toHaveBeenCalledWith([6, 6])
    await nextTick()
    expect(wrapper.find('.lh-signature__placeholder').exists()).toBe(true)
  })

  it('undo：逐笔撤销，空快照时 no-op', async () => {
    const wrapper = mount(LhSignature)
    await drawStroke(wrapper, { x: 0, y: 0 }, { x: 40, y: 40 })
    await drawStroke(wrapper, { x: 10, y: 10 }, { x: 60, y: 60 })
    expect(api(wrapper).isEmpty()).toBe(false)
    api(wrapper).undo()
    expect(api(wrapper).isEmpty()).toBe(false)
    api(wrapper).undo()
    expect(api(wrapper).isEmpty()).toBe(true)
    // 空快照再撤销不抛错
    expect(() => api(wrapper).undo()).not.toThrow()
    // 撤销重绘走快照：先清空再按剩余笔迹重绘
    expect(ctx.clearRect).toHaveBeenCalled()
  })

  it('isEmpty：初始空白 true；绘制后 false', async () => {
    const wrapper = mount(LhSignature)
    expect(api(wrapper).isEmpty()).toBe(true)
    await drawStroke(wrapper, { x: 0, y: 0 }, { x: 20, y: 20 })
    expect(api(wrapper).isEmpty()).toBe(false)
  })

  it('isEmpty（背景色口径）：像素全为背景色视为空白', () => {
    mockCanvas(new Uint8ClampedArray([255, 255, 255, 255]))
    const wrapper = mount(LhSignature, { props: { backgroundColor: '#FFFFFF' } })
    expect(api(wrapper).isEmpty()).toBe(true)
  })

  it('disabled：--disabled 修饰 + 不响应绘制', async () => {
    const wrapper = mount(LhSignature, { props: { disabled: true } })
    expect(wrapper.find('.lh-signature').classes()).toContain('lh-signature--disabled')
    dispatchPointer(wrapper.find('.lh-signature__canvas').element, 'pointerdown', 5, 5)
    expect(wrapper.emitted('start')).toBeUndefined()
    expect(api(wrapper).isEmpty()).toBe(true)
  })

  it('guideline：挂载即绘制基准虚线', () => {
    mount(LhSignature, { props: { guideline: true } })
    expect(ctx.setLineDash).toHaveBeenCalledWith([6, 6])
  })

  it('默认不绘制辅助线', () => {
    mount(LhSignature)
    expect(ctx.setLineDash).not.toHaveBeenCalled()
  })

  it('backgroundColor：重绘填充背景矩形', () => {
    mount(LhSignature, { props: { backgroundColor: '#F5F5F5' } })
    expect(ctx.fillStyle).toBe('#F5F5F5')
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, expect.any(Number), expect.any(Number))
  })

  it('eraser：--eraser 修饰，无背景色时以 destination-out 即时擦除', async () => {
    const wrapper = mount(LhSignature, { props: { eraser: true } })
    expect(wrapper.find('.lh-signature').classes()).toContain('lh-signature--eraser')
    const canvas = wrapper.find('.lh-signature__canvas')
    dispatchPointer(canvas.element, 'pointerdown', 10, 10)
    dispatchPointer(canvas.element, 'pointermove', 40, 40)
    // 绘制期间合成态曾切换到 destination-out（绘制后还原）
    expect(ctx.__compositeOps).toContain('destination-out')
    dispatchPointer(canvas.element, 'pointerup')
    // 橡皮笔迹同样入快照（isEmpty 口径与普通笔迹一致）
    expect(api(wrapper).isEmpty()).toBe(false)
  })

  it('eraser + backgroundColor：按背景色覆盖重绘，不切合成态', async () => {
    mockCanvas(new Uint8ClampedArray([255, 255, 255, 255]))
    const wrapper = mount(LhSignature, {
      props: { eraser: true, backgroundColor: '#FFFFFF' },
    })
    await drawStroke(wrapper, { x: 10, y: 10 }, { x: 40, y: 40 })
    expect(ctx.__compositeOps).not.toContain('destination-out')
    expect(ctx.strokeStyle).toBe('#FFFFFF')
    expect(api(wrapper).isEmpty()).toBe(false)
    // undo 出栈后快照为空，橡皮笔迹一并撤销
    api(wrapper).undo()
    expect(api(wrapper).isEmpty()).toBe(true)
  })

  it('height 透传：根节点高度与画布物理高度同步', () => {
    const wrapper = mount(LhSignature, { props: { height: 120 } })
    expect(wrapper.find('.lh-signature').attributes('style')).toContain('height: 120px')
    const canvas = wrapper.find('.lh-signature__canvas').element as HTMLCanvasElement
    expect(canvas.height).toBe(120)
  })

  it('pointercancel 与 pointerup 同口径收笔', async () => {
    const wrapper = mount(LhSignature)
    const canvas = wrapper.find('.lh-signature__canvas')
    dispatchPointer(canvas.element, 'pointerdown', 0, 0)
    dispatchPointer(canvas.element, 'pointercancel')
    expect(wrapper.emitted('end')).toHaveLength(1)
    expect(api(wrapper).isEmpty()).toBe(false)
  })

  it('sx 透传为根节点样式', () => {
    const wrapper = mount(LhSignature, { props: { sx: { mt: 1 } } })
    expect((wrapper.find('.lh-signature').element as HTMLElement).style.marginTop).toBe('8px')
  })
})
