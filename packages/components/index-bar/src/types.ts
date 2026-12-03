import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhIndexBarProps {
  /** 索引项数组（未传默认 A-Z 26 项；空数组渲染无侧栏） */
  indexList?: string[]
  /** 锚点分组头吸顶（web 端 sticky） */
  sticky?: boolean
  /** 吸顶偏移 px（导航栏占位用） */
  stickyOffsetTop?: number
  /** 激活索引高亮色（未传取 indexBar.highlightColor 令牌） */
  highlightColor?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

/** IndexBar 事件 */
export interface LhIndexBarEmits {
  /** 点击 / 触摸侧栏索引项 */
  select: [index: string]
}

/** IndexBarGroup Props（锚点分组，与侧栏 indexList 项对齐） */
export interface LhIndexBarGroupProps {
  /** 分组索引键（如 A） */
  index: string
}

/** IndexBarItem Props（分组内普通条目） */
export interface LhIndexBarItemProps {
  /** 禁用（降低对比度，不响应点击） */
  disabled?: boolean
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
