import type { App, Component } from 'vue'
import LhText from './src/index.vue'
import type { LhTextProps } from './src/types'

const name = LhText.name ?? 'LhText'

;(LhText as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhText)
}

export default LhText
export { LhText }
export type { LhTextProps }
