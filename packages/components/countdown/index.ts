import type { App, Component } from 'vue'
import LhCountdown from './src/index.vue'
import type { LhCountdownProps } from './src/types'

const name = LhCountdown.name ?? 'LhCountdown'

;(LhCountdown as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhCountdown)
}

export default LhCountdown
export { LhCountdown }
export type { LhCountdownProps }
