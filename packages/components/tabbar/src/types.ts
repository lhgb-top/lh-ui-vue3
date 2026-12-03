import type { LhTabbarItem } from '@lh-ui/share/core/tabbar'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export type { LhTabbarItem }

/**
 * Tabbar 组件 Props
 */
export interface LhTabbarProps {
  /** 激活项下标（受控；不传时内部态回退） */
  modelValue?: number
  /** 标签项列表 */
  items?: LhTabbarItem[]
  /** 固定底部（默认 true） */
  fixed?: boolean
  /** fixed 时占位防塌陷（默认 true） */
  placeholder?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
  /** 无障碍可达名称（根节点 aria-label，默认「lh-tabbar」） */
  label?: string
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export interface LhTabbarEmits {
  'update:modelValue': [index: number]
  /** 点击非禁用项时抛出（激活项下标，与五端契约一致） */
  select: [index: number]
}
