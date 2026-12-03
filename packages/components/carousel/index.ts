import type { App, Component } from 'vue'
import LhCarousel from './src/index.vue'
import type { LhCarouselProps } from './src/types'

const name = LhCarousel.name ?? 'LhCarousel'

;(LhCarousel as Component & { install?: (app: App) => void }).install = (app: App): void => {
  app.component(name, LhCarousel)
}

export default LhCarousel
export { LhCarousel }
export type { LhCarouselProps }
