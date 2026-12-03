import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import LhImagePreview from '../../packages/components/image-preview'

const IMAGES = [
  'https://picsum.photos/600/400?random=1',
  'https://picsum.photos/600/400?random=2',
  'https://picsum.photos/600/400?random=3',
]

/** 设桩 getBoundingClientRect：jsdom 无真实布局，手势边界的换算需要在用例里喂尺寸 */
function stubRect(
  el: Element | null | undefined,
  rect: { width: number; height: number },
): void {
  if (!el) throw new Error('挂桩失败：目标元素不存在')
  el.getBoundingClientRect = () =>
    ({
      width: rect.width,
      height: rect.height,
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: rect.width,
      bottom: rect.height,
      toJSON: () => ({}),
    }) as DOMRect
}

function dispatchPointer(
  el: Element,
  type: 'pointerdown' | 'pointermove' | 'pointerup',
  x: number,
  y: number,
): void {
  el.dispatchEvent(
    new PointerEvent(type, { bubbles: true, clientX: x, clientY: y, button: 0 }),
  )
}

function dispatchKey(key: string): void {
  window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }))
}

describe('LhImagePreview', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('默认关闭态：根节点在 DOM 但不加 --visible，不渲染图片与指示', () => {
    mount(LhImagePreview, { props: { images: IMAGES } })
    const root = document.querySelector('.lh-image-preview')
    expect(root).toBeTruthy()
    expect(root?.classList.contains('lh-image-preview--visible')).toBe(false)
    expect(document.querySelector('.lh-image-preview__image')).toBeNull()
    expect(document.querySelector('.lh-image-preview__index')).toBeNull()
    expect(document.querySelector('.lh-image-preview__close')).toBeNull()
  })

  it('受控打开：modelValue=0 渲染第一张图、--visible 与「1 / 3」指示', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0 },
    })
    await nextTick()
    const root = document.querySelector('.lh-image-preview')
    expect(root?.classList.contains('lh-image-preview--visible')).toBe(true)
    const img = document.querySelector('.lh-image-preview__image') as HTMLImageElement
    expect(img).toBeTruthy()
    expect(img.getAttribute('src')).toBe(IMAGES[0])
    expect(document.querySelector('.lh-image-preview__index')?.textContent).toBe('1 / 3')
    // 关闭按钮与两侧翻页按钮默认展示
    expect(document.querySelector('.lh-image-preview__close')).toBeTruthy()
    expect(document.querySelector('.lh-image-preview__nav--prev')).toBeTruthy()
    expect(document.querySelector('.lh-image-preview__nav--next')).toBeTruthy()
    // 受控外部驱动不抛 change（change 仅用户交互触发）
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('受控切换：modelValue 1 → 渲染第二张图并更新指示', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0 },
    })
    await wrapper.setProps({ modelValue: 1 })
    const img = document.querySelector('.lh-image-preview__image') as HTMLImageElement
    expect(img.getAttribute('src')).toBe(IMAGES[1])
    expect(document.querySelector('.lh-image-preview__index')?.textContent).toBe('2 / 3')
  })

  it('open 方法：默认下标 0，回写 modelValue 并抛 change', async () => {
    const wrapper = mount(LhImagePreview, { props: { images: IMAGES } })
    ;(wrapper.vm as unknown as { open: (index?: number) => void }).open()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[0]])
    expect(wrapper.emitted('change')).toEqual([[0]])
    const img = document.querySelector('.lh-image-preview__image') as HTMLImageElement
    expect(img.getAttribute('src')).toBe(IMAGES[0])
  })

  it('open 越界下标经 core 归一（非 loop 钳到末位）', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, loop: false },
    })
    ;(wrapper.vm as unknown as { open: (index?: number) => void }).open(5)
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[2]])
    expect(wrapper.emitted('change')).toEqual([[2]])
  })

  it('close 方法：回写 -1 并抛 close，图片不再渲染', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 1 },
    })
    await nextTick()
    ;(wrapper.vm as unknown as { close: () => void }).close()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[-1]])
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(document.querySelector('.lh-image-preview__image')).toBeNull()
    expect(
      document.querySelector('.lh-image-preview')?.classList.contains('lh-image-preview--visible'),
    ).toBe(false)
  })

  it('loop（默认）：末尾 next 回到 0、开头 prev 回到 2', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 2 },
    })
    await nextTick()
    const next = document.querySelector('.lh-image-preview__nav--next') as HTMLElement
    next.click()
    await nextTick()
    const img = document.querySelector('.lh-image-preview__image') as HTMLImageElement
    expect(img.getAttribute('src')).toBe(IMAGES[0])
    expect(wrapper.emitted('update:modelValue')).toEqual([[0]])
    expect(wrapper.emitted('change')).toEqual([[0]])

    const prev = document.querySelector('.lh-image-preview__nav--prev') as HTMLElement
    prev.click()
    await nextTick()
    const img2 = document.querySelector('.lh-image-preview__image') as HTMLImageElement
    expect(img2.getAttribute('src')).toBe(IMAGES[2])
  })

  it('非 loop：末尾隐藏 next、开头隐藏 prev，中间双向可见', async () => {
    mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 2, loop: false },
    })
    await nextTick()
    expect(document.querySelector('.lh-image-preview__nav--next')).toBeNull()
    expect(document.querySelector('.lh-image-preview__nav--prev')).toBeTruthy()

    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0, loop: false },
    })
    await nextTick()
    // Teleport 到 body：断言按预览根节点分别查询（document 里两实例并列）
    const roots = document.querySelectorAll('.lh-image-preview')
    expect(roots).toHaveLength(2)
    expect(roots[0].querySelector('.lh-image-preview__nav--prev')).toBeTruthy()
    expect(roots[0].querySelector('.lh-image-preview__nav--next')).toBeNull()
    expect(roots[1].querySelector('.lh-image-preview__nav--prev')).toBeNull()
    expect(roots[1].querySelector('.lh-image-preview__nav--next')).toBeTruthy()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('showIndex=false 隐藏下标指示', async () => {
    mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0, showIndex: false },
    })
    await nextTick()
    expect(document.querySelector('.lh-image-preview__index')).toBeNull()
  })

  it('showClose=false 隐藏关闭按钮', async () => {
    mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0, showClose: false },
    })
    await nextTick()
    expect(document.querySelector('.lh-image-preview__close')).toBeNull()
  })

  it('closeOnPressOverlay=true（默认）点击遮罩关闭；false 时不关闭', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0 },
    })
    await nextTick()
    document.querySelector('.lh-image-preview__overlay')!.dispatchEvent(
      new MouseEvent('click', { bubbles: true }),
    )
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[-1]])
    expect(wrapper.emitted('close')).toHaveLength(1)

    const sticky = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0, closeOnPressOverlay: false },
    })
    await nextTick()
    document.querySelector('.lh-image-preview__overlay')!.dispatchEvent(
      new MouseEvent('click', { bubbles: true }),
    )
    await nextTick()
    expect(sticky.emitted('update:modelValue')).toBeUndefined()
    expect(sticky.emitted('close')).toBeUndefined()
  })

  it('键盘 ←/→ 翻页、Escape 关闭；关闭后键盘无效', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0, loop: false },
    })
    await nextTick()
    dispatchKey('ArrowRight')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
    dispatchKey('ArrowLeft')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[1], [0]])

    dispatchKey('Escape')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[1], [0], [-1]])
    expect(wrapper.emitted('close')).toHaveLength(1)

    // 关闭态按键不再触发任何事件
    dispatchKey('ArrowRight')
    dispatchKey('Escape')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toHaveLength(3)
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('滚轮缩放：上滚放大、下滚缩小，经 clampScale 钳制到 [minZoom, maxZoom]', async () => {
    mount(LhImagePreview, { props: { images: IMAGES, modelValue: 0 } })
    await nextTick()
    const wrapperEl = document.querySelector('.lh-image-preview__wrapper') as HTMLElement
    const img = document.querySelector('.lh-image-preview__image') as HTMLImageElement

    const up = new WheelEvent('wheel', { deltaY: -100, bubbles: true, cancelable: true })
    wrapperEl.dispatchEvent(up)
    await nextTick()
    expect(img.getAttribute('style')).toContain('scale(1.15)')

    // 连续上滚直到上限（1.15^12 ≈ 4.8 → 钳制 3）
    for (let i = 0; i < 12; i++) {
      wrapperEl.dispatchEvent(
        new WheelEvent('wheel', { deltaY: -100, bubbles: true, cancelable: true }),
      )
    }
    await nextTick()
    expect(img.getAttribute('style')).toContain('scale(3)')

    // 下滚缩小回 1（ clampScale 下限）
    wrapperEl.dispatchEvent(
      new WheelEvent('wheel', { deltaY: 100, bubbles: true, cancelable: true }),
    )
    await nextTick()
    expect(img.getAttribute('style')).toContain('scale(2.608695652173913)')
  })

  it('拖拽平移：scale>1 时按 clampPan 钳制边界', async () => {
    mount(LhImagePreview, { props: { images: IMAGES, modelValue: 0 } })
    await nextTick()
    const wrapperEl = document.querySelector('.lh-image-preview__wrapper') as HTMLElement
    const img = document.querySelector('.lh-image-preview__image') as HTMLImageElement
    // 图片展示 500×400、视口 300×300：scale 1.15 时 maxX=137.5 / maxY=80
    stubRect(img, { width: 500, height: 400 })
    stubRect(wrapperEl, { width: 300, height: 300 })

    wrapperEl.dispatchEvent(
      new WheelEvent('wheel', { deltaY: -100, bubbles: true, cancelable: true }),
    )
    await nextTick()
    expect(img.getAttribute('style')).toContain('scale(1.15)')

    dispatchPointer(wrapperEl, 'pointerdown', 100, 100)
    dispatchPointer(wrapperEl, 'pointermove', 300, 150) // dx=200 dy=50
    await nextTick()
    // 200 > maxX(137.5) → 钳到 137.5；50 < maxY(80) → 原样
    expect(img.getAttribute('style')).toContain('translate(137.5px, 50px) scale(1.15)')

    dispatchPointer(wrapperEl, 'pointerup', 300, 150)
    await nextTick()
  })

  it('水平滑动翻页：超过 50px 阈值翻页，不足则回弹不翻页', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 0, loop: false },
    })
    await nextTick()
    const wrapperEl = document.querySelector('.lh-image-preview__wrapper') as HTMLElement

    // 左滑 80px → 下一张
    dispatchPointer(wrapperEl, 'pointerdown', 200, 100)
    dispatchPointer(wrapperEl, 'pointermove', 120, 100)
    dispatchPointer(wrapperEl, 'pointerup', 120, 100)
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])

    // 右滑 30px（不足阈值）→ 不翻页
    dispatchPointer(wrapperEl, 'pointerdown', 200, 100)
    dispatchPointer(wrapperEl, 'pointermove', 230, 100)
    dispatchPointer(wrapperEl, 'pointerup', 230, 100)
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)

    // 右滑 80px → 上一张（回到 0）
    dispatchPointer(wrapperEl, 'pointerdown', 200, 100)
    dispatchPointer(wrapperEl, 'pointermove', 280, 100)
    dispatchPointer(wrapperEl, 'pointerup', 280, 100)
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toEqual([[1], [0]])
  })

  it('空图片列表：不打开；open 无副作用', async () => {
    const wrapper = mount(LhImagePreview, { props: { images: [] } })
    await nextTick()
    expect(document.querySelector('.lh-image-preview__image')).toBeNull()
    ;(wrapper.vm as unknown as { open: (index?: number) => void }).open(0)
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('图片列表收缩：越界下标自动回退到末位', async () => {
    const wrapper = mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 1 },
    })
    await nextTick()
    expect(document.querySelector('.lh-image-preview__index')?.textContent).toBe('2 / 3')

    await wrapper.setProps({ images: IMAGES.slice(0, 1) })
    expect(document.querySelector('.lh-image-preview__index')?.textContent).toBe('1 / 1')

    await wrapper.setProps({ images: [] })
    expect(
      document.querySelector('.lh-image-preview')?.classList.contains('lh-image-preview--visible'),
    ).toBe(false)
  })

  it('无障碍：role=dialog + aria-modal，默认与自定义 aria-label', async () => {
    mount(LhImagePreview, { props: { images: IMAGES, modelValue: 1 } })
    await nextTick()
    const root = document.querySelector('.lh-image-preview')
    expect(root?.getAttribute('role')).toBe('dialog')
    expect(root?.getAttribute('aria-modal')).toBe('true')
    expect(root?.getAttribute('aria-label')).toBe('图片预览 第 2 / 3 张')

    mount(LhImagePreview, {
      props: { images: IMAGES, modelValue: 1, label: '商品大图' },
    })
    await nextTick()
    expect(
      document.querySelectorAll('.lh-image-preview')[1]?.getAttribute('aria-label'),
    ).toBe('商品大图')
    // 翻页与关闭按钮带 aria-label
    expect(
      document.querySelectorAll('.lh-image-preview__nav--prev')[1]?.getAttribute('aria-label'),
    ).toBe('上一张')
    expect(
      document.querySelectorAll('.lh-image-preview__nav--next')[1]?.getAttribute('aria-label'),
    ).toBe('下一张')
    expect(
      document.querySelectorAll('.lh-image-preview__close')[1]?.getAttribute('aria-label'),
    ).toBe('关闭')
  })

  it('切图时复位缩放与平移', async () => {
    mount(LhImagePreview, { props: { images: IMAGES, modelValue: 0 } })
    await nextTick()
    const wrapperEl = document.querySelector('.lh-image-preview__wrapper') as HTMLElement
    const img = document.querySelector('.lh-image-preview__image') as HTMLImageElement

    wrapperEl.dispatchEvent(
      new WheelEvent('wheel', { deltaY: -100, bubbles: true, cancelable: true }),
    )
    await nextTick()
    expect(img.getAttribute('style')).toContain('scale(1.15)')

    // 点击下一张 → 缩放复位为 1
    document.querySelector('.lh-image-preview__nav--next')!.dispatchEvent(
      new MouseEvent('click', { bubbles: true }),
    )
    await nextTick()
    expect(img.getAttribute('style')).toContain('scale(1)')
    expect(img.getAttribute('style')).toContain('translate(0px, 0px)')
  })
})
