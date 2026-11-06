import type { App, Component } from 'vue'
import LhAutocomplete from './src/index.vue'
import type { LhAutocompleteProps } from './src/types'

const name = LhAutocomplete.name ?? 'LhAutocomplete'

;(LhAutocomplete as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhAutocomplete)
}

export default LhAutocomplete
export { LhAutocomplete }
export type { LhAutocompleteProps }
