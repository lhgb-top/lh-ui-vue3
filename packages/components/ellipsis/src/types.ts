import type { LhSxProps } from '@lh-ui/share/core/shared'
import type { LhEllipsisPosition } from '@lh-ui/share/core/ellipsis'

export interface LhEllipsisProps {
  /** 文本内容 */
  content?: string
  /** 折叠态展示行数（≥1，默认 1） */
  rows?: number
  /** 是否可展开（渲染展开 / 收起 action） */
  expandable?: boolean
  /** 展开态（受控；不传则非受控自管） */
  expanded?: boolean
  /** action 文案（未传走语言包 ellipsis.expand / collapse） */
  actionText?: string
  /** 省略位置；middle 仅单行生效（走 JS 截断） */
  position?: LhEllipsisPosition
  /** 无障碍名称（未传取内容摘要口径） */
  ellipsisLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

/** Ellipsis 事件 */
export interface LhEllipsisEmits {
  /** 展开态变化（action 点击，含受控回写） */
  'update:expanded': [value: boolean]
  onChange: [expanded: boolean]
  /** action 被点击时触发（与 onChange 同时） */
  onClickAction: []
}
