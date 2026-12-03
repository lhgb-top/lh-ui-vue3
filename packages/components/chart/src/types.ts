import type {
  LhChartType,
  LhChartData,
  LhChartLegendItem,
} from '@lh-ui/share/core/chart'
import type { LhSxProps } from '@lh-ui/share/core/shared'

export interface LhChartProps {
  /** 图表类型，默认 'line' */
  type?: LhChartType
  /** 图表数据（类目标签 + 数据系列；pie / donut 取首个系列） */
  data: LhChartData
  /** 画布高度 px，默认 320 */
  height?: number
  /** 折线 / 面积平滑（单调三次贝塞尔，防过冲） */
  smooth?: boolean
  /** 堆叠（仅 bar / area 生效；负值按 0 计入） */
  stack?: boolean
  /** 柱圆角（仅 bar 生效） */
  round?: boolean
  /** 显示图例（可点击显隐系列），默认 true */
  legend?: boolean
  /** 显示悬浮提示层，默认 true */
  tooltip?: boolean
  /** 显示网格线与坐标轴标签，默认 true */
  grid?: boolean
  /** 入场动画（仅首次渲染），默认 true */
  animated?: boolean
  /** 数值小数位上限，默认 2 */
  precision?: number
  /** 饼图内半径比例（0-0.95；donut 默认 0.6，pie 默认 0） */
  innerRadius?: number
  /** 加载遮罩 */
  loading?: boolean
  /** 无障碍可达名称（缺省时由数据兜底） */
  ariaLabel?: string
  /** 组件级主题变量（覆盖 ConfigProvider 与全局，键自动加 --lh- 前缀） */
  themeVars?: Record<string, string>
  /** sx 快速布局属性 */
  sx?: LhSxProps
}

export type { LhChartType, LhChartData, LhChartLegendItem }
