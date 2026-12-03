import type { App, Component } from 'vue'
import LhNavbar from './src/index.vue'

const name = LhNavbar.name ?? 'LhNavbar'

;(LhNavbar as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhNavbar)
}

export default LhNavbar
export { LhNavbar }
export type { LhNavbarProps, LhNavbarEmits } from './src/types'
