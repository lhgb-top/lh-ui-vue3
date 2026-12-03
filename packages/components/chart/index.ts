import type { App, Component } from 'vue'
import LhChart from './src/index.vue'
import type { LhChartProps, LhChartType, LhChartData, LhChartLegendItem } from './src/types'

const name = LhChart.name ?? 'LhChart'

;(LhChart as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhChart)
}

export default LhChart
export { LhChart }
export type { LhChartProps, LhChartType, LhChartData, LhChartLegendItem }
