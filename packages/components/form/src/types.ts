import type { InjectionKey } from 'vue'
import type { LhFormRule } from '@lh-ui/share/core/form'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export type LhFormLabelPosition = 'left' | 'right' | 'top' | 'bottom'

export interface LhFormProps {
  model: Record<string, unknown>
  rules?: Record<string, LhFormRule[]>
  labelPosition?: LhFormLabelPosition
  labelWidth?: string | number
  inline?: boolean
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export interface LhFormItemProps {
  prop?: string
  label?: string
  required?: boolean
  rules?: LhFormRule[]
}

/** form-item 向 form 注册的处理器：校验函数 + 重置时清错 */
export interface LhFormFieldHandlers {
  /** 触发该字段校验并返回是否通过 */
  validate: () => Promise<boolean>
  /** 重置字段时清除错误文案（不重跑校验，避免空值必填报错刷屏） */
  clearError: () => void
}

export interface LhFormContext {
  model: Record<string, unknown>
  rules?: Record<string, LhFormRule[]>
  labelPosition: LhFormLabelPosition
  labelWidth: string | number | undefined
  registerField: (prop: string, field: LhFormFieldHandlers) => () => void
  validateField: (prop: string) => Promise<boolean>
  resetField: (prop: string) => void
}

export interface LhFormItemContext {
  /** 校验错误文案，非空即该校验失败（reactive 代理已解包 ref，直接读字符串） */
  errorMessage: string
}

export const LH_FORM_CONTEXT_KEY: InjectionKey<LhFormContext> = Symbol('LhFormContext')
export const LH_FORM_ITEM_CONTEXT_KEY: InjectionKey<LhFormItemContext> = Symbol('LhFormItemContext')

export type { LhFormRule }
