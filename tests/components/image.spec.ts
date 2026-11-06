import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LhImage from '~/components/image'

const src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='

describe('LhImage Component', () => {
  it('renders an img with alt and lazy loading', () => {
    const wrapper = mount(LhImage, { props: { src, alt: '水墨山水', lazy: true } })
    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('alt')).toBe('水墨山水')
    expect(img.attributes('loading')).toBe('lazy')
    expect(img.attributes('decoding')).toBe('async')
  })

  it('applies the fit class', () => {
    const wrapper = mount(LhImage, { props: { src, alt: 'x', fit: 'contain' } })
    expect(wrapper.find('.lh-image__inner--contain').exists()).toBe(true)
  })

  it('switches to the error slot on load failure', async () => {
    const wrapper = mount(LhImage, { props: { src: 'http://localhost/broken.png', alt: 'x' } })
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('.lh-image__error').exists()).toBe(true)
    expect(wrapper.emitted('error')).toBeTruthy()
  })

  it('opens the viewer on click when preview is enabled', async () => {
    const wrapper = mount(LhImage, { props: { src, alt: 'x', preview: true } })
    await wrapper.find('img').trigger('click')
    // 预览器 Teleport 到 body，要从 document 查
    expect(document.querySelector('.lh-image-viewer')).toBeTruthy()
    expect(document.querySelector('[role="dialog"]')?.getAttribute('aria-modal')).toBe('true')
    // Esc 关闭
    document.querySelector('.lh-image-viewer')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    )
    await wrapper.vm.$nextTick()
    expect(document.querySelector('.lh-image-viewer')).toBeNull()
    wrapper.unmount()
  })

  it('does not open a viewer without preview', async () => {
    const wrapper = mount(LhImage, { props: { src, alt: 'x' } })
    await wrapper.find('img').trigger('click')
    expect(wrapper.find('.lh-image-viewer').exists()).toBe(false)
  })

  it('error 态点击不再开预览（即使 preview 开着）', async () => {
    const wrapper = mount(LhImage, { props: { src: 'bad.png', alt: 'x', preview: true } })
    await wrapper.find('img').trigger('error')
    await wrapper.find('.lh-image__error').trigger('click')
    expect(document.querySelector('.lh-image-viewer')).toBeNull()
    wrapper.unmount()
  })

  it('previewSrcList 归一化：未提供时回退单图', async () => {
    const wrapper = mount(LhImage, { props: { src, alt: 'x', preview: true } })
    await wrapper.find('img').trigger('click')
    const viewer = document.querySelector('.lh-image-viewer') as HTMLElement
    // 单图时无前后导航
    expect(viewer.querySelector('.lh-image-viewer__nav')).toBeNull()
    expect(viewer.querySelector('img')?.getAttribute('src')).toBe(src)
    wrapper.unmount()
  })

  it('多图预览：上一张/下一张循环并抛 switch', async () => {
    const wrapper = mount(LhImage, {
      props: { src, alt: 'x', preview: true, previewSrcList: ['a.png', 'b.png', 'c.png'] },
    })
    await wrapper.find('img').trigger('click')
    const viewer = document.querySelector('.lh-image-viewer') as HTMLElement
    const next = viewer.querySelector('.lh-image-viewer__nav--next') as HTMLButtonElement
    next.click()
    await wrapper.vm.$nextTick()
    expect(viewer.querySelector('img')?.getAttribute('src')).toBe('b.png')
    // 连点到末尾后循环回首张
    next.click()
    await wrapper.vm.$nextTick()
    next.click()
    await wrapper.vm.$nextTick()
    expect(viewer.querySelector('img')?.getAttribute('src')).toBe('a.png')
    const prev = viewer.querySelector('.lh-image-viewer__nav--prev') as HTMLButtonElement
    prev.click()
    await wrapper.vm.$nextTick()
    expect(viewer.querySelector('img')?.getAttribute('src')).toBe('c.png')
    wrapper.unmount()
  })

  it('键盘左右键切换、Esc 关闭', async () => {
    const wrapper = mount(LhImage, {
      props: { src, alt: 'x', preview: true, previewSrcList: ['a.png', 'b.png'] },
    })
    await wrapper.find('img').trigger('click')
    const viewer = document.querySelector('.lh-image-viewer') as HTMLElement
    viewer.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(viewer.querySelector('img')?.getAttribute('src')).toBe('b.png')
    viewer.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(viewer.querySelector('img')?.getAttribute('src')).toBe('a.png')
    viewer.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(document.querySelector('.lh-image-viewer')).toBeNull()
    wrapper.unmount()
  })

  it('工具栏缩放与旋转写入图片样式', async () => {
    const wrapper = mount(LhImage, { props: { src, alt: 'x', preview: true } })
    await wrapper.find('img').trigger('click')
    const viewer = document.querySelector('.lh-image-viewer') as HTMLElement
    const [zoomOut, zoomIn, rotate] = Array.from(
      viewer.querySelectorAll('.lh-image-viewer__tool'),
    ) as HTMLButtonElement[]
    zoomIn.click()
    await wrapper.vm.$nextTick()
    expect(viewer.querySelector('img')?.getAttribute('style') ?? '').toContain('scale(')
    rotate.click()
    await wrapper.vm.$nextTick()
    expect(viewer.querySelector('img')?.getAttribute('style') ?? '').toContain('rotate(')
    zoomOut.click()
    zoomOut.click()
    await wrapper.vm.$nextTick()
    // stepZoom 有下限（不出现负缩放）
    const style = viewer.querySelector('img')?.getAttribute('style') ?? ''
    expect(style).not.toContain('scale(0)')
    expect(style).not.toContain('scale(-')
    wrapper.unmount()
  })
})
