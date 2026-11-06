import type { LhColorFormat } from '@lh-ui/share/core/color-picker'
import type { LhComponentSize } from '@lh-ui/share/core/shared'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhColorPickerProps {
  /** 颜色值（受控 v-model，hex 或 rgb() 字符串，按 format 输出） */
  modelValue?: string
  /** 输出格式（默认 hex） */
  format?: LhColorFormat
  /** 透明度通道（开启后输出 8 位 hex / rgba()） */
  showAlpha?: boolean
  /** 预设色板 */
  predefine?: string[]
  /** 尺寸 */
  size?: LhComponentSize
  /** 禁用 */
  disabled?: boolean
  /** 清除（置空）按钮 */
  clearable?: boolean
  /** 占位提示（空值时） */
  placeholder?: string
  /** 无障碍名称（未传时取语言包 colorPicker.label） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}
