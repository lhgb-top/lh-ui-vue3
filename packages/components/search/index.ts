import type { App, Component } from 'vue'
import LhSearch from './src/index.vue'
import type { LhSearchProps } from './src/types'

const name = LhSearch.name ?? 'LhSearch'

;(LhSearch as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhSearch)
}

export default LhSearch
export { LhSearch }
export type { LhSearchProps }
