import type { App, Component } from 'vue'
import LhSignature from './src/index.vue'
import type { LhSignatureProps } from './src/types'

const name = LhSignature.name ?? 'LhSignature'

;(LhSignature as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhSignature)
}

export default LhSignature
export { LhSignature }
export type { LhSignatureProps }
