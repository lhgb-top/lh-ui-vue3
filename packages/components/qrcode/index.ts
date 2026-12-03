import type { App, Component } from 'vue'
import LhQrcode from './src/index.vue'
import type { LhQrcodeProps } from './src/types'

const name = LhQrcode.name ?? 'LhQrcode'

;(LhQrcode as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhQrcode)
}

export default LhQrcode
export { LhQrcode }
export type { LhQrcodeProps }
