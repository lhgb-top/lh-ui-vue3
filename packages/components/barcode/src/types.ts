import type { LhBarcodeType } from '@lh-ui/share/core/barcode'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export type { LhBarcodeType }

/**
 * Barcode 组件 Props
 */
export interface LhBarcodeProps {
  /** 编码内容（EAN13 为 12 或 13 位数字，12 位自动补校验位、13 位校验不通过抛错） */
  value: string
  /** 编码制式（默认 CODE128） */
  type?: LhBarcodeType
  /** 条高（px，默认 64） */
  height?: number
  /** 左右静区（模块数，默认 10） */
  margin?: number
  /** 前景色（条） */
  color?: string
  /** 背景色（空白） */
  bgColor?: string
  /** 底部可读数字 */
  showText?: boolean
  /** 无障碍可达名称（默认「条形码」） */
  label?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
