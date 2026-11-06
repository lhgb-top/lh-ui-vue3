import type { LhMentionOption } from '@lh-ui/share/core/mentions'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhMentionsProps {
  /** 文本内容（受控 v-model） */
  modelValue?: string
  /** 建议成员 */
  options?: LhMentionOption[]
  /** 触发字符（默认 '@'） */
  prefix?: string
  /** 占位提示 */
  placeholder?: string
  /** 禁用 */
  disabled?: boolean
  /** 多行 textarea（默认单行 input） */
  multiline?: boolean
  /** 无障碍名称（未传时取语言包 mentions.label） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
