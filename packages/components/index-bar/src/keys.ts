import type { ComputedRef, InjectionKey, Ref } from 'vue'

/** 父级 LhIndexBar 向子件注入的激活索引 */
export const LH_INDEX_BAR_ACTIVE_KEY: InjectionKey<Ref<string>> = Symbol('lhIndexBarActive')

/** 父级 LhIndexBar 向子件注入的激活高亮色 */
export const LH_INDEX_BAR_HIGHLIGHT_KEY: InjectionKey<ComputedRef<string>> = Symbol(
  'lhIndexBarHighlightColor',
)
