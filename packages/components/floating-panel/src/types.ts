import type { LhFloatingPanelAnchor } from '@lh-ui/share/core/floating-panel'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhFloatingPanelProps {
  /** 吸附高度数组（数值 px 或 '百分比' 字符串；默认 [60, '40%']） */
  anchors?: LhFloatingPanelAnchor[]
  /** 当前吸附档位下标（受控；不传走内部态） */
  modelValue?: number
  /** 内容区可拖拽（默认 true；false 时仅头部拖拽） */
  contentDraggable?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
  /** 禁用拖拽 */
  disabled?: boolean
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export type { LhFloatingPanelAnchor }
