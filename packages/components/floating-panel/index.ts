import type { App, Component } from 'vue'
import LhFloatingPanel from './src/index.vue'
import type { LhFloatingPanelProps } from './src/types'

const name = LhFloatingPanel.name ?? 'LhFloatingPanel'

;(LhFloatingPanel as Component & { install?: (app: App) => void }).install = (
  app: App,
): void => {
  app.component(name, LhFloatingPanel)
}

export default LhFloatingPanel
export { LhFloatingPanel }
export type { LhFloatingPanelProps }
