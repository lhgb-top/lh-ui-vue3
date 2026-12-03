import type { LhSignaturePoint } from '@lh-ui/share/core/signature'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhSignatureProps {
  /** 笔色（未传走令牌兜底深色） */
  penColor?: string
  /** 线宽 px（默认 3） */
  lineWidth?: number
  /** 背景色（设后画布填充该色，橡皮擦按背景色覆盖重绘） */
  backgroundColor?: string
  /** 禁用绘制 */
  disabled?: boolean
  /** 辅助线（基准虚线，位于画布 2/3 处） */
  guideline?: boolean
  /** 画布高度 px（默认 200） */
  height?: number
  /** 橡皮擦模式（destination-out 擦除，设有 backgroundColor 时按背景色覆盖重绘） */
  eraser?: boolean
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export type { LhSignaturePoint }

/** defineExpose 的方法实例签名（模板 ref 上可调用） */
export interface LhSignatureInstance {
  /** 导出画布位图（canvas.toDataURL 包装） */
  toDataURL: (type?: string, quality?: number) => string
  /** 清空快照与画布（背景 / 辅助线一并重绘） */
  clear: () => void
  /** 撤销最后一笔（快照出栈 + 重绘） */
  undo: () => void
  /** 画布是否为空（快照空或像素全为背景色） */
  isEmpty: () => boolean
}
