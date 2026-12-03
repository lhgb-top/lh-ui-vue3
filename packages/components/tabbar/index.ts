import type { App, Component } from 'vue'
import LhTabbar from './src/index.vue'

const name = LhTabbar.name ?? 'LhTabbar'

;(LhTabbar as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhTabbar)
}

export default LhTabbar
export { LhTabbar }
export type { LhTabbarProps, LhTabbarEmits, LhTabbarItem } from './src/types'
