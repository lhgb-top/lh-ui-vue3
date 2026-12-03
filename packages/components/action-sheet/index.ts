import type { App, Component } from 'vue'
import LhActionSheet from './src/index.vue'

const name = LhActionSheet.name ?? 'LhActionSheet'

;(LhActionSheet as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhActionSheet)
}

export default LhActionSheet
export { LhActionSheet }
export type { LhActionSheetProps, LhActionSheetEmits, LhActionSheetItem } from './src/types'
