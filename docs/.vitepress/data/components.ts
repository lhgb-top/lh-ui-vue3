/**
 * 首页组件总览数据。
 *
 * 以前与 config.ts 的组件侧边栏各维护一份中英副本，九语言化后改为直接派生
 * `data/component-labels.ts` 的单一数据源（该文件同时被 config.ts 复用），
 * 侧边栏调整时首页自动同步，不再需要手工对齐两份清单。
 *
 * `link` 由 slug 拼成 `/components/${slug}`；`labels` 是九语言展示名，
 * LhHome.vue 按当前页面语言取用。
 */
import {
  COMPONENT_GROUPS,
  COMPONENT_COUNT,
  type Lang,
  type LhComponentEntry,
  type LhComponentGroup,
} from './component-labels'

export interface LhHomeComponentItem {
  /** 组件 PascalCase 名（chip 主标签，不译） */
  name: string
  /** 九语言展示名 */
  labels: Record<Lang, string>
  /** 文档路径（不含语言前缀，由 LhHome.componentLink 补） */
  link: string
}

export interface LhHomeComponentGroup {
  /** 九语言分组名 */
  labels: Record<Lang, string>
  items: LhHomeComponentItem[]
}

export const HOME_COMPONENT_GROUPS: LhHomeComponentGroup[] = COMPONENT_GROUPS.map(
  (group: LhComponentGroup) => ({
    labels: group.labels,
    items: group.items.map((item: LhComponentEntry) => ({
      name: item.name,
      labels: item.labels,
      link: `/components/${item.slug}`,
    })),
  }),
)

/** 组件总数（横幅计数由此派生，勿手写） */
export const HOME_COMPONENT_COUNT = COMPONENT_COUNT
