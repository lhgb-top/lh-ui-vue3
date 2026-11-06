import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { lhlocale, zhCN } from '~/locale'

const __dirname = dirname(fileURLToPath(import.meta.url))
/**
 * 本仓使用的 locale 键门禁：兄弟仓脚本（家族布局下存在；CI 单仓 clone 时不存在则跳过，
 * 与 local-share-alias 的存在性守卫同口径）。
 * 门禁规则：源码里 t()/tm() 字面量键 ⊆ share zh-CN 叶子键——S-23 类漏键的
 * 根本防线（漏键会让非中文语言回退中文 fallback）。
 *
 * 加载方式：createRequire 直接 require 兄弟仓 .mjs。必须绕开 vite 模块图——
 * vite 会把仓外绝对路径改写成 `/id/D:\...` 外部 id（fs.allow 也救不回），
 * vitest 的运行时 import 解析器同样拒收 file:// URL。
 */
const SHARE_SCRIPT = join(__dirname, '../../../lh-ui-share/scripts/collect-used-locale-keys.mjs')

/** 经 createRequire 加载门禁脚本（Node 22.12+ 的 require(esm) 能力，纯 node 执行不经 vite） */
function loadLocaleGate() {
  const req = createRequire(import.meta.url)
  return req(SHARE_SCRIPT) as {
    collectUsedLocaleKeys: (options: { sourceDir: string | string[] }) => string[]
    collectLocaleLeafKeys: (localePack: Record<string, unknown>) => Set<string>
    findMissingKeys: (usedKeys: string[], leaves: Set<string>) => string[]
  }
}

describe('lhlocale', () => {
  // 回归：`const t = lhlocale.t` 解构使用时不得丢失 this（Cascader 曾因此崩溃）
  it('t() works when detached from the instance', () => {
    const t = lhlocale.t
    expect(t('cascader.noMatch')).toBe('无匹配数据')
    expect(t('input.placeholder')).toBe('请输入')
  })

  it('falls back to path when translation is missing', () => {
    expect(lhlocale.t('not.a.key')).toBe('not.a.key')
    expect(lhlocale.t('not.a.key', '兜底')).toBe('兜底')
  })

  it('setLocale switches messages and t() reads the new pack', () => {
    lhlocale.setLocale('en-US')
    expect(lhlocale.t('cascader.noMatch')).toBe('No matching data')
    // 还原默认语言，避免影响其他用例
    lhlocale.setLocale('zh-CN')
    expect(lhlocale.t('cascader.noMatch')).toBe('无匹配数据')
  })

  it('use() registers a custom locale pack', () => {
    lhlocale.use({ locale: 'zh-CN', messages: zhCN })
    expect(lhlocale.t('cascader.placeholder')).toBe('请选择')
  })

  it('exposes reactive version counter for consumers', () => {
    const before = lhlocale.version.value
    lhlocale.setLocale('zh-CN')
    expect(lhlocale.version.value).toBeGreaterThan(before)
  })
})

describe('locale 使用键门禁', () => {
  // 本仓源码在 src + packages 两处（packages/components 为组件真源）
  it.skipIf(!existsSync(SHARE_SCRIPT))(
    '本仓 t()/tm() 字面量键都在 share zh-CN 语言包内（防漏键回退中文）',
    () => {
      const { collectUsedLocaleKeys, collectLocaleLeafKeys, findMissingKeys } = loadLocaleGate()
      const used = collectUsedLocaleKeys({
        sourceDir: [join(__dirname, '../../src'), join(__dirname, '../../../packages')],
      })
      const leaves = collectLocaleLeafKeys(zhCN)
      const missing = findMissingKeys(used, leaves)
      expect(missing).toEqual([])
    },
  )
})
