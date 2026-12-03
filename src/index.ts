import type { App, Plugin } from 'vue'

// Components
import {
  lhComponents,
  LhButton,
  LhInput,
  LhConfigProvider,
  LhIcon,
  LhTooltip,
  LhDialog,
  LhForm,
  LhFormItem,
  LhSelect,
  LhCheckbox,
  LhCheckboxGroup,
  LhRadio,
  LhRadioGroup,
  LhSwitch,
  LhInputNumber,
  LhSlider,
  LhDatePicker,
  LhTimePicker,
  LhCascader,
  LhTag,
  LhBadge,
  LhAvatar,
  LhProgress,
  LhStatistic,
  LhDescriptions,
  LhChart,
  LhDivider,
  LhSpace,
  LhCard,
  LhEmpty,
  LhSkeleton,
  LhSkeletonItem,
  LhAlert,
  LhBreadcrumb,
  LhBreadcrumbItem,
  LhPagination,
  LhTabs,
  LhTabPane,
  LhSteps,
  LhStep,
  LhPopover,
  LhPopconfirm,
  LhDrawer,
  LhDropdown,
  LhDropdownItem,
  // Wave D
  LhSpinner,
  LhMessage,
  LhNotification,
  LhLoading,
  // Wave E
  LhTimeline,
  LhTimelineItem,
  LhCollapse,
  LhCollapseItem,
  LhRate,
  LhSegmented,
  LhCalendar,
  LhAffix,
  LhBackTop,
  LhImage,
  LhImageViewer,
  LhMenu,
  LhMenuItem,
  LhSubMenu,
  LhMenuItemGroup,
  LhTable,
  LhLayout,
  LhLayoutHeader,
  LhLayoutAside,
  LhLayoutMain,
  LhLayoutFooter,
  LhRow,
  LhCol,
  LhTree,
  LhTreeSelect,
  LhTransfer,
  LhUpload,
  LhAnchor,
  LhVirtualList,
  LhText,
  LhLink,
  LhResult,
  LhInputTag,
  LhAutocomplete,
  LhMentions,
  LhColorPicker,
  LhCountdown,
  LhCarousel,
  LhList,
  LhSearch,
  LhPullRefresh,
  LhIndexBar,
  LhIndexBarGroup,
  LhIndexBarItem,
  LhWatermark,
  LhEllipsis,
  LhHighlight,
  LhCircleProgress,
  LhImagePreview,
  LhQrcode,
  LhSignature,
  LhFloatingPanel,
  LhNavbar,
  LhTabbar,
  LhActionSheet,
  LhNoticeBar,
  LhBarcode,
} from '~/components'

// Locales
import { lhlocale, zhCN, enUS } from '~/locale'

// Composables
import { useLhTheme, useLhPresetTheme } from '~/composables'
import type { LhThemeType } from '~/composables'

// Types
import type { LhButtonProps, LhButtonType, LhButtonSize } from '~/components/button'
import type {
  LhInputProps,
  LhInputType,
  LhInputSize,
  LhInputState,
} from '~/components/input'
import type { LhConfigProviderProps, LhConfigContext } from '~/components/config-provider'
import type { LhIconProps, LhIconSize } from '~/components/icon'
// LhIconName 由四个公共 prop（LhButton.icon、LhInput.prefixIcon/suffixIcon、
// LhAvatar.icon、LhStep.icon）引用，直接从 share 引入再导出，供使用者约束图标名
import type { LhIconName } from '@lh-ui/share/core/icon'
import type {
  LhTooltipProps,
  LhTooltipPlacement,
  LhTooltipTrigger,
  LhTooltipEffect,
} from '~/components/tooltip'
import type { LhDialogProps, LhDialogEmits } from '~/components/dialog'
import type { LhFormItemProps, LhFormProps, LhFormRule } from '~/components/form'
import type { LhSelectOption, LhSelectProps, LhSelectSize } from '~/components/select'
import type {
  LhCheckboxGroupProps,
  LhCheckboxProps,
  LhCheckboxSize,
} from '~/components/checkbox'
import type { LhRadioGroupProps, LhRadioProps, LhRadioSize } from '~/components/radio'
import type { LhSwitchProps, LhSwitchSize } from '~/components/switch'
import type { LhInputNumberProps, LhInputNumberSize } from '~/components/input-number'
import type { LhSliderProps, LhSliderSize } from '~/components/slider'
import type { LhDatePickerProps } from '~/components/date-picker'
import type { LhTimePickerProps } from '~/components/time-picker'
import type { LhCascaderProps } from '~/components/cascader'
import type { LhTagProps, LhTagSize } from '~/components/tag'
import type { LhBadgeProps, LhBadgeSize } from '~/components/badge'
import type { LhAvatarProps, LhAvatarSize, LhAvatarShape } from '~/components/avatar'
import type {
  LhProgressProps,
  LhProgressStatus,
  LhProgressType,
} from '~/components/progress'
import type { LhStatisticProps } from '~/components/statistic'
import type {
  LhDescriptionsProps,
  LhDescriptionsItem,
} from '~/components/descriptions'
import type { LhChartProps } from '~/components/chart'
import type { LhLocalePath } from '~/locale'
import type { LhDividerProps } from '~/components/divider'
import type { LhSpaceProps } from '~/components/space'
import type { LhCardProps } from '~/components/card'
import type { LhEmptyProps } from '~/components/empty'
import type { LhSkeletonProps, LhSkeletonItemProps } from '~/components/skeleton'
import type { LhAlertProps } from '~/components/alert'
import type { LhBreadcrumbProps, LhBreadcrumbItemProps } from '~/components/breadcrumb'
import type { LhPaginationProps } from '~/components/pagination'
import type { LhTabsProps, LhTabPaneProps } from '~/components/tabs'
import type { LhStepsProps, LhStepProps } from '~/components/steps'
import type { LhPopoverProps, LhPopoverPlacement, LhPopoverTrigger } from '~/components/popover'
import type { LhPopconfirmProps, LhPopconfirmType, LhPopconfirmPlacement } from '~/components/popconfirm'
import type { LhDrawerProps, LhDrawerDirection } from '~/components/drawer'
import type { LhDropdownProps, LhDropdownItemProps, LhDropdownPlacement, LhDropdownTrigger } from '~/components/dropdown'
import type { LhSpinnerProps } from '~/components/spinner'
import type { LhMessageOptions, LhMessageHandle, LhMessageProps, LhMessageType } from '~/components/message'
import type {
  LhNotificationOptions,
  LhNotificationHandle,
  LhNotificationProps,
  LhNotificationPosition,
  LhNotificationType,
} from '~/components/notification'
import type { LhLoadingOptions, LhLoadingHandle } from '~/components/loading'
import type { LhTimelineProps, LhTimelineItemProps } from '~/components/timeline'
import type { LhCollapseProps, LhCollapseItemProps } from '~/components/collapse'
import type { LhRateProps } from '~/components/rate'
import type { LhSegmentedProps } from '~/components/segmented'
import type { LhCalendarProps } from '~/components/calendar'
import type { LhAffixProps } from '~/components/affix'
import type { LhBackTopProps } from '~/components/backtop'
import type { LhImageProps, LhImageViewerProps } from '~/components/image'
import type { LhMenuProps, LhMenuItemProps, LhSubMenuProps, LhMenuItemGroupProps } from '~/components/menu'
import type { LhTableProps } from '~/components/table'
import type {
  LhLayoutAsideProps,
  LhLayoutProps,
  LhLayoutSectionProps,
} from '~/components/layout'
import type { LhColProps, LhRowProps } from '~/components/grid'
import type { LhTreeProps } from '~/components/tree'
import type { LhTreeSelectProps } from '~/components/tree-select'
import type { LhTransferProps } from '~/components/transfer'
import type { LhUploadProps } from '~/components/upload'
import type { LhAnchorProps } from '~/components/anchor'
import type { LhVirtualListProps } from '~/components/virtual-list'
import type { LhTextProps } from '~/components/text'
import type { LhLinkProps } from '~/components/link'
import type { LhResultProps } from '~/components/result'
import type { LhInputTagProps } from '~/components/input-tag'
import type { LhAutocompleteProps } from '~/components/autocomplete'
import type { LhMentionsProps } from '~/components/mentions'
import type { LhColorPickerProps } from '~/components/color-picker'
import type { LhCountdownProps } from '~/components/countdown'
import type { LhCarouselProps } from '~/components/carousel'
import type { LhListProps } from '~/components/list'
import type { LhSearchProps } from '~/components/search'
import type { LhPullRefreshProps } from '~/components/pull-refresh'
import type { LhIndexBarGroupProps, LhIndexBarItemProps, LhIndexBarProps } from '~/components/index-bar'
import type { LhWatermarkProps } from '~/components/watermark'
import type { LhEllipsisProps } from '~/components/ellipsis'
import type { LhHighlightProps } from '~/components/highlight'
import type { LhCircleProgressProps } from '~/components/circle-progress'
import type { LhImagePreviewProps } from '~/components/image-preview'
import type { LhQrcodeProps } from '~/components/qrcode'
import type { LhSignatureProps } from '~/components/signature'
import type { LhFloatingPanelProps } from '~/components/floating-panel'
import type { LhNavbarProps, LhNavbarEmits } from '~/components/navbar'
import type {
  LhTabbarProps,
  LhTabbarEmits,
  LhTabbarItem,
} from '~/components/tabbar'
import type {
  LhActionSheetProps,
  LhActionSheetEmits,
  LhActionSheetItem,
} from '~/components/action-sheet'
import type {
  LhNoticeBarProps,
  LhNoticeBarEmits,
  LhNoticeBarMode,
} from '~/components/notice-bar'
import type { LhBarcodeProps, LhBarcodeType } from '~/components/barcode'

// Styles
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
import '@lh-ui/share/styles/list'
import '@lh-ui/share/styles/search'
import '@lh-ui/share/styles/pull-refresh'
import '@lh-ui/share/styles/text'
import '@lh-ui/share/styles/link'
import '@lh-ui/share/styles/result'
import '@lh-ui/share/styles/input-tag'
import '@lh-ui/share/styles/autocomplete'
import '@lh-ui/share/styles/mentions'
import '@lh-ui/share/styles/color-picker'
import '@lh-ui/share/styles/signature'
import '@lh-ui/share/styles/floating-panel'
import '@lh-ui/share/styles/navbar'
import '@lh-ui/share/styles/tabbar'
import '@lh-ui/share/styles/action-sheet'
import '@lh-ui/share/styles/notice-bar'
import '@lh-ui/share/styles/barcode'


/**
 * 组件列表 - 用于全量注册
 */
/**
 * 全量安装所有组件
 * @param app Vue 应用实例
 */
function install(app: App): void {
  lhComponents.forEach((component) => {
    // Wave D 的服务对象（LhMessage / LhNotification / LhLoading）自带 install：
    // 注册配套的 host / 条目组件或指令，而不是把服务函数本身注册成组件
    const installable = component as unknown as { install?: (a: App) => void }
    if (typeof installable.install === 'function') {
      installable.install(app)
    } else if (component.name) {
      app.component(component.name, component)
    }
  })
}

/**
 * @lh-ui/vue3 组件库
 *
 * 使用方式：
 *
 * 1. 全量引入
 * ```ts
 * import { createApp } from 'vue'
 * import lhUiPlus from '@lh-ui/vue3'
 * import '@lh-ui/vue3/dist/index.css'
 *
 * const app = createApp(App)
 * app.use(lhUiPlus)
 * ```
 *
 * 2. 按需引入
 * ```ts
 * import { LhButton, LhInput, LhDialog } from '@lh-ui/vue3'
 * import '@lh-ui/vue3/style/button'
 * import '@lh-ui/vue3/style/dialog'
 *
 * app.component('LhButton', LhButton)
 * app.component('LhDialog', LhDialog)
 * ```
 */
const lhUiPlus: Plugin & { version: string } = {
  install,
  version: '1.2.0',
}

// 默认导出（支持 app.use(lhUiPlus)）
export default lhUiPlus

// 命名导出（支持按需引入）
export {
  // Components
  LhButton,
  LhInput,
  LhIcon,
  LhTooltip,
  LhDialog,
  LhForm,
  LhFormItem,
  LhSelect,
  LhCheckbox,
  LhCheckboxGroup,
  LhConfigProvider,
  LhRadio,
  LhRadioGroup,
  LhSwitch,
  LhInputNumber,
  LhSlider,
  LhDatePicker,
  LhTimePicker,
  LhCascader,
  LhTag,
  LhBadge,
  LhAvatar,
  LhProgress,
  LhStatistic,
  LhDescriptions,
  LhChart,
  // Locale
  lhlocale,
  zhCN,
  enUS,
  // Composables
  useLhTheme,
  useLhPresetTheme,
  // Wave A
  LhDivider,
  LhSpace,
  LhCard,
  LhEmpty,
  LhSkeleton,
  LhSkeletonItem,
  LhAlert,
  // Wave B
  LhBreadcrumb,
  LhBreadcrumbItem,
  LhPagination,
  LhTabs,
  LhTabPane,
  LhSteps,
  LhStep,
  // Wave C
  LhPopover,
  LhPopconfirm,
  LhDrawer,
  LhDropdown,
  LhDropdownItem,
  // Wave D
  LhSpinner,
  LhMessage,
  LhNotification,
  LhLoading,
  // Wave E
  LhTimeline,
  LhTimelineItem,
  LhCollapse,
  LhCollapseItem,
  LhRate,
  LhSegmented,
  LhCalendar,
  LhAffix,
  LhBackTop,
  LhImage,
  LhImageViewer,
  LhMenu,
  LhMenuItem,
  LhSubMenu,
  LhMenuItemGroup,
  LhTable,
  LhLayout,
  LhLayoutHeader,
  LhLayoutAside,
  LhLayoutMain,
  LhLayoutFooter,
  LhRow,
  LhCol,
  LhTree,
  LhTreeSelect,
  LhTransfer,
  LhUpload,
  LhAnchor,
  LhVirtualList,
  LhText,
  LhLink,
  LhResult,
  LhInputTag,
  LhAutocomplete,
  LhMentions,
  LhColorPicker,
  LhCountdown,
  LhCarousel,
  LhList,
  LhSearch,
  LhPullRefresh,
  LhIndexBar,
  LhIndexBarGroup,
  LhIndexBarItem,
  LhWatermark,
  LhEllipsis,
  LhHighlight,
  LhCircleProgress,
  LhImagePreview,
  LhQrcode,
  LhSignature,
  LhFloatingPanel,
  LhNavbar,
  LhTabbar,
  LhActionSheet,
  LhNoticeBar,
  LhBarcode,
}

// 类型导出
export type {
  // Composables
  LhThemeType,
  // Button
  LhButtonProps,
  LhButtonType,
  LhButtonSize,
  // Input
  LhInputProps,
  LhInputType,
  LhInputSize,
  LhInputState,
  // ConfigProvider
  LhConfigProviderProps,
  LhConfigContext,
  // Icon
  LhIconProps,
  LhIconSize,
  LhIconName,
  // Tooltip
  LhTooltipProps,
  LhTooltipPlacement,
  LhTooltipTrigger,
  LhTooltipEffect,
  // Dialog
  LhDialogProps,
  LhDialogEmits,
  // Form
  LhFormItemProps,
  LhFormProps,
  LhFormRule,
  // Select
  LhSelectOption,
  LhSelectProps,
  LhSelectSize,
  // Checkbox
  LhCheckboxProps,
  LhCheckboxGroupProps,
  LhCheckboxSize,
  // Radio
  LhRadioProps,
  LhRadioGroupProps,
  LhRadioSize,
  // Switch
  LhSwitchProps,
  LhSwitchSize,
  // InputNumber
  LhInputNumberProps,
  LhInputNumberSize,
  // Slider
  LhSliderProps,
  LhSliderSize,
  // DatePicker
  LhDatePickerProps,
  // TimePicker
  LhTimePickerProps,
  // Cascader
  LhCascaderProps,
  // Tag
  LhTagProps,
  LhTagSize,
  // Badge
  LhBadgeProps,
  LhBadgeSize,
  // Avatar
  LhAvatarProps,
  LhAvatarSize,
  LhAvatarShape,
  // Progress
  LhProgressProps,
  LhProgressStatus,
  LhProgressType,
  // Statistic
  LhStatisticProps,
  // Descriptions
  LhDescriptionsProps,
  LhDescriptionsItem,
  // Chart
  LhChartProps,
  // Wave A
  LhDividerProps,
  LhSpaceProps,
  LhCardProps,
  LhEmptyProps,
  LhSkeletonProps,
  LhSkeletonItemProps,
  LhAlertProps,
  // Wave B
  LhBreadcrumbProps,
  LhBreadcrumbItemProps,
  LhPaginationProps,
  LhTabsProps,
  LhTabPaneProps,
  LhStepsProps,
  LhStepProps,
  // Wave C
  LhPopoverProps,
  LhPopoverPlacement,
  LhPopoverTrigger,
  LhPopconfirmProps,
  LhPopconfirmType,
  LhPopconfirmPlacement,
  LhDrawerProps,
  LhDrawerDirection,
  LhDropdownProps,
  LhDropdownItemProps,
  LhDropdownPlacement,
  LhDropdownTrigger,
  // Wave D
  LhSpinnerProps,
  LhMessageOptions,
  LhMessageHandle,
  LhMessageProps,
  LhMessageType,
  LhNotificationOptions,
  LhNotificationHandle,
  LhNotificationProps,
  LhNotificationPosition,
  LhNotificationType,
  LhLoadingOptions,
  LhLoadingHandle,
  // Wave E
  LhTimelineProps,
  LhTimelineItemProps,
  LhCollapseProps,
  LhCollapseItemProps,
  LhRateProps,
  LhSegmentedProps,
  LhCalendarProps,
  LhAffixProps,
  LhBackTopProps,
  LhImageProps,
  LhImageViewerProps,
  LhMenuProps,
  LhMenuItemProps,
  LhSubMenuProps,
  LhMenuItemGroupProps,
  LhTableProps,
  LhLayoutProps,
  LhLayoutSectionProps,
  LhLayoutAsideProps,
  LhRowProps,
  LhColProps,
  LhTreeProps,
  LhTreeSelectProps,
  LhTransferProps,
  LhUploadProps,
  LhAnchorProps,
  LhVirtualListProps,
  LhTextProps,
  LhLinkProps,
  LhResultProps,
  LhInputTagProps,
  LhAutocompleteProps,
  LhMentionsProps,
  LhColorPickerProps,
  LhCountdownProps,
  LhCarouselProps,
  LhListProps,
  LhSearchProps,
  LhPullRefreshProps,
  LhIndexBarProps,
  LhIndexBarGroupProps,
  LhIndexBarItemProps,
  LhWatermarkProps,
  LhEllipsisProps,
  LhHighlightProps,
  LhCircleProgressProps,
  LhImagePreviewProps,
  LhQrcodeProps,
  LhSignatureProps,
  LhFloatingPanelProps,
  LhNavbarProps,
  LhNavbarEmits,
  LhTabbarProps,
  LhTabbarEmits,
  LhTabbarItem,
  LhActionSheetProps,
  LhActionSheetEmits,
  LhActionSheetItem,
  LhNoticeBarProps,
  LhNoticeBarEmits,
  LhNoticeBarMode,
  LhBarcodeProps,
  LhBarcodeType,
  // Locale
  LhLocalePath,
}
