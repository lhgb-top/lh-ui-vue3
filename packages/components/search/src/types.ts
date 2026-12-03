import type { LhSxProps } from '@lh-ui/share/core/shared'
import type { LhSearchShape } from '@lh-ui/share/core/search'

export interface LhSearchProps {
  /** 搜索词（受控，v-model） */
  modelValue?: string
  /** 占位文案 */
  placeholder?: string
  /** 形状：round 圆角胶囊（默认）/ square 方角 */
  shape?: LhSearchShape
  /** 有值时显示清除按钮（默认 true） */
  clearable?: boolean
  /** 禁用 */
  disabled?: boolean
  /** 只读（可聚焦不可输入） */
  readonly?: boolean
  /** 最大输入长度 */
  maxLength?: number
  /** 取消按钮文案（不传 / 空串 = 不渲染取消按钮） */
  cancelText?: string
  /** 无障碍名称（未传取 placeholder / 值兜底） */
  ariaLabel?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

/** Search 事件 */
export interface LhSearchEmits {
  /** 搜索词变化（防抖合并后回调；v-model 回写路径） */
  'update:modelValue': [value: string]
  /** 提交搜索（Enter 键 / 搜索图标点击） */
  search: [value: string]
  /** 取消按钮点击 */
  cancel: []
  /** 清除按钮点击（清除后回写空串） */
  clear: []
  /** 聚焦 */
  focus: []
  /** 失焦 */
  blur: []
}
