import type { App } from 'vue'
import { h, computed, watchEffect } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { EnhanceAppContext, Theme, useData } from 'vitepress'
import DemoBlock from '../components/DemoBlock.vue'
import ApiStyleToggle from '../components/ApiStyleToggle.vue'
import PresetThemeSwitcher from '../components/PresetThemeSwitcher.vue'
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

// 语言切换不入历史栈：默认主题语言菜单是原生 <a href>，点击整页载入并 push 一条历史；
// 同一页面试 N 种语言就堆 N 条，back 只能逐语言退。捕获阶段拦截语言菜单内的同源链接改用
// location.replace——同样整页载入，但不留历史条目，back 直达切换前的页面（2026-10-15）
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
      window.location.replace(url.href)
    },
    true,
  )
}

const customTheme: Theme = {
  extends: DefaultTheme,
  Layout: () => {
    const { page, lang } = useData()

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
  },
}

export default customTheme
