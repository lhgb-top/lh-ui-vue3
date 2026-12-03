export interface LhImagePreviewProps {
  /** 图片地址列表（空值自动过滤） */
  images?: string[]
  /** 当前下标（受控；-1 或不传 = 关闭） */
  modelValue?: number
  /** 循环翻页（默认 true） */
  loop?: boolean
  /** 展示下标指示（默认 true） */
  showIndex?: boolean
  /** 滑动动画时长 ms（默认 300） */
  swipeDuration?: number
  /** 点击遮罩关闭（默认 true） */
  closeOnPressOverlay?: boolean
  /** 桌面端展示关闭按钮（默认 true） */
  showClose?: boolean
  /** 缩放下限（默认 1） */
  minZoom?: number
  /** 缩放上限（默认 3） */
  maxZoom?: number
  /** 无障碍可达名称（默认「图片预览 第 i / N 张」） */
  label?: string
}
