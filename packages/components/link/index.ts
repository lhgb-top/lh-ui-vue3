import type { App, Component } from 'vue'
import LhLink from './src/index.vue'
import type { LhLinkProps } from './src/types'

const name = LhLink.name ?? 'LhLink'

;(LhLink as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhLink)
}

export default LhLink
export { LhLink }
export type { LhLinkProps }
