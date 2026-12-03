import type { LhSxProps } from '@lh-ui/share/core/shared'

/**
 * Navbar 组件 Props
 */
export interface LhNavbarProps {
  /** 中间标题 */
  title?: string
  /** 左侧按钮文字（与 leftIcon 可同显） */
  leftText?: string
  /** 左侧图标名（lh-icon 图标名，如 arrow-left） */
  leftIcon?: string
  /** 右侧按钮文字（与 rightIcon 可同显） */
  rightText?: string
  /** 右侧图标名 */
  rightIcon?: string
  /** 底部分隔线（默认 true，对齐原生 navbar 令牌） */
  bordered?: boolean
  /** 固定顶部 */
  fixed?: boolean
  /** fixed 时占位防塌陷（默认同 fixed） */
  placeholder?: boolean
  /** 无障碍可达名称（nav 根节点 aria-label，默认「lh-navbar」） */
  label?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export interface LhNavbarEmits {
  /** 点击左侧按钮（返回语义） */
  'left-click': [event: MouseEvent]
  /** 点击右侧按钮（操作语义） */
  'right-click': [event: MouseEvent]
}
