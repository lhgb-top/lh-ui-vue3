import type { App } from 'vue'
import { h, computed, watchEffect } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { EnhanceAppContext, Theme, useData } from 'vitepress'
import DemoBlock from '../components/DemoBlock.vue'
import ApiStyleToggle from '../components/ApiStyleToggle.vue'
import PresetThemeSwitcher from '../components/PresetThemeSwitcher.vue'
import NotFound from '../components/NotFound.vue'
import { LOCALE_PAGES } from '../theme/locale-pages'
import ThemeStudio from '../components/ThemeStudio.vue'
import LhHome from '../components/LhHome.vue'
import { lhlocale, type LhLocaleType } from '~/locale'
import {
  LhButton, LhInput, LhIcon, LhTooltip, LhDialog,
  LhForm, LhFormItem, LhSelect, LhCheckbox, LhCheckboxGroup,
  LhRadio, LhRadioGroup, LhConfigProvider, LhSwitch,
  LhInputNumber, LhSlider, LhDatePicker, LhTimePicker,
  LhCascader, LhTag, LhBadge, LhAvatar, LhProgress,
  LhStatistic, LhDescriptions,
  LhChart,
  LhDivider, LhSpace, LhCard, LhEmpty, LhSkeleton, LhSkeletonItem, LhAlert,
  LhBreadcrumb, LhBreadcrumbItem, LhPagination, LhTabs, LhTabPane, LhSteps, LhStep,
  LhPopover, LhPopconfirm, LhDrawer, LhDropdown, LhDropdownItem,
  LhSpinner, LhMessage, LhNotification, LhLoading,
  LhTimeline, LhTimelineItem, LhCollapse, LhCollapseItem,
  LhRate, LhSegmented, LhCalendar, LhAffix, LhBackTop, LhImage,
  LhMenu, LhMenuItem, LhSubMenu, LhMenuItemGroup,
  LhTable,
  LhLayout, LhLayoutHeader, LhLayoutAside, LhLayoutMain, LhLayoutFooter,
  LhRow, LhCol,
  LhTree, LhTreeSelect, LhTransfer, LhUpload,
  LhAnchor, LhVirtualList,
  LhText, LhLink, LhResult, LhInputTag, LhAutocomplete, LhMentions, LhColorPicker,
  LhCountdown, LhCarousel, LhList, LhSearch, LhPullRefresh,
  LhIndexBar, LhIndexBarGroup, LhIndexBarItem,
  LhWatermark,
  LhEllipsis,
  LhHighlight,
  LhCircleProgress,
  LhImagePreview,
  LhQrcode,
  LhSignature,
  LhFloatingPanel,
} from '~/components'
import '@lh-ui/share/styles/button'
import '@lh-ui/share/styles/input'
import '@lh-ui/share/styles/icon'
import '@lh-ui/share/styles/tooltip'
import '@lh-ui/share/styles/dialog'
import '@lh-ui/share/styles/form'
import '@lh-ui/share/styles/select'
import '@lh-ui/share/styles/checkbox'
import '@lh-ui/share/styles/radio'
import '@lh-ui/share/styles/switch'
import '@lh-ui/share/styles/input-number'
import '@lh-ui/share/styles/slider'
import '@lh-ui/share/styles/date-picker'
import '@lh-ui/share/styles/time-picker'
import '@lh-ui/share/styles/cascader'
import '@lh-ui/share/styles/tag'
import '@lh-ui/share/styles/badge'
import '@lh-ui/share/styles/avatar'
import '@lh-ui/share/styles/progress'
import '@lh-ui/share/styles/statistic'
import '@lh-ui/share/styles/descriptions'
import '@lh-ui/share/styles/chart'
import '@lh-ui/share/styles/carousel'
import '@lh-ui/share/styles/countdown'
import '@lh-ui/share/styles/list'
import '@lh-ui/share/styles/search'
import '@lh-ui/share/styles/pull-refresh'
import '@lh-ui/share/styles/index-bar'
import '@lh-ui/share/styles/watermark'
import '@lh-ui/share/styles/ellipsis'
import '@lh-ui/share/styles/highlight'
import '@lh-ui/share/styles/circle-progress'
import '@lh-ui/share/styles/image-preview'
import '@lh-ui/share/styles/qrcode'
import '@lh-ui/share/styles/signature'
import '@lh-ui/share/styles/floating-panel'
import '@lh-ui/share/styles/config-provider'
import '@lh-ui/share/styles/divider'
import '@lh-ui/share/styles/space'
import '@lh-ui/share/styles/card'
import '@lh-ui/share/styles/empty'
import '@lh-ui/share/styles/skeleton'
import '@lh-ui/share/styles/alert'
import '@lh-ui/share/styles/breadcrumb'
import '@lh-ui/share/styles/pagination'
import '@lh-ui/share/styles/tabs'
import '@lh-ui/share/styles/steps'
import '@lh-ui/share/styles/popover'
import '@lh-ui/share/styles/popconfirm'
import '@lh-ui/share/styles/drawer'
import '@lh-ui/share/styles/dropdown'
import '@lh-ui/share/styles/spinner'
import '@lh-ui/share/styles/message'
import '@lh-ui/share/styles/notification'
import '@lh-ui/share/styles/loading'
import '@lh-ui/share/styles/timeline'
import '@lh-ui/share/styles/collapse'
import '@lh-ui/share/styles/rate'
import '@lh-ui/share/styles/segmented'
import '@lh-ui/share/styles/calendar'
import '@lh-ui/share/styles/affix'
import '@lh-ui/share/styles/backtop'
import '@lh-ui/share/styles/image'
import '@lh-ui/share/styles/menu'
import '@lh-ui/share/styles/table'
import '@lh-ui/share/styles/layout'
import '@lh-ui/share/styles/grid'
import '@lh-ui/share/styles/tree'
import '@lh-ui/share/styles/tree-select'
import '@lh-ui/share/styles/transfer'
import '@lh-ui/share/styles/upload'
import '@lh-ui/share/styles/anchor'
import '@lh-ui/share/styles/virtual-list'
import '@lh-ui/share/styles/text'
import '@lh-ui/share/styles/link'
import '@lh-ui/share/styles/result'
import '@lh-ui/share/styles/input-tag'
import '@lh-ui/share/styles/autocomplete'
import '@lh-ui/share/styles/mentions'
import '@lh-ui/share/styles/color-picker'
import '@lh-ui/share/styles/theme/common/var.scss'
import '@lh-ui/share/styles/theme/common/var-dark.scss'
import './style.css'

// VitePress 的 <html lang> 值 → @lh-ui/share 语言包注册键（两套命名此刻完全一致）。
// 九语言显式登记，未知 lang 兜底中文，避免新增语言时组件文案悄悄停留在旧语言。
const VP_LANG_TO_LOCALE: Record<string, string> = {
  'zh-CN': 'zh-CN',
  'zh-TW': 'zh-TW',
  'en-US': 'en-US',
  'ja-JP': 'ja-JP',
  'ko-KR': 'ko-KR',
  es: 'es',
  ar: 'ar',
  'fr-FR': 'fr-FR',
  ru: 'ru',
}

// 语言菜单的目标页存在性：locale-pages.ts 由 config.ts 构建期扫描生成
//（见 config.ts 注释）。VitePress 语言菜单按「当前页路径 + 目标 locale 前缀」
// 纯字符串拼链接、零存在性校验，译本缺页时切语言会 404（线上再被 nginx
// try_files 兜底成中文首页）——故在此拦截并回退到目标语言首页。
const LOCALE_KEYS = ['en', 'zh-TW', 'ja', 'ko', 'es', 'ar', 'fr', 'ru'] as const

/** 把 URL 路径拆成 { localeKey, 页面相对路径 }；根路径映射为 path '' */
function splitLocalePath(pathname: string, basePath: string) {
  let p = pathname
  if (basePath !== '/' && p.startsWith(basePath)) p = p.slice(basePath.length)
  else if (p.startsWith('/')) p = p.slice(1)
  p = p.replace(/\.html$/, '').replace(/\/+$/, '')
  const segs = p.split('/')
  if (segs.length && (LOCALE_KEYS as readonly string[]).includes(segs[0])) {
    return { key: segs[0], path: segs.slice(1).join('/') }
  }
  return { key: 'root', path: p }
}

/** 语言菜单的目标页在该语言是否存在（兜底：清单缺失视为不存在 → 回退首页） */
export function localePageExists(pathname: string, basePath: string): boolean {
  const { key, path } = splitLocalePath(pathname, basePath)
  return (LOCALE_PAGES[key] ?? []).includes(path)
}

// 语言切换不入历史栈：默认主题语言菜单是原生 <a href>，点击整页载入并 push 一条历史；
// 同一页面试 N 种语言就堆 N 条，back 只能逐语言退。捕获阶段拦截语言菜单内的同源链接改用
// location.replace——同样整页载入，但不留历史条目，back 直达切换前的页面（2026-10-15）。
// 若目标语言缺当前页的译本，则 replace 到该语言首页，而不是让链接 404。
function setupLocaleReplaceNavigation() {
  if (typeof document === 'undefined') return
  document.addEventListener(
    'click',
    (e) => {
      const link = (e.target as HTMLElement | null)?.closest('a')
      if (!link) return
      if (!link.closest('.VPNavBarTranslations, .VPNavScreenTranslations')) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return
      let url: URL
      try {
        url = new URL(link.href, window.location.href)
      } catch {
        return
      }
      if (url.origin !== window.location.origin) return
      e.preventDefault()
      const basePath = import.meta.env.BASE_URL
      if (!localePageExists(url.pathname, basePath)) {
        const { key } = splitLocalePath(url.pathname, basePath)
        window.location.replace(key === 'root' ? basePath : `${basePath}${key}/`)
        return
      }
      window.location.replace(url.href)
    },
    true,
  )
}

const customTheme: Theme = {
  extends: DefaultTheme,
  Layout: () => {
    const { page, lang } = useData()

    // 自定义 404：VitePress 主题 NotFound 键已废弃且 dev 下不可靠（实测 dev
    // 环境仍渲染默认 404），官方推荐改为在 Layout 里按 page.isNotFound 渲染
    // （dev/prod、SSR/客户端一致）
    if (page.value.isNotFound) return h(NotFound)

    // 文案语言跟随 VitePress 的 lang（由各 locale 的 lang 决定，九语言）。
    // 语言包 share 已内置注册，setLocale 直接切换即可；watchEffect 在 SSG 期同步执行一次，
    // 保证每页渲染时文案与页面语言一致（之前组件文案始终是默认中文）
    watchEffect(() => {
      lhlocale.setLocale((VP_LANG_TO_LOCALE[lang.value] ?? 'zh-CN') as LhLocaleType)
    })

    // 组件文档路径形如 `components/button.md` / `en/components/button.md` / `ja/components/button.md`：
    // 根段为中文真源，其余语言段为 locale 键，正则一并识别
    const isComponentDoc = computed(() => {
      const path = page.value?.relativePath || ''
      return /^(?:[a-zA-Z-]+\/)?components\//.test(path)
    })

    return h(DefaultTheme.Layout, null, {
      'doc-top': () =>
        isComponentDoc.value
          ? h('div', { class: 'api-toggle-wrapper' }, [h(ApiStyleToggle)])
          : null,
      'nav-bar-content-after': () => h(PresetThemeSwitcher),
      'nav-screen-content-after': () => h(PresetThemeSwitcher),
    })
  },
  enhanceApp({ app }:EnhanceAppContext) {
    setupLocaleReplaceNavigation()
    app.component('DemoBlock', DemoBlock)
    app.component('ThemeStudio', ThemeStudio)
    app.component('LhHome', LhHome)
    app.component('LhButton', LhButton)
    app.component('LhInput', LhInput)
    app.component('LhIcon', LhIcon)
    app.component('LhTooltip', LhTooltip)
    app.component('LhDialog', LhDialog)
    app.component('LhForm', LhForm)
    app.component('LhFormItem', LhFormItem)
    app.component('LhSelect', LhSelect)
    app.component('LhCheckbox', LhCheckbox)
    app.component('LhCheckboxGroup', LhCheckboxGroup)
    app.component('LhRadio', LhRadio)
    app.component('LhRadioGroup', LhRadioGroup)
    app.component('LhConfigProvider', LhConfigProvider)
    app.component('LhSwitch', LhSwitch)
    app.component('LhInputNumber', LhInputNumber)
    app.component('LhSlider', LhSlider)
    app.component('LhDatePicker', LhDatePicker)
    app.component('LhTimePicker', LhTimePicker)
    app.component('LhCascader', LhCascader)
    app.component('LhTag', LhTag)
    app.component('LhBadge', LhBadge)
    app.component('LhAvatar', LhAvatar)
    app.component('LhProgress', LhProgress)
    app.component('LhStatistic', LhStatistic)
    app.component('LhDescriptions', LhDescriptions)
    app.component('LhChart', LhChart)
    app.component('LhDivider', LhDivider)
    app.component('LhSpace', LhSpace)
    app.component('LhCard', LhCard)
    app.component('LhEmpty', LhEmpty)
    app.component('LhSkeleton', LhSkeleton)
    app.component('LhSkeletonItem', LhSkeletonItem)
    app.component('LhAlert', LhAlert)
    app.component('LhBreadcrumb', LhBreadcrumb)
    app.component('LhBreadcrumbItem', LhBreadcrumbItem)
    app.component('LhPagination', LhPagination)
    app.component('LhTabs', LhTabs)
    app.component('LhTabPane', LhTabPane)
    app.component('LhSteps', LhSteps)
    app.component('LhStep', LhStep)
    app.component('LhPopover', LhPopover)
    app.component('LhPopconfirm', LhPopconfirm)
    app.component('LhDrawer', LhDrawer)
    app.component('LhDropdown', LhDropdown)
    app.component('LhDropdownItem', LhDropdownItem)
    app.component('LhSpinner', LhSpinner)
    app.component('LhMessage', LhMessage)
    app.component('LhNotification', LhNotification)
    app.component('LhLoading', LhLoading)
    app.component('LhTimeline', LhTimeline)
    app.component('LhTimelineItem', LhTimelineItem)
    app.component('LhCollapse', LhCollapse)
    app.component('LhCollapseItem', LhCollapseItem)
    app.component('LhRate', LhRate)
    app.component('LhSegmented', LhSegmented)
    app.component('LhCalendar', LhCalendar)
    app.component('LhAffix', LhAffix)
    app.component('LhBackTop', LhBackTop)
    app.component('LhImage', LhImage)
    app.component('LhMenu', LhMenu)
    app.component('LhMenuItem', LhMenuItem)
    app.component('LhSubMenu', LhSubMenu)
    app.component('LhMenuItemGroup', LhMenuItemGroup)
    app.component('LhTable', LhTable)
    app.component('LhLayout', LhLayout)
    app.component('LhLayoutHeader', LhLayoutHeader)
    app.component('LhLayoutAside', LhLayoutAside)
    app.component('LhLayoutMain', LhLayoutMain)
    app.component('LhLayoutFooter', LhLayoutFooter)
    app.component('LhRow', LhRow)
    app.component('LhCol', LhCol)
    app.component('LhTree', LhTree)
    app.component('LhTreeSelect', LhTreeSelect)
    app.component('LhTransfer', LhTransfer)
    app.component('LhUpload', LhUpload)
    app.component('LhAnchor', LhAnchor)
    app.component('LhVirtualList', LhVirtualList)
    app.component('LhText', LhText)
    app.component('LhLink', LhLink)
    app.component('LhResult', LhResult)
    app.component('LhInputTag', LhInputTag)
    app.component('LhAutocomplete', LhAutocomplete)
    app.component('LhMentions', LhMentions)
    app.component('LhColorPicker', LhColorPicker)
    app.component('LhCountdown', LhCountdown)
    app.component('LhCarousel', LhCarousel)
    app.component('LhList', LhList)
    app.component('LhSearch', LhSearch)
    app.component('LhPullRefresh', LhPullRefresh)
    app.component('LhIndexBar', LhIndexBar)
    app.component('LhIndexBarGroup', LhIndexBarGroup)
    app.component('LhIndexBarItem', LhIndexBarItem)
    app.component('LhWatermark', LhWatermark)
    app.component('LhEllipsis', LhEllipsis)
    app.component('LhHighlight', LhHighlight)
    app.component('LhCircleProgress', LhCircleProgress)
    app.component('LhImagePreview', LhImagePreview)
    app.component('LhQrcode', LhQrcode)
    app.component('LhSignature', LhSignature)
    app.component('LhFloatingPanel', LhFloatingPanel)
  },
}

export default customTheme
