import type { App, Component } from 'vue'
import LhWatermark from './src/index.vue'
import type { LhWatermarkProps } from './src/types'

const name = LhWatermark.name ?? 'LhWatermark'

;(LhWatermark as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhWatermark)
}

export default LhWatermark
export { LhWatermark }
export type { LhWatermarkProps }
