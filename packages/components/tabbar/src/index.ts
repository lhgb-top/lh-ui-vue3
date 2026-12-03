import { computed, ref } from 'vue'
import {
  clampTabbarIndex,
  formatTabbarBadge,
  getTabbarClassNames,
  getTabbarItemAria,
  getTabbarItemClassNames,
  normalizeTabbarItems,
  resolveTabbarProps,
  tabbarPlaceholderHeight,
} from '@lh-ui/share/core/tabbar'
import type { LhTabbarProps } from './types'

/**
 * 占位高度常量：与 share `styles/tabbar` 的 $lh-tabbar-height（50px）对齐，
 * 供 core 的 tabbarPlaceholderHeight 换算占位块是否渲染。
 */
const LH_TABBAR_WEB_HEIGHT = 50

/**
 * Tabbar Composable
 *
 * 激活态换算（越界钳制）、角标格式化、类名与无障碍标签全部委托 core
 * 纯函数；本层只补受控 / 非受控激活态与 select 事件转发。不集成路由
 * （DEV-F1 先例：只抛 select，导航由使用方接线）。
 */
export function useLhTabbar(
  props: LhTabbarProps,
  emit: (event: string, ...args: any[]) => void,
) {
  const resolved = computed(() => resolveTabbarProps(props))
  const items = computed(() => normalizeTabbarItems(props.items))

  /** 非受控激活态（modelValue 传值时被受控值覆盖） */
  const internalIndex = ref(0)

  const activeIndex = computed(() =>
    props.modelValue != null
      ? clampTabbarIndex(props.modelValue, items.value.length)
      : clampTabbarIndex(internalIndex.value, items.value.length),
  )

  const rootClassNames = computed(() =>
    getTabbarClassNames({
      fixed: resolved.value.fixed,
      safeAreaInsetBottom: resolved.value.safeAreaInsetBottom,
    }),
  )

  const showPlaceholder = computed(
    () =>
      tabbarPlaceholderHeight(
        resolved.value.fixed,
        resolved.value.placeholder,
        LH_TABBAR_WEB_HEIGHT,
      ) > 0,
  )

  /** 根节点无障碍标签：自定义优先，默认固定标识（项级标签由 core 换算） */
  const ariaLabel = computed(() => props.label ?? 'lh-tabbar')

  /** 项级类名（激活 / 禁用修饰） */
  function itemClassNames(index: number): string[] {
    const item = items.value[index]
    if (!item) return ['lh-tabbar__item']
    return getTabbarItemClassNames({
      active: index === activeIndex.value,
      disabled: item.disabled === true,
    })
  }

  /** 项级无障碍标签（激活项追加「当前」） */
  function itemAria(index: number): string {
    const item = items.value[index]
    if (!item) return ''
    return getTabbarItemAria(item, index, index === activeIndex.value)
  }

  /** 角标格式化结果：'' 不渲染、'dot' 画圆点、其余为数字串（含 99+） */
  function badgeText(index: number): string {
    const item = items.value[index]
    if (!item) return ''
    return formatTabbarBadge(item.badge, item.dot)
  }

  /** 项图标名：激活态优先 activeIcon，未传回退 icon */
  function iconFor(index: number): string | undefined {
    const item = items.value[index]
    if (!item) return undefined
    if (index === activeIndex.value && item.activeIcon) return item.activeIcon
    return item.icon
  }

  function selectItem(index: number) {
    const item = items.value[index]
    if (!item || item.disabled === true) return
    internalIndex.value = index
    emit('update:modelValue', index)
    emit('select', index)
  }

  return {
    items,
    activeIndex,
    rootClassNames,
    showPlaceholder,
    ariaLabel,
    itemClassNames,
    itemAria,
    badgeText,
    iconFor,
    selectItem,
  }
}
