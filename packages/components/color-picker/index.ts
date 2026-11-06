import type { App, Component } from 'vue'
import LhColorPicker from './src/index.vue'
import type { LhColorPickerProps } from './src/types'

const name = LhColorPicker.name ?? 'LhColorPicker'

;(LhColorPicker as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhColorPicker)
}

export default LhColorPicker
export { LhColorPicker }
export type { LhColorPickerProps }
