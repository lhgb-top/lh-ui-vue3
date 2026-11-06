import type { LhInputTagTrigger } from '@lh-ui/share/core/input-tag'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhInputTagProps {
  /** 标签列表（受控 v-model） */
  modelValue?: string[]
  /** 提交标签的触发键（默认 Enter） */
  trigger?: LhInputTagTrigger
  /** 占位提示 */
  placeholder?: string
  /** 标签上限（非正数表示不限） */
  max?: number
  /** 允许重复标签 */
  allowDuplicate?: boolean
  /** 只读：不生成标签、不响应删除键 */
  readonly?: boolean
  /** 禁用 */
  disabled?: boolean
  /** 无障碍名称（未传时取语言包 inputTag.label） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
