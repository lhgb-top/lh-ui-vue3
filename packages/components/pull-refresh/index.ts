import type { App, Component } from 'vue'
import LhPullRefresh from './src/index.vue'
import type { LhPullRefreshProps } from './src/types'

const name = LhPullRefresh.name ?? 'LhPullRefresh'

;(LhPullRefresh as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhPullRefresh)
}

export default LhPullRefresh
export { LhPullRefresh }
export type { LhPullRefreshProps }
