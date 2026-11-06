import type { LhResultStatus } from '@lh-ui/share/core/result'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhResultProps {
  /** 结果状态（决定图标与配色） */
  status?: LhResultStatus
  /** 自定义图标名（覆盖状态默认图标，消费 LhIcon 图标集） */
  icon?: string
  /** 图标尺寸（传给 LhIcon） */
  iconSize?: string | number
  /** 标题（也可用 title 插槽） */
  title?: string
  /** 副标题（也可用 subTitle 插槽） */
  subTitle?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
