import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, ref } from 'vue'
import LhMenu, { LhMenuItem, LhSubMenu, LhMenuItemGroup } from '~/components/menu'

const mountVertical = (props = {}) =>
  mount(LhMenu, {
    props: { ...props },
    slots: {
      default: () => [
        h(LhMenuItem, { index: 'a' }, () => '首页'),
        h(
          LhSubMenu,
          { index: 'b', title: '设置' },
          () => [h(LhMenuItem, { index: 'b-1' }, () => '基本'), h(LhMenuItem, { index: 'b-2' }, () => '安全')],
        ),
        h(LhMenuItem, { index: 'c', disabled: true }, () => '禁用'),
      ],
    },
  })

describe('LhMenu Component', () => {
  it('renders a vertical menu with menu role', () => {
    const wrapper = mountVertical()
    expect(wrapper.find('ul.lh-menu').exists()).toBe(true)
    expect(wrapper.attributes('role')).toBe('menu')
    // 叶子项：a、b-1、b-2（内联子菜单内）、c
    expect(wrapper.findAll('.lh-menu-item').length).toBe(4)
    expect(wrapper.text()).toContain('首页')
  })

  it('activates an item and emits update:modelValue / select', async () => {
    const wrapper = mountVertical()
    await wrapper.find('.lh-menu-item').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a'])
    expect(wrapper.emitted('select')?.[0]).toEqual(['a', ['a']])
    expect(wrapper.find('.lh-menu-item--active').exists()).toBe(true)
  })

  it('blocks disabled items', async () => {
    const wrapper = mountVertical()
    const disabled = wrapper.findAll('.lh-menu-item')[3]
    await disabled.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(disabled.classes()).toContain('lh-menu-item--disabled')
  })

  it('expands a sub-menu inline in vertical mode', async () => {
    const wrapper = mountVertical()
    await wrapper.find('.lh-sub-menu__title').trigger('click')
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(true)
    expect(wrapper.find('.lh-sub-menu__title').attributes('aria-expanded')).toBe('true')
    const inline = wrapper.find('.lh-sub-menu__inline')
    expect(inline.exists()).toBe(true)
  })

  it('enforces uniqueOpened accordion constraint', async () => {
    const wrapper = mount(LhMenu, {
      props: { uniqueOpened: true },
      slots: {
        default: () => [
          h(LhSubMenu, { index: 'a', title: '甲' }, () => h(LhMenuItem, { index: 'a-1' }, () => 'A1')),
          h(LhSubMenu, { index: 'b', title: '乙' }, () => h(LhMenuItem, { index: 'b-1' }, () => 'B1')),
        ],
      },
    })
    const titles = wrapper.findAll('.lh-sub-menu__title')
    await titles[0].trigger('click')
    await titles[1].trigger('click')
    expect(wrapper.findAll('.lh-sub-menu--opened').length).toBe(1)
    expect(wrapper.findAll('.lh-sub-menu--opened')[0].text()).toContain('乙')
  })

  it('renders a horizontal menu as menubar with popper sub-menu', async () => {
    const wrapper = mount(LhMenu, {
      props: { mode: 'horizontal' },
      slots: {
        default: () => [
          h(LhMenuItem, { index: 'a' }, () => '首页'),
          h(LhSubMenu, { index: 'b', title: '设置' }, () => h(LhMenuItem, { index: 'b-1' }, () => '基本')),
        ],
      },
    })
    expect(wrapper.attributes('role')).toBe('menubar')
    await wrapper.find('.lh-sub-menu__title').trigger('mouseenter')
    // 飞出面板 teleport 到 body
    expect(document.querySelector('.lh-sub-menu__popper')).toBeTruthy()
    wrapper.unmount()
  })

  it('renders item groups with presentation role', () => {
    const wrapper = mount(LhMenu, {
      slots: {
        default: () =>
          h(LhMenuItemGroup, { title: '分组一' }, () => h(LhMenuItem, { index: 'a' }, () => '项')),
      },
    })
    const group = wrapper.find('.lh-menu-item-group')
    expect(group.attributes('role')).toBe('presentation')
    expect(group.text()).toContain('分组一')
    expect(wrapper.findAll('.lh-menu-item').length).toBe(1)
  })

  it('opens sub-menu via keyboard and moves focus', async () => {
    const wrapper = mountVertical()
    const title = wrapper.find('.lh-sub-menu__title')
    await title.trigger('keydown', { key: 'Enter' })
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(true)
  })
  it('traverses across submenu boundaries with arrow keys', async () => {
    const wrapper = mount(LhMenu, {
      props: { defaultOpeneds: ['b'] },
      slots: {
        default: () => [
          h(LhMenuItem, { index: 'a' }, () => '首页'),
          h(
            LhSubMenu,
            { index: 'b', title: '设置' },
            () => [h(LhMenuItem, { index: 'b-1' }, () => '基本'), h(LhMenuItem, { index: 'b-2' }, () => '安全')],
          ),
          h(LhMenuItem, { index: 'c', disabled: true }, () => '禁用'),
        ],
      },
      attachTo: document.body,
    })
    // 可见项 DOM 序：a → 标题 b → b-1 → b-2（c 禁用被跳过）
    const menuitems = () => wrapper.findAll('[role="menuitem"]').map((w) => w.element as HTMLElement)
    const list = menuitems()
    // a → ↓ → 子菜单标题（跨出叶子项边界）
    await wrapper.findAll('.lh-menu-item')[0].trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(list[1])
    // 标题 → ↓ → 面板首项（跨入子菜单面板边界）
    await list[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    expect(document.activeElement).toBe(list[2])
    wrapper.unmount()
  })

  it('wraps focus around skipping disabled and closed panels', async () => {
    const wrapper = mount(LhMenu, {
      props: {},
      slots: {
        default: () => [
          h(LhMenuItem, { index: 'a' }, () => '首页'),
          h(
            LhSubMenu,
            { index: 'b', title: '设置' },
            () => [h(LhMenuItem, { index: 'b-1' }, () => '基本')],
          ),
          h(LhMenuItem, { index: 'c', disabled: true }, () => '禁用'),
        ],
      },
      attachTo: document.body,
    })
    const a = wrapper.findAll('.lh-menu-item').filter((w) => w.text() === '首页')[0]
    // 子菜单未展开：面板内项 aria-hidden 被跳过；禁用 c 跳过；↑ 从 a 回绕到标题 b
    await a.trigger('keydown', { key: 'ArrowUp' })
    const title = wrapper.find('.lh-sub-menu__title').element as HTMLElement
    expect(document.activeElement).toBe(title)
    wrapper.unmount()
  })

  it('defaultOpeneds 非受控初始展开', () => {
    const wrapper = mountVertical({ defaultOpeneds: ['b'] })
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(true)
  })

  it('受控 openeds：外部变更回显', async () => {
    const wrapper = mountVertical({ openeds: [] })
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(false)
    await wrapper.setProps({ openeds: ['b'] })
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(true)
    expect(wrapper.find('.lh-sub-menu__title').attributes('aria-expanded')).toBe('true')
    await wrapper.setProps({ openeds: [] })
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(false)
  })

  it('受控回写形态下展开闭环', async () => {
    const openeds = ref<string[]>([])
    const wrapper = mount(LhMenu, {
      props: { openeds: openeds.value },
      attrs: {
        'onUpdate:openeds': (v: string[]) => {
          openeds.value = v
          wrapper.setProps({ openeds: v })
        },
      },
      slots: {
        default: () => [
          h(LhSubMenu, { index: 'b', title: '设置' }, () => h(LhMenuItem, { index: 'b-1' }, () => '基本')),
        ],
      },
    })
    await wrapper.find('.lh-sub-menu__title').trigger('click')
    expect(openeds.value).toEqual(['b'])
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(true)
    await wrapper.find('.lh-sub-menu__title').trigger('click')
    expect(openeds.value).toEqual([])
    expect(wrapper.find('.lh-sub-menu--opened').exists()).toBe(false)
  })

  it('受控 modelValue：外部切换激活项', async () => {
    const wrapper = mountVertical({ modelValue: 'a' })
    expect(wrapper.findAll('.lh-menu-item--active')[0].text()).toBe('首页')
    await wrapper.setProps({ modelValue: 'b-2' })
    // 子菜单未展开时，激活类落在内部项上（aria-hidden 不影响类名）
    expect(wrapper.findAll('.lh-menu-item--active').length).toBe(1)
  })

  it('collapse 折叠模式：图标条类名 + 子菜单改走飞出面板', async () => {
    const wrapper = mount(LhMenu, {
      props: { collapse: true },
      slots: {
        default: () => [
          h(LhMenuItem, { index: 'a' }, () => '首页'),
          h(LhSubMenu, { index: 'b', title: '设置' }, () => h(LhMenuItem, { index: 'b-1' }, () => '基本')),
        ],
      },
      attachTo: document.body,
    })
    expect(wrapper.classes()).toContain('lh-menu--collapse')
    // 折叠模式下子菜单内联面板不渲染，改为 hover 飞出
    expect(wrapper.find('.lh-sub-menu__inline').exists()).toBe(false)
    await wrapper.find('.lh-sub-menu__title').trigger('mouseenter')
    expect(document.querySelector('.lh-sub-menu__popper')).toBeTruthy()
    wrapper.unmount()
  })

  it('sub-menu 支持二级嵌套', async () => {
    const wrapper = mount(LhMenu, {
      slots: {
        default: () => [
          h(
            LhSubMenu,
            { index: 'a', title: '一级' },
            () => [
              h(
                LhSubMenu,
                { index: 'a-1', title: '二级' },
                () => h(LhMenuItem, { index: 'a-1-1' }, () => '叶子'),
              ),
            ],
          ),
        ],
      },
    })
    await wrapper.find('.lh-sub-menu__title').trigger('click')
    const titles = wrapper.findAll('.lh-sub-menu__title')
    expect(titles.length).toBe(2)
    await titles[1].trigger('click')
    // 展开二级后叶子项可见
    expect(wrapper.text()).toContain('叶子')
    expect(wrapper.emitted('update:openeds')?.[1]).toEqual([['a', 'a-1']])
  })
})
