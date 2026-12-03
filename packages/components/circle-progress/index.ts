import type { App, Component } from 'vue'
import LhCircleProgress from './src/index.vue'
import type { LhCircleProgressProps } from './src/types'

const name = LhCircleProgress.name ?? 'LhCircleProgress'

;(LhCircleProgress as Component & { install?: (app: App) => void }).install = (
  app: App,
): void => {
  app.component(name, LhCircleProgress)
}

export default LhCircleProgress
export { LhCircleProgress }
export type { LhCircleProgressProps }
