import type { App, Component } from 'vue'
import LhEllipsis from './src/index.vue'
import type { LhEllipsisProps } from './src/types'

const name = LhEllipsis.name ?? 'LhEllipsis'

;(LhEllipsis as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhEllipsis)
}

export default LhEllipsis
export { LhEllipsis }
export type { LhEllipsisProps }
