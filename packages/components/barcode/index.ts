import type { App, Component } from 'vue'
import LhBarcode from './src/index.vue'

const name = LhBarcode.name ?? 'LhBarcode'

;(LhBarcode as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhBarcode)
}

export default LhBarcode
export { LhBarcode }
export type { LhBarcodeProps, LhBarcodeType } from './src/types'
