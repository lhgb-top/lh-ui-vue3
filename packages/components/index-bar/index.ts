import type { App, Component } from 'vue'
import LhIndexBar from './src/index.vue'
import LhIndexBarGroup from './src/group.vue'
import LhIndexBarItem from './src/item.vue'
import type { LhIndexBarItemProps, LhIndexBarGroupProps, LhIndexBarProps } from './src/types'

const name = LhIndexBar.name ?? 'LhIndexBar'

;(LhIndexBar as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhIndexBar)
}

const groupName = LhIndexBarGroup.name ?? 'LhIndexBarGroup'

;(LhIndexBarGroup as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(groupName, LhIndexBarGroup)
}

const itemName = LhIndexBarItem.name ?? 'LhIndexBarItem'

;(LhIndexBarItem as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(itemName, LhIndexBarItem)
}

export default LhIndexBar
export { LhIndexBar, LhIndexBarGroup, LhIndexBarItem }
export type { LhIndexBarProps, LhIndexBarGroupProps, LhIndexBarItemProps }
