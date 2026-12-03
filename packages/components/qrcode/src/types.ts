import type { LhQrcodeEccLevel } from '@lh-ui/share/core/qrcode'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhQrcodeProps {
  /** 编码文本（UTF-8，支持中文；空值渲染空态） */
  value?: string
  /** 纠错级别（默认 M） */
  level?: LhQrcodeEccLevel
  /** 版本 1-40；0 = 自动选最小可容纳版本 */
  version?: number
  /** 静默区模块数（默认 4） */
  margin?: number
  /** 模块前景色（未传走 lh-qrcode 令牌 / 默认深色） */
  color?: string
  /** 背景色（未传不绘制背景 rect，走样式表令牌） */
  bgColor?: string
  /** 渲染像素尺寸（默认 120） */
  size?: number
  /** 无障碍可达名称（默认「二维码」） */
  label?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export type { LhQrcodeEccLevel }
