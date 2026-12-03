import type { App, Component } from 'vue'
import LhHighlight from './src/index.vue'
import type { LhHighlightProps } from './src/types'

const name = LhHighlight.name ?? 'LhHighlight'

;(LhHighlight as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhHighlight)
}

export default LhHighlight
export { LhHighlight }
export type { LhHighlightProps }
