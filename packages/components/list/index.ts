import type { App, Component } from 'vue'
import LhList from './src/index.vue'
import type { LhListProps } from './src/types'

const name = LhList.name ?? 'LhList'

;(LhList as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhList)
}

export default LhList
export { LhList }
export type { LhListProps }
