import { defineConfig, loadEnv, type LocaleSpecificConfig } from 'vitepress'
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createLocalShareAliases } from '../../scripts/local-share-alias.mjs'
import {
  LH_THEME_PRESETS,
  buildPresetStyleText,
  LH_PRESET_THEME_STYLE_ID,
} from '@lh-ui/share/theme'
import { COMPONENT_GROUPS } from './data/component-labels'
import { beianCopyright } from './beian'

// 部署 base：单一数据源 / deployment base — single source of truth.
//
// 显式 loadEnv 是必需的：Vite 内置的 env 加载发生在用户 config 求值之后，
// 直接读 process.env.DOCS_BASE 在生产构建时拿不到 .env.production 的值
// （行内环境变量虽然生效，但在 Windows Git Bash 中会被 MSYS 做路径转换）。
// 部署路径改 docs/.env.production，临时覆盖仍可用行内变量。
//
// Explicit loadEnv is required: Vite loads env *after* evaluating the user
// config, so process.env.DOCS_BASE would miss .env.production values at build
// time (and inline vars get path-mangled by MSYS on Windows Git Bash).
// Change docs/.env.production to redeploy; inline vars still override.
const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development'
const env = loadEnv(mode, resolve(__dirname, '..'), 'DOCS_')

const base = env.DOCS_BASE || '/'
const hostname = (env.DOCS_HOSTNAME || 'https://www.lhgb.top').replace(/\/$/, '')

// 站点规范 URL：站点首页完整地址（含 base 前缀，若有）
const siteUrl = hostname + base

// 防闪烁：构建期把「预设名 → 样式文本」序列化为 JSON，供 head 同步脚本读取。
// 与 useLhPresetTheme 共用同一个 <style id="lh-preset-theme"> 元素（同一机制、同一特异性），
// 不能写 documentElement 内联 style——内联特异性 1,0,0,0 恒压样式表，
// 会导致运行时切换预设只改了样式表、页面仍读旧内联值（必须刷新才生效），
// 且会压过 var-dark.scss 的整段暗色变量。
const PRESET_STYLE_JSON = JSON.stringify(
  Object.fromEntries(LH_THEME_PRESETS.map((p) => [p.name, buildPresetStyleText(p.vars)])),
)

const PRESET_FOUC_SCRIPT = `
(function () {
  try {
    var presets = ${PRESET_STYLE_JSON}
    var saved = localStorage.getItem('lh-docs-preset')
    var text = saved && presets[saved] ? presets[saved] : presets['cerblue']
    var styleEl = document.getElementById('${LH_PRESET_THEME_STYLE_ID}')
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = '${LH_PRESET_THEME_STYLE_ID}'
    }
    styleEl.textContent = text
    document.head.appendChild(styleEl)
  } catch (e) { /* SSR 或 localStorage 不可用时静默失败 */ }
})()
`.trim()

// ── locale 清单 ──────────────────────────────────────────────
// key  = URL 前缀与 docs/ 下的内容目录名（root 除外，root 是中文真源）
// lang = <html lang> 值，同时是 @lh-ui/share 语言包注册键（theme/index.ts 据此切换组件文案）
// label= 语言切换器的显示名（一律用各语言的自称）
// dir  = 仅 ar 填 'rtl'，由 VitePress 注入 <html dir="rtl">
//
// 新增语言：在此加一行 + 把所有 labels 结构补齐该 lang + 建 docs/<key>/ 内容目录
const LOCALES = [
  { key: 'root', lang: 'zh-CN', label: '简体中文' },
  { key: 'en', lang: 'en-US', label: 'English' },
  { key: 'zh-TW', lang: 'zh-TW', label: '繁體中文' },
  { key: 'ja', lang: 'ja-JP', label: '日本語' },
  { key: 'ko', lang: 'ko-KR', label: '한국어' },
  { key: 'es', lang: 'es', label: 'Español' },
  { key: 'ar', lang: 'ar', label: 'العربية', dir: 'rtl' },
  { key: 'fr', lang: 'fr-FR', label: 'Français' },
  { key: 'ru', lang: 'ru', label: 'Русский' },
] as const

type Lang = (typeof LOCALES)[number]['lang']

// ── locale 页面清单（构建期扫描）──────────────────────────────────────────
// VitePress 语言菜单按「当前页路径 + 目标 locale 前缀」纯字符串拼接生成链接，
// 不校验目标页是否存在（vitepress/client composables/langs.js）；译本缺页时
// 语言切换会落到 404（线上再被 nginx try_files 兜底成中文首页）。此处把每语言
// 实际存在的页面收集起来，供三处门禁查询：侧栏条目 / nav 入口 / 主题语言切换回退。
//
// 每次 VitePress 加载 config（dev 启动 / build / config HMR）时重新生成
// docs/.vitepress/theme/locale-pages.ts，由 theme 静态导入；该文件是生成物
// （.gitignore），新增译本 md 后重启 docs:dev 或重跑 docs:build 即自动更新。
const NON_CONTENT_DIRS = new Set([
  '.vitepress',
  'public',
  '.beian',
  'node_modules',
  ...LOCALES.map((l) => l.key).filter((k) => k !== 'root'),
])

function collectPages(dir: string): string[] {
  const out: string[] = []
  const walk = (d: string, rel: string) => {
    for (const name of readdirSync(d)) {
      if (name.startsWith('.')) continue
      const full = resolve(d, name)
      if (statSync(full).isDirectory()) {
        if (NON_CONTENT_DIRS.has(name)) continue
        walk(full, rel ? `${rel}/${name}` : name)
      } else if (name.endsWith('.md')) {
        const slug = name.slice(0, -3)
        const path = rel ? `${rel}/${slug}` : slug
        // index.md 是目录首页，映射为空串（locale 根路径）
        out.push(path === 'index' ? '' : path)
      }
    }
  }
  walk(dir, '')
  return out
}

function generateLocalePages(): Record<string, string[]> {
  const map: Record<string, string[]> = { root: collectPages(resolve(__dirname, '..')) }
  for (const l of LOCALES) {
    if (l.key === 'root') continue
    const dir = resolve(__dirname, '..', l.key)
    if (existsSync(dir)) map[l.key] = collectPages(dir)
  }
  const header = `/* =====================================================================================
 * 本文件由 docs/.vitepress/config.ts 自动生成（locale 页面清单），请勿手改。
 * 新增 / 删除译本 md 后重启 docs:dev 或重跑 docs:build 即自动更新。
 * 用途：侧栏条目门禁 / nav 入口门禁 / 主题语言切换回退（缺译本时回退到该语言首页）。
 * ===================================================================================== */`
  try {
    writeFileSync(
      resolve(__dirname, 'theme', 'locale-pages.ts'),
      `${header}\nexport const LOCALE_PAGES: Record<string, string[]> = ${JSON.stringify(map, null, 2)}\n`,
    )
  } catch {
    /* 只读环境（CI）静默失败：清单仍可内存使用，仅 theme 导入文件缺失 */
  }
  return map
}

const LOCALE_PAGES = generateLocalePages()

function pageExists(key: string, rel: string): boolean {
  return (LOCALE_PAGES[key] ?? []).includes(rel)
}

/** 按 entries 声明顺序找首个在该语言存在的页面 slug（跨多组平铺），全缺失时返回 null */
function firstExistingSlug(
  key: string,
  section: string,
  orderedSlugs: string[],
): string | null {
  for (const slug of orderedSlugs) {
    if (pageExists(key, `${section}/${slug}`)) return slug
  }
  return null
}

/** guideGroups 与 componentGroups 声明顺序的全部 slug（跨组平铺） */
function allGroupSlugs(groups: Group[]): string[] {
  return groups.flatMap((g) => g.items.map((item) => item.slug))
}


// ── UI 文案（每语言一份，术语按 docs/i18n/glossary.md 术语表）──────────────
const UI = {
  nav: {
    guide: { 'zh-CN': '指南', 'en-US': 'Guide', 'zh-TW': '指南', 'ja-JP': 'ガイド', 'ko-KR': '가이드', es: 'Guía', ar: 'دليل', 'fr-FR': 'Guide', ru: 'Руководство' },
    components: { 'zh-CN': '组件', 'en-US': 'Components', 'zh-TW': '元件', 'ja-JP': 'コンポーネント', 'ko-KR': '컴포넌트', es: 'Componentes', ar: 'المكوّنات', 'fr-FR': 'Composants', ru: 'Компоненты' },
  },
  outline: {
    'zh-CN': '本页目录',
    'en-US': 'On this page',
    'zh-TW': '本頁目錄',
    'ja-JP': 'このページの内容',
    'ko-KR': '이 페이지 목차',
    es: 'En esta página',
    ar: 'في هذه الصفحة',
    'fr-FR': 'Sur cette page',
    ru: 'Содержание страницы',
  },
  prev: {
    'zh-CN': '上一页',
    'en-US': 'Previous',
    'zh-TW': '上一頁',
    'ja-JP': '前へ',
    'ko-KR': '이전 페이지',
    es: 'Anterior',
    ar: 'السابق',
    'fr-FR': 'Précédent',
    ru: 'Назад',
  },
  next: {
    'zh-CN': '下一页',
    'en-US': 'Next',
    'zh-TW': '下一頁',
    'ja-JP': '次へ',
    'ko-KR': '다음 페이지',
    es: 'Siguiente',
    ar: 'التالي',
    'fr-FR': 'Suivant',
    ru: 'Далее',
  },
  lastUpdated: {
    'zh-CN': '最后更新于',
    'en-US': 'Last updated',
    'zh-TW': '最後更新於',
    'ja-JP': '最終更新',
    'ko-KR': '최근 업데이트',
    es: 'Última actualización',
    ar: 'آخر تحديث',
    'fr-FR': 'Dernière mise à jour',
    ru: 'Последнее обновление',
  },
  returnToTop: {
    'zh-CN': '回到顶部',
    'en-US': 'Return to top',
    'zh-TW': '回到頂部',
    'ja-JP': '上に戻る',
    'ko-KR': '맨 위로',
    es: 'Volver arriba',
    ar: 'العودة للأعلى',
    'fr-FR': 'Retour en haut',
    ru: 'Наверх',
  },
  menu: {
    'zh-CN': '菜单',
    'en-US': 'Menu',
    'zh-TW': '選單',
    'ja-JP': 'メニュー',
    'ko-KR': '메뉴',
    es: 'Menú',
    ar: 'القائمة',
    'fr-FR': 'Menu',
    ru: 'Меню',
  },
  theme: {
    'zh-CN': '主题',
    'en-US': 'Theme',
    'zh-TW': '主題',
    'ja-JP': 'テーマ',
    'ko-KR': '테마',
    es: 'Tema',
    ar: 'السمة',
    'fr-FR': 'Thème',
    ru: 'Тема',
  },
  toLight: {
    'zh-CN': '切换到浅色模式',
    'en-US': 'Switch to light mode',
    'zh-TW': '切換到淺色模式',
    'ja-JP': 'ライトモードに切り替え',
    'ko-KR': '라이트 모드로 전환',
    es: 'Cambiar a modo claro',
    ar: 'التبديل إلى الوضع الفاتح',
    'fr-FR': 'Passer en mode clair',
    ru: 'Переключить на светлую тему',
  },
  toDark: {
    'zh-CN': '切换到深色模式',
    'en-US': 'Switch to dark mode',
    'zh-TW': '切換到深色模式',
    'ja-JP': 'ダークモードに切り替え',
    'ko-KR': '다크 모드로 전환',
    es: 'Cambiar a modo oscuro',
    ar: 'التبديل إلى الوضع الداكن',
    'fr-FR': 'Passer en mode sombre',
    ru: 'Переключить на тёмную тему',
  },
  // 品牌口号「以国风之美，筑代码之基」九语言固定译法（术语表登记）
  footerMessage: {
    'zh-CN': '以国风之美，筑代码之基',
    'en-US': 'Beauty of tradition, foundation of code',
    'zh-TW': '以國風之美，築代碼之基',
    'ja-JP': '国風の美で、コードの基を築く',
    'ko-KR': '국풍의 아름다움으로 코드의 토대를 세웁니다',
    es: 'La belleza de la tradición, el cimiento del código',
    ar: 'جمال التقاليد، أساس الكود',
    'fr-FR': 'La beauté de la tradition, la fondation du code',
    ru: 'Красота традиций — основа кода',
  },
  description: {
    'zh-CN': '企业级 Vue 3 国风组件库',
    'en-US': 'Enterprise-grade Vue 3 Component Library',
    'zh-TW': '企業級 Vue 3 國風元件庫',
    'ja-JP': 'エンタープライズ級 Vue 3 国風コンポーネントライブラリ',
    'ko-KR': '엔터프라이즈급 Vue 3 국풍 컴포넌트 라이브러리',
    es: 'Biblioteca empresarial de componentes Vue 3 con estética tradicional china',
    ar: 'مكتبة مكوّنات Vue 3 للمؤسسات بجماليات صينية تقليدية',
    'fr-FR': "Bibliothèque d'entreprise de composants Vue 3 aux esthétiques traditionnelles chinoises",
    ru: 'Корпоративная библиотека компонентов Vue 3 в традиционном китайском стиле',
  },
  // 站点标题（SEO <title> 用描述性文案，利于搜索「lh ui」「国风组件库」等；导航栏短品牌名
  // 走 themeConfig.siteTitle）。文案与 docs/部署/seo-meta.json 保持一致
  siteTitle: {
    'zh-CN': 'lh-ui-plus · 企业级 Vue 3 国风组件库',
    'en-US': 'lh-ui-plus · Enterprise Vue 3 Chinese-style UI Library',
    'zh-TW': 'lh-ui-plus · 企業級 Vue 3 國風元件庫',
    'ja-JP': 'lh-ui-plus · エンタープライズ級 Vue 3 国風コンポーネントライブラリ',
    'ko-KR': 'lh-ui-plus · 엔터프라이즈급 Vue 3 국풍 컴포넌트 라이브러리',
    es: 'lh-ui-plus · Biblioteca de componentes Vue 3 con estética tradicional china',
    ar: 'lh-ui-plus · مكتبة مكوّنات Vue 3 للمؤسسات بجماليات صينية تقليدية',
    'fr-FR': "lh-ui-plus · Bibliothèque de composants Vue 3 aux esthétiques traditionnelles chinoises",
    ru: 'lh-ui-plus · Корпоративная библиотека компонентов Vue 3 в традиционном китайском стиле',
  },
}

// ── 数据驱动侧边栏：新增组件只需在此加一条 ─────────────────────
// labels 按 LOCALES 的 lang 一一填写；slug 决定所有语言下的 URL（不译）
type Labels = Record<Lang, string>
type Entry = { slug: string; labels: Labels }
type Group = { labels: Labels; items: Entry[] }

const guideGroups: Group[] = [
  {
    labels: {
      'zh-CN': '指南', 'en-US': 'Guide', 'zh-TW': '指南', 'ja-JP': 'ガイド', 'ko-KR': '가이드', es: 'Guía', ar: 'دليل', 'fr-FR': 'Guide', ru: 'Руководство',
    },
    items: [
      { slug: 'installation', labels: { 'zh-CN': '安装', 'en-US': 'Installation', 'zh-TW': '安裝', 'ja-JP': 'インストール', 'ko-KR': '설치', es: 'Instalación', ar: 'التثبيت', 'fr-FR': 'Installation', ru: 'Установка' } },
      { slug: 'getting-started', labels: { 'zh-CN': '快速开始', 'en-US': 'Getting Started', 'zh-TW': '快速開始', 'ja-JP': 'クイックスタート', 'ko-KR': '빠른 시작', es: 'Inicio rápido', ar: 'البدء السريع', 'fr-FR': 'Démarrage rapide', ru: 'Быстрый старт' } },
      { slug: 'theme-customization', labels: { 'zh-CN': '主题定制', 'en-US': 'Theme Customization', 'zh-TW': '主題定制', 'ja-JP': 'テーマカスタマイズ', 'ko-KR': '테마 사용자 정의', es: 'Personalización de temas', ar: 'تخصيص السمات', 'fr-FR': 'Personnalisation du thème', ru: 'Настройка темы' } },
      { slug: 'theme-studio', labels: { 'zh-CN': '主题定制台', 'en-US': 'Theme Studio', 'zh-TW': '主題定制台', 'ja-JP': 'テーマスタジオ', 'ko-KR': '테마 스튜디오', es: 'Estudio de temas', ar: 'استوديو السمات', 'fr-FR': 'Studio de thèmes', ru: 'Студия тем' } },
      { slug: 'themes', labels: { 'zh-CN': '预设主题', 'en-US': 'Theme Presets', 'zh-TW': '預設主題', 'ja-JP': 'プリセットテーマ', 'ko-KR': '사전 정의된 테마', es: 'Temas predefinidos', ar: 'السمات المعدة مسبقًا', 'fr-FR': 'Thèmes prédéfinis', ru: 'Предустановленные темы' } },
      { slug: 'theme-patterns', labels: { 'zh-CN': '花纹背景系统', 'en-US': 'Pattern Background', 'zh-TW': '花紋背景系統', 'ja-JP': '紋様背景システム', 'ko-KR': '문양 배경 시스템', es: 'Sistema de fondos con patrones', ar: 'نظام خلفيات الأنماط', 'fr-FR': 'Système de fonds à motifs', ru: 'Система узорных фонов' } },
      { slug: 'i18n', labels: { 'zh-CN': '国际化', 'en-US': 'Internationalization', 'zh-TW': '國際化', 'ja-JP': '国際化', 'ko-KR': '국제화', es: 'Internacionalización', ar: 'التدويل', 'fr-FR': 'Internationalisation', ru: 'Локализация' } },
    ],
  },
  {
    labels: {
      'zh-CN': '更多', 'en-US': 'More', 'zh-TW': '更多', 'ja-JP': 'その他', 'ko-KR': '더 보기', es: 'Más', ar: 'المزيد', 'fr-FR': 'Plus', ru: 'Ещё',
    },
    items: [
      { slug: 'design-philosophy', labels: { 'zh-CN': '设计理念', 'en-US': 'Design Philosophy', 'zh-TW': '設計理念', 'ja-JP': 'デザイン理念', 'ko-KR': '디자인 철학', es: 'Filosofía de diseño', ar: 'فلسفة التصميم', 'fr-FR': 'Philosophie de conception', ru: 'Философия дизайна' } },
      { slug: 'comparison', labels: { 'zh-CN': '组件库对比', 'en-US': 'Comparison', 'zh-TW': '元件庫對比', 'ja-JP': 'コンポーネントライブラリ比較', 'ko-KR': '컴포넌트 라이브러리 비교', es: 'Comparación', ar: 'المقارنة', 'fr-FR': 'Comparaison', ru: 'Сравнение' } },
      { slug: 'migration', labels: { 'zh-CN': '迁移指南', 'en-US': 'Migration Guide', 'zh-TW': '遷移指南', 'ja-JP': '移行ガイド', 'ko-KR': '마이그레이션 가이드', es: 'Guía de migración', ar: 'دليل الترحيل', 'fr-FR': 'Guide de migration', ru: 'Руководство по миграции' } },
      { slug: 'accessibility', labels: { 'zh-CN': '无障碍访问', 'en-US': 'Accessibility', 'zh-TW': '無障礙存取', 'ja-JP': 'アクセシビリティ', 'ko-KR': '접근성', es: 'Accesibilidad', ar: 'إتاحة الوصول', 'fr-FR': 'Accessibilité', ru: 'Доступность' } },
      { slug: 'faq', labels: { 'zh-CN': '常见问题', 'en-US': 'FAQ', 'zh-TW': '常見問題', 'ja-JP': 'よくある質問', 'ko-KR': '자주 묻는 질문', es: 'Preguntas frecuentes', ar: 'الأسئلة الشائعة', 'fr-FR': 'FAQ', ru: 'Частые вопросы' } },
      { slug: 'contributing', labels: { 'zh-CN': '贡献指南', 'en-US': 'Contributing', 'zh-TW': '貢獻指南', 'ja-JP': 'コントリビューション', 'ko-KR': '기여 가이드', es: 'Contribución', ar: 'المساهمة', 'fr-FR': 'Contribution', ru: 'Участие' } },
      { slug: 'publishing', labels: { 'zh-CN': '发布指南', 'en-US': 'Publishing', 'zh-TW': '發佈指南', 'ja-JP': 'リリースガイド', 'ko-KR': '배포 가이드', es: 'Publicación', ar: 'النشر', 'fr-FR': 'Publication', ru: 'Публикация' } },
      { slug: 'changelog', labels: { 'zh-CN': '更新日志', 'en-US': 'Changelog', 'zh-TW': '更新日誌', 'ja-JP': '更新履歴', 'ko-KR': '변경 이력', es: 'Registro de cambios', ar: 'سجل التغييرات', 'fr-FR': 'Journal des modifications', ru: 'Журнал изменений' } },
    ],
  },
]

// 组件分组数据（标签 + slug + name）已抽到 data/component-labels.ts，
// 与首页组件总览共享同一数据源；指南分组只在侧边栏出现，仍留在此文件
const componentGroups = COMPONENT_GROUPS
// 条目级内容门禁：译本目录缺该页时隐藏侧栏条目（页面本就 404），
// 避免侧栏出现坏链；整组为空时隐藏该组。译本补齐后自动恢复（2026-11-30）。
function buildSidebar(
  prefix: string,
  entries: (Group | Entry)[],
  lang: Lang,
  key: string,
  section: string,
) {
  return entries
    .map((group) => {
      if ('items' in group) {
        const kept = group.items.filter((item) => pageExists(key, `${section}/${item.slug}`))
        return kept.length
          ? {
              text: group.labels[lang],
              items: kept.map((item) => ({ text: item.labels[lang], link: `${prefix}/${item.slug}` })),
            }
          : null
      }
      return pageExists(key, `${section}/${group.slug}`)
        ? { text: group.labels[lang], link: `${prefix}/${group.slug}` }
        : null
    })
    .filter((g): g is NonNullable<typeof g> => g !== null)
}

// ── 由 LOCALES + UI + 侧边栏数据自动生成九份 locale 配置 ───────────────
function buildLocales() {
  // LocaleSpecificConfig & { link? } 而非 Record<string, object>：defineConfig 的 locales
  // 字段需类型对齐（此前宽泛类型使顶层 themeConfig 与 locales 组合时推断失败）；
  // link 非 LocaleSpecificConfig 字段，但 LocaleConfig 的索引值类型包含它
  const locales: Record<string, LocaleSpecificConfig & { label: string; link?: string }> = {}
  for (const l of LOCALES) {
    // 内容门禁：目标语言内容目录尚不存在时跳过（切换器不展示该语言），目录出现后自动失效（2026-10-15）
    // 注意 __dirname 是 docs/.vitepress，而内容目录在 docs/<key>/，要上一层；
    // 原实现漏了 '..'，永远解析到 docs/.vitepress/<key>（不存在），
    // 导致除 root 外所有 locale 被静默过滤，locale 页丢失 nav/sidebar/lang 配置
    if (l.key !== 'root' && !existsSync(resolve(__dirname, '..', l.key))) continue
    // root 的内容在 docs/ 根，其余语言在 docs/<key>/
    const prefix = l.key === 'root' ? '' : `/${l.key}`
    const entry: LocaleSpecificConfig & { label: string } = {
      label: l.label,
      lang: l.lang,
      title: UI.siteTitle[l.lang],
      description: UI.description[l.lang],
      // l.dir 只在 ar 元素上存在，联合类型需用 in 收窄（l.dir 直接访问会 TS2339）
      ...('dir' in l ? { dir: l.dir } : {}),
      themeConfig: {
        // 导航栏保持短品牌名（SEO <title> 用的是上面的 locale title）
        // nav 入口门禁：链接回退到该语言首个存在的页面；整段无译本时隐藏该项
        siteTitle: 'lh-ui-plus',
        nav: [
          ...(firstExistingSlug(l.key, 'guide', allGroupSlugs(guideGroups))
            ? [{ text: UI.nav.guide[l.lang], link: `${prefix}/guide/${firstExistingSlug(l.key, 'guide', allGroupSlugs(guideGroups))}`, activeMatch: `${prefix}/guide/` }]
            : []),
          ...(firstExistingSlug(l.key, 'components', allGroupSlugs(componentGroups))
            ? [{ text: UI.nav.components[l.lang], link: `${prefix}/components/${firstExistingSlug(l.key, 'components', allGroupSlugs(componentGroups))}`, activeMatch: `${prefix}/components/` }]
            : []),
        ],
        sidebar: {
          [`${prefix}/guide/`]: buildSidebar(`${prefix}/guide`, guideGroups, l.lang, l.key, 'guide'),
          [`${prefix}/components/`]: buildSidebar(`${prefix}/components`, componentGroups, l.lang, l.key, 'components'),
        },
        outline: { label: UI.outline[l.lang] },
        docFooter: { prev: UI.prev[l.lang], next: UI.next[l.lang] },
        lastUpdated: { text: UI.lastUpdated[l.lang] },
        returnToTopLabel: UI.returnToTop[l.lang],
        sidebarMenuLabel: UI.menu[l.lang],
        darkModeSwitchLabel: UI.theme[l.lang],
        lightModeSwitchTitle: UI.toLight[l.lang],
        darkModeSwitchTitle: UI.toDark[l.lang],
        socialLinks: [{ icon: 'github', link: 'https://github.com/lhgb-top/lh-ui-plus' }],
        footer: {
          message: UI.footerMessage[l.lang],
          copyright: beianCopyright(l.lang, base),
        },
      },
    }
    if (l.key === 'root') {
      locales.root = entry
    } else {
      locales[l.key] = { ...entry, link: `/${l.key}/` }
    }
  }
  return locales
}

export default defineConfig({
  lang: 'zh-CN',
  lastUpdated: true,
  // 部署到子路径时通过 docs/.env.production 的 DOCS_BASE 配置，如 /lhui/vue3/
  // 首尾必须带斜杠；根路径部署时留空即可
  base,
  sitemap: {
    hostname: siteUrl,
  },
  head: [
    // 图标：PNG 主（品牌 logo，docs/部署/favicon-src/logo.png 分发）+ ICO fallback（搜索引擎/老浏览器）+ apple-touch-icon
    ['link', { rel: 'icon', type: 'image/png', sizes: '512x512', href: `${base}logo.png` }],
    ['link', { rel: 'icon', sizes: '32x32', href: `${base}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    // 社交分享图（docs/部署/favicon-src/og.png 同源栅格化）
    ['meta', { property: 'og:image', content: siteUrl + 'og.png' }],
    ['meta', { name: 'twitter:image', content: siteUrl + 'og.png' }],
    // 中文 meta
    ['meta', { name: 'description', content: '企业级 Vue 3 国风组件库，以国风之美，筑代码之基。融合传统水墨丹青美学与现代工程实践。' }],
    ['meta', { name: 'keywords', content: 'Vue3,Vue,Component,UI,lh-ui,国风,组件库,水墨,Chinese,Design' }],
    // Open Graph
    ['meta', { property: 'og:title', content: UI.siteTitle['zh-CN'] }],
    ['meta', { property: 'og:description', content: '以国风之美，筑代码之基。融合传统水墨丹青美学与现代工程实践。' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: siteUrl }],
    // Twitter Card
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: UI.siteTitle['en-US'] }],
    ['meta', { name: 'twitter:description', content: 'Enterprise-grade Vue 3 UI component library with Chinese traditional aesthetics.' }],
    // JSON-LD structured data
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'lh-ui-plus',
      description: '企业级 Vue 3 国风组件库',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      programmingLanguage: 'TypeScript',
      url: siteUrl,
      author: { '@type': 'Organization', name: 'lhgb.top' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
    })],
    // 主题预设防闪烁：在页面首次绘制前同步应用用户上次选择的预设变量
    ['script', {}, PRESET_FOUC_SCRIPT],
  ],
  vite: {
    css: {
      preprocessorOptions: {
        // 项目 SCSS 全部使用 @use 现代语法，切换到 modern API 以消除
        // Dart Sass legacy-js-api 弃用警告（Dart Sass 2.0 将移除 legacy API）
        scss: {
          api: 'modern',
          // 组件 scss 源在 @lh-ui/share 包内，其 @use 为 bare specifier 时走 node_modules 解析
          loadPaths: [resolve(__dirname, '../../node_modules')],
        },
      },
    },
    resolve: {
      alias: [
        // 与 tsconfig.json compilerOptions.paths 保持一致
        { find: '~', replacement: resolve(__dirname, '../../packages') },
        { find: '@', replacement: resolve(__dirname, '../../src') },
        { find: '@lh-ui/vue3', replacement: resolve(__dirname, '../../src/index.ts') },
        { find: 'types', replacement: resolve(__dirname, '../../types') },
        // 家族布局下解析到同级 lh-ui-share 源码（改 share 即时在 docs 生效）；
        // 兄弟仓不存在时（CI 单仓 clone）守卫返回空、回退 node_modules 的 npm 包
        ...createLocalShareAliases(resolve(__dirname, '../..')),
      ],
    },
    optimizeDeps: {
      include: ['vue'],
    },
    server: {
      host: '0.0.0.0',
    },
  },

  // 顶层 themeConfig 与 locale 级 themeConfig 合并（locale 覆盖 root），logo 全语言共用
  themeConfig: {
    logo: { light: '/logo.png', dark: '/logo-dark.png', alt: 'lh-ui' },
  },

  locales: buildLocales(),
})
