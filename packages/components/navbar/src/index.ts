import { computed, useSlots } from 'vue'
import {
  getNavbarAria,
  getNavbarClassNames,
  hasNavbarLeft,
  hasNavbarRight,
  resolveNavbarProps,
} from '@lh-ui/share/core/navbar'
import { sxToStyle } from '@lh-ui/share/core/shared'
import { lhlocale } from '~/locale'
import type { LhNavbarProps } from './types'

/**
 * Navbar Composable
 *
 * 渲染判定全部委托 core 纯函数（存在性 / 类名 / 无障碍标签），
 * 本层只补 Vue 响应式壳与点击事件转发。
 */
export function useLhNavbar(
  props: LhNavbarProps,
  emit: (event: string, ...args: any[]) => void,
) {
  const slots = useSlots()

  // 依赖响应式版本号：切换语言时触发重渲染
  const t = (path: string, fallback?: string) => {
    void lhlocale.version.value
    return lhlocale.t(path, fallback)
  }

  const resolved = computed(() => resolveNavbarProps(props))

  /** 左侧是否渲染：props 文案/图标任一即渲染；左侧槽存在也渲染 */
  const showLeft = computed(() => hasNavbarLeft(props) || !!slots.left)
  /** 右侧是否渲染：同左侧口径 */
  const showRight = computed(() => hasNavbarRight(props) || !!slots.right)

  const rootClassNames = computed(() =>
    getNavbarClassNames({
      fixed: resolved.value.fixed,
      bordered: resolved.value.bordered,
    }),
  )

  /** fixed 且需要占位时渲染占位块（高度由样式表令牌声明，44px） */
  const showPlaceholder = computed(
    () => resolved.value.fixed && resolved.value.placeholder,
  )

  const ariaLabel = computed(() => getNavbarAria(props.label))

  /** 左侧按钮读屏文案：自定义 leftText 优先，否则取 locales 的「返回」 */
  const leftAriaLabel = computed(() => props.leftText || t('ariaLabels.back', '返回'))

  const rootStyle = computed(() => sxToStyle(props.sx ?? {}))

  function handleLeftClick(event: MouseEvent) {
    emit('left-click', event)
  }

  function handleRightClick(event: MouseEvent) {
    emit('right-click', event)
  }

  return {
    showLeft,
    showRight,
    rootClassNames,
    showPlaceholder,
    ariaLabel,
    leftAriaLabel,
    rootStyle,
    handleLeftClick,
    handleRightClick,
  }
}
