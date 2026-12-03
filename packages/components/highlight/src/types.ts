import type { LhSxProps } from '@lh-ui/share/core/shared'
import type { LhHighlightSegment } from '@lh-ui/share/core/highlight'

export interface LhHighlightProps {
  /** 文本内容（必填） */
  content: string
  /** 高亮关键词（单个或多个；多关键词按最长匹配优先） */
  keywords?: string | string[]
  /** 大小写敏感（默认 false：大小写归一匹配，原样输出命中文本） */
  caseSensitive?: boolean
  /** 追加到 mark 的类名 */
  highlightClass?: string
  /** mark 内联样式字符串 */
  highlightStyle?: string
  /** 内容最大长度（>0 时截断至该长度并追加 …，再切分） */
  maxLength?: number
  /** 无障碍名称（未传取内容前 40 字符摘要） */
  highlightLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

/** highlight 作用域插槽入参（命中段自定义渲染） */
export interface LhHighlightSlotProps {
  /** 命中的关键词（去重列表中的原样文本） */
  keyword: string
  /** 命中关键词在去重关键词列表中的序号 */
  index: number
  /** 命中段（含原样文本） */
  segment: LhHighlightSegment
}
