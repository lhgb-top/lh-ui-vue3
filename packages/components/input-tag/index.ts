import type { App, Component } from 'vue'
import LhInputTag from './src/index.vue'
import type { LhInputTagProps } from './src/types'

const name = LhInputTag.name ?? 'LhInputTag'

;(LhInputTag as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhInputTag)
}

export default LhInputTag
export { LhInputTag }
export type { LhInputTagProps }
