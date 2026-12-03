import type { LhActionSheetItem } from '@lh-ui/share/core/action-sheet'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export type { LhActionSheetItem }

/**
 * ActionSheet 组件 Props
 */
export interface LhActionSheetProps {
  /** 显隐（受控） */
  modelValue?: boolean
  /** 动作项列表 */
  items?: LhActionSheetItem[]
  /** 顶部标题 */
  title?: string
  /** 取消按钮文案（显式空串隐藏；未传时取 locales 的「取消」） */
  cancelText?: string
  /** 点遮罩关闭（默认 true） */
  closeOnClickMask?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
  /** sx 快速布局属性（作用在面板本体） */
  sx?: LhSxProps
}

export interface LhActionSheetEmits {
  'update:modelValue': [value: boolean]
  /** 点击非禁用项时抛出（item 原始引用 + 全局下标），随后面板关闭 */
  select: [item: LhActionSheetItem, index: number]
  /** 点击取消按钮时抛出，随后面板关闭 */
  cancel: []
}
