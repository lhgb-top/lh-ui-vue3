import type { App, Component } from 'vue'
import LhMentions from './src/index.vue'
import type { LhMentionsProps } from './src/types'

const name = LhMentions.name ?? 'LhMentions'

;(LhMentions as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhMentions)
}

export default LhMentions
export { LhMentions }
export type { LhMentionsProps }
