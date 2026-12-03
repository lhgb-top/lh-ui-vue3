import { computed } from 'vue'
import {
  barcodeToSvgPath,
  countBarcodeDarkModules,
  encodeBarcode,
  LH_BARCODE_DEFAULTS,
} from '@lh-ui/share/core/barcode'
import type { LhBarcodeEncodeResult } from '@lh-ui/share/core/barcode'
import { lhlocale } from '~/locale'
import type { LhBarcodeProps } from './types'

/**
 * 单模块渲染宽度（px）：模块位坐标按 1 单位绘制，SVG viewBox 横向 1 单位 = 2px。
 * 与 qrcode 的「viewBox 跟随模块数等比缩放」口径一致，仅条码按条形比例横向放大。
 */
const LH_BARCODE_MODULE_WIDTH = 2

/**
 * Barcode Composable
 *
 * 编码全部委托 core 纯函数；本层只做 try/catch 降级、SVG path 串与
 * 无障碍标签换算（渲染形态对齐 qrcode 组件）。
 */
export function useLhBarcode(props: LhBarcodeProps) {
  // 依赖响应式版本号：切换语言时触发重渲染
  const t = (path: string, fallback?: string) => {
    void lhlocale.version.value
    return lhlocale.t(path, fallback)
  }

  /**
   * 编码结果经 computed 派生；空 value 与校验失败异常降级为空态（不渲染 svg），
   * 绝不让编码错误冒泡到渲染层（与 qrcode 同口径）
   */
  const result = computed<LhBarcodeEncodeResult | null>(() => {
    if (!props.value) return null
    try {
      return encodeBarcode(props.value, {
        type: props.type ?? LH_BARCODE_DEFAULTS.type,
        margin: props.margin ?? LH_BARCODE_DEFAULTS.margin,
      })
    } catch (err) {
      console.warn('lh-barcode: 条形码编码失败，降级为空态', err)
      return null
    }
  })

  /** 模块总数（含静区），viewBox 横向单位数 */
  const modules = computed(() => result.value?.modules ?? 0)
  /** 深色模块数（白底对比校验用，供测试断言） */
  const darkModules = computed(() =>
    result.value ? countBarcodeDarkModules(result.value) : 0,
  )
  /** 条模块 path 串（每条一个 M x 0 h 1 v 1 h -1 z） */
  const path = computed(() => (result.value ? barcodeToSvgPath(result.value) : ''))
  /** 可读文字（EAN13 为 13 位数字；CODE128 为原文） */
  const text = computed(() => result.value?.text ?? '')

  const svgWidth = computed(() => modules.value * LH_BARCODE_MODULE_WIDTH)

  const ariaLabel = computed(() => props.label ?? t('ariaLabels.barcode', '条形码'))

  return {
    result,
    modules,
    darkModules,
    path,
    text,
    svgWidth,
    ariaLabel,
  }
}
