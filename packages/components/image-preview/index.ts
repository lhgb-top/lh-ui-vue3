import type { App, Component } from 'vue'
import LhImagePreview from './src/index.vue'
import type { LhImagePreviewProps } from './src/types'

const name = LhImagePreview.name ?? 'LhImagePreview'

;(LhImagePreview as Component & { install?: (app: App) => void }).install = (
  app: App,
): void => {
  app.component(name, LhImagePreview)
}

export default LhImagePreview
export { LhImagePreview }
export type { LhImagePreviewProps }
