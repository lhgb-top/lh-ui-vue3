import type { App, Component } from 'vue'
import LhNoticeBar from './src/index.vue'

const name = LhNoticeBar.name ?? 'LhNoticeBar'

;(LhNoticeBar as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhNoticeBar)
}

export default LhNoticeBar
export { LhNoticeBar }
export type { LhNoticeBarProps, LhNoticeBarEmits, LhNoticeBarMode } from './src/types'
