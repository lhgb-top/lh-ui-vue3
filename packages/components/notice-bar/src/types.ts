import type { LhNoticeBarMode } from '@lh-ui/share/core/notice-bar'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export type { LhNoticeBarMode }

/**
 * NoticeBar 组件 Props
 */
export interface LhNoticeBarProps {
  /** 播报文案（`\n` 分隔多行时逐条滚动） */
  text?: string
  /** 播报模式（默认 roll 跑马灯；none 静止） */
  mode?: LhNoticeBarMode
  /** 滚动速率（px/s；默认 60） */
  speed?: number
  /** 首次播放延迟（ms；默认 1000） */
  delay?: number
  /** 右侧关闭按钮 */
  closeable?: boolean
  /** 左侧通告图标名 */
  leftIcon?: string
  /** 无障碍可达名称（默认「lh-notice-bar」） */
  label?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export interface LhNoticeBarEmits {
  /** 点击关闭按钮后抛出（组件自行隐藏） */
  close: []
  /** 每完成一个滚动循环抛出；多行文案时同时切到下一条 */
  replay: []
}
