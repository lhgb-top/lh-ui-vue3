import type { App, Component } from 'vue'
import LhResult from './src/index.vue'
import type { LhResultProps } from './src/types'

const name = LhResult.name ?? 'LhResult'

;(LhResult as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhResult)
}

export default LhResult
export { LhResult }
export type { LhResultProps }
