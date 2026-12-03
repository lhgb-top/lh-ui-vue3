import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  canCloseActionSheet,
  getActionSheetAria,
  getActionSheetClassNames,
  getActionSheetItemClassNames,
  groupActionSheetItems,
  isActionSheetItemEnabled,
  normalizeActionSheetItems,
  resolveActionSheetProps,
  showActionSheetCancel,
} from '@lh-ui/share/core/action-sheet'
import type { LhActionSheetItem } from '@lh-ui/share/core/action-sheet'
import {
  isEscapeKey,
  lockScrollTarget,
  sxToStyle,
  unlockScrollTarget,
} from '@lh-ui/share/core/shared'
import { useLhFocusTrap, useLhOverlayStack } from '~/composables'
import { lhlocale } from '~/locale'
import type { LhActionSheetProps } from './types'

/** 分组视图：带全局起始下标，供模板渲染组间分隔线并保留 select 的全序下标 */
export interface LhActionSheetGroupView {
  items: LhActionSheetItem[]
  /** 该组首项在全序 items 中的下标 */
  start: number
}

/**
 * ActionSheet Composable
 *
 * 显隐与弹层栈复用本仓 overlay 体系（同 dialog）：打开时入栈 + 锁滚动 +
 * 焦点圈，Esc 只关栈顶；分组 / 禁用 / 遮罩关闭判定全部委托 core 纯函数。
 */
export function useLhActionSheet(
  props: LhActionSheetProps,
  emit: (event: string, ...args: any[]) => void,
) {
  const panelRef = ref<HTMLElement | null>(null)
  /** 是否挂载（v-if） */
  const isVisible = ref(props.modelValue ?? false)
  /** --visible 修饰：挂载后下一帧再置 true，走进场位移动画 */
  const animated = ref(false)

  const overlay = useLhOverlayStack()
  const { trap, release } = useLhFocusTrap()

  // 依赖响应式版本号：切换语言时触发重渲染
  const t = (path: string, fallback?: string) => {
    void lhlocale.version.value
    return lhlocale.t(path, fallback)
  }

  const resolved = computed(() => resolveActionSheetProps(props))
  const items = computed(() => normalizeActionSheetItems(props.items))

  /** 分组视图（相邻同 group 划组；全局下标连续） */
  const groups = computed<LhActionSheetGroupView[]>(() => {
    const views: LhActionSheetGroupView[] = []
    let start = 0
    for (const group of groupActionSheetItems(items.value)) {
      views.push({ items: group, start })
      start += group.length
    }
    return views
  })

  const rootClassNames = computed(() =>
    getActionSheetClassNames({
      visible: animated.value,
      safeAreaInsetBottom: resolved.value.safeAreaInsetBottom,
    }),
  )

  const rootStyle = computed(() => sxToStyle(props.sx ?? {}))

  const ariaLabel = computed(() => getActionSheetAria(props.title))

  /** 取消按钮渲染（显式空串隐藏） */
  const showCancel = computed(() => showActionSheetCancel(props.cancelText))
  /** 取消按钮文案：显式优先，否则取 locales 的「取消」 */
  const cancelLabel = computed(() => props.cancelText || t('ariaLabels.cancel', '取消'))

  // 同步外部 modelValue（与 dialog 同口径）
  watch(
    () => props.modelValue,
    (val) => {
      if (val === undefined) return
      if (val && !isVisible.value) {
        open()
      } else if (!val && isVisible.value) {
        close()
      }
    },
  )

  /** 打开：入栈 → 锁滚动 → 下一帧进场动画 + 焦点圈 */
  function open() {
    isVisible.value = true
    overlay.register()
    lockScroll()
    nextTick(() => {
      animated.value = true
      trap(panelRef.value)
    })
  }

  /** 关闭：立即卸载（样式表的进场动画服务于打开态；关闭直接卸载，行为确定性优先） */
  function close() {
    if (!isVisible.value) return
    isVisible.value = false
    animated.value = false
    overlay.unregister()
    emit('update:modelValue', false)
    unlockScroll()
    release()
  }

  function handleMaskClick() {
    if (canCloseActionSheet(resolved.value, 'maskClick')) close()
  }

  function handleKeyDown(e: KeyboardEvent) {
    // 多弹层叠加时只有栈顶响应（与 dialog / drawer 同一打开顺序栈）
    if (!isVisible.value || !overlay.isTopmost()) return
    if (isEscapeKey(e) && canCloseActionSheet(resolved.value, 'escape')) {
      close()
    }
  }

  /** 点击动作项：禁用项不抛 select 也不关闭（core 判定） */
  function handleItemClick(item: LhActionSheetItem, index: number) {
    if (!isActionSheetItemEnabled(item)) return
    emit('select', item, index)
    close()
  }

  function handleCancel() {
    emit('cancel')
    close()
  }

  /** 项级类名（--disabled / --danger 修饰） */
  function itemClassNames(item: LhActionSheetItem): string[] {
    return getActionSheetItemClassNames(item)
  }

  /** 自定义文字色：非 danger 的色值落到行内样式（danger 走类名令牌） */
  function itemStyle(item: LhActionSheetItem): Record<string, string> | undefined {
    return item.color && item.color !== 'danger' ? { color: item.color } : undefined
  }

  function lockScroll() {
    if (typeof document !== 'undefined') lockScrollTarget(document.body)
  }

  function unlockScroll() {
    if (typeof document !== 'undefined') unlockScrollTarget(document.body)
  }

  onMounted(() => {
    document.addEventListener('keydown', handleKeyDown)
    if (isVisible.value) {
      // 初始 modelValue=true：watch 不会触发，补栈注册与滚动锁（对齐 dialog）
      overlay.register()
      lockScroll()
      nextTick(() => {
        animated.value = true
        trap(panelRef.value)
      })
    }
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeyDown)
    unlockScroll()
  })

  return {
    panelRef,
    isVisible,
    groups,
    rootClassNames,
    rootStyle,
    ariaLabel,
    showCancel,
    cancelLabel,
    handleMaskClick,
    handleItemClick,
    handleCancel,
    itemClassNames,
    itemStyle,
    close,
  }
}
