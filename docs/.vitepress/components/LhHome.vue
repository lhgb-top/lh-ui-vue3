<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { LhConfigProvider } from '~/components'
import { HOME_COMPONENT_COUNT, HOME_COMPONENT_GROUPS } from '../data/components'

// 九语言站点共用本组件，按页面语言（<html lang>）渲染文案。
// 古典/意境词（水墨丹青、花纹名、主题名、靛蓝/竹影/朱砂）保留中文并附各语言注释，不强行翻译。

const { lang } = useData()

// 文案字典：按当前 lang 取值，未知语言回退中文
type Dict = Record<string, string>
const t = (messages: Dict): string => messages[lang.value] ?? messages['zh-CN']

// 非中文语言的文档路径前缀（中文真源在根，其余在 /<locale-key>/）
const LOCALE_PREFIXES: Record<string, string> = {
  'zh-CN': '',
  'en-US': '/en',
  'zh-TW': '/zh-TW',
  'ja-JP': '/ja',
  'ko-KR': '/ko',
  es: '/es',
  ar: '/ar',
  'fr-FR': '/fr',
  ru: '/ru',
}

const themeMode = ref<'light' | 'dark'>('light')
const animated = ref(false)

// 组件计数由分组数据派生（当前 58），增删组件只改数据源
const componentCount = HOME_COMPONENT_COUNT

// 非中文站跳转带 locale 前缀
function componentLink(link: string): string {
  const prefix = LOCALE_PREFIXES[lang.value] ?? ''
  return withBase(`${prefix}${link}`)
}

// 首页 UI 文案九语言字典（与 config.ts 的 UI 对象同风格，但本组件只服务首页）
const UI = {
  statComponent: {
    'zh-CN': '组件',
    'en-US': 'Components',
    'zh-TW': '元件',
    'ja-JP': 'コンポーネント',
    'ko-KR': '컴포넌트',
    es: 'Componentes',
    ar: 'المكوّنات',
    'fr-FR': 'Composants',
    ru: 'Компоненты',
  },
  statTheme: {
    'zh-CN': '预设主题',
    'en-US': 'Themes',
    'zh-TW': '預設主題',
    'ja-JP': 'プリセットテーマ',
    'ko-KR': '사전 정의된 테마',
    es: 'Temas predefinidos',
    ar: 'السمات المعدة مسبقًا',
    'fr-FR': 'Thèmes prédéfinis',
    ru: 'Предустановленные темы',
  },
  statPattern: {
    'zh-CN': '花纹背景',
    'en-US': 'Patterns',
    'zh-TW': '花紋背景',
    'ja-JP': '紋様背景',
    'ko-KR': '문양 배경',
    es: 'Fondos con patrones',
    ar: 'خلفيات الأنماط',
    'fr-FR': 'Fonds à motifs',
    ru: 'Узорные фоны',
  },
  statLanguage: {
    'zh-CN': '语言支持',
    'en-US': 'Languages',
    'zh-TW': '語言支援',
    'ja-JP': '言語サポート',
    'ko-KR': '언어 지원',
    es: 'Idiomas',
    ar: 'اللغات المدعومة',
    'fr-FR': 'Langues',
    ru: 'Языки',
  },
  statCss: {
    'zh-CN': 'CSS 变量',
    'en-US': 'CSS Variables',
    'zh-TW': 'CSS 變數',
    'ja-JP': 'CSS 変数',
    'ko-KR': 'CSS 변수',
    es: 'Variables CSS',
    ar: 'متغيرات CSS',
    'fr-FR': 'Variables CSS',
    ru: 'CSS-переменные',
  },
  quickStart: {
    'zh-CN': '快速开始',
    'en-US': 'Quick Start',
    'zh-TW': '快速開始',
    'ja-JP': 'クイックスタート',
    'ko-KR': '빠른 시작',
    es: 'Inicio rápido',
    ar: 'البدء السريع',
    'fr-FR': 'Démarrage rapide',
    ru: 'Быстрый старт',
  },
  install: {
    'zh-CN': '# 安装',
    'en-US': '# Install',
    'zh-TW': '# 安裝',
    'ja-JP': '# インストール',
    'ko-KR': '# 설치',
    es: '# Instalación',
    ar: '# التثبيت',
    'fr-FR': '# Installation',
    ru: '# Установка',
  },
  usage: {
    'zh-CN': '# 使用',
    'en-US': '# Usage',
    'zh-TW': '# 使用',
    'ja-JP': '# 使用方法',
    'ko-KR': '# 사용',
    es: '# Uso',
    ar: '# الاستخدام',
    'fr-FR': '# Utilisation',
    ru: '# Использование',
  },
  designTitle: {
    'zh-CN': '国风设计',
    'en-US': 'Chinese Aesthetic Design',
    'zh-TW': '國風設計',
    'ja-JP': '中華風デザイン',
    'ko-KR': '중국풍 디자인',
    es: 'Diseño con estética china',
    ar: 'تصميم بالجماليات الصينية',
    'fr-FR': "Design à l'esthétique chinoise",
    ru: 'Дизайн в китайском стиле',
  },
  designDesc: {
    'zh-CN': '源自传统水墨丹青，靛蓝为主、朱砂点缀、宣纸为底',
    'en-US': '源自传统水墨丹青 — indigo primary, cinnabar accents, rice-paper base',
    'zh-TW': '源自傳統水墨丹青，靛藍為主、朱砂點綴、宣紙為底',
    'ja-JP': '伝統的水墨丹青に由来 — インディゴを主色、朱砂をアクセント、宣紙を基調',
    'ko-KR': '전통 수묵단청에서 유래 — 인디고 주색, 진사 포인트, 선지 바탕',
    es: 'Inspirado en la pintura tradicional 水墨丹青 — índigo primario, toques de bermellón, base de papel de arroz',
    ar: 'مستوحى من الرسم الصيني التقليدي 水墨丹青 — النيلي لون أساسي، لمسات الزنجفر، أساس من ورق الأرز',
    'fr-FR': 'Inspiré de la peinture traditionnelle 水墨丹青 — indigo primaire, touches de vermillon, base de papier de riz',
    ru: 'Вдохновлено традиционной живописью 水墨丹青 — основной цвет индиго, акценты киновари, основа из рисовой бумаги',
  },
  darkMode: {
    'zh-CN': '暗色模式',
    'en-US': 'Dark Mode',
    'zh-TW': '暗色模式',
    'ja-JP': 'ダークモード',
    'ko-KR': '다크 모드',
    es: 'Modo oscuro',
    ar: 'الوضع الداكن',
    'fr-FR': 'Mode sombre',
    ru: 'Тёмная тема',
  },
  archTitle: {
    'zh-CN': '跨框架架构',
    'en-US': 'Framework-agnostic Architecture',
    'zh-TW': '跨框架架構',
    'ja-JP': 'クロスフレームワークアーキテクチャ',
    'ko-KR': '프레임워크 독립 아키텍처',
    es: 'Arquitectura agnóstica de framework',
    ar: 'بنية مستقلة عن إطار العمل',
    'fr-FR': 'Architecture indépendante du framework',
    ru: 'Кросс-фреймворковая архитектура',
  },
  archDesc: {
    'zh-CN': '核心纯函数逻辑与框架解耦，Vue 3 / React / Vue 2 均可接入',
    'en-US': 'Framework-decoupled pure-function core — plug into Vue 3, React, or Vue 2',
    'zh-TW': '核心純函數邏輯與框架解耦，Vue 3 / React / Vue 2 均可接入',
    'ja-JP': 'コアの純関数ロジックはフレームワークと疎結合、Vue 3 / React / Vue 2 どれでも接続可能',
    'ko-KR': '핵심 순수 함수 로직은 프레임워크와 분리되어 Vue 3 / React / Vue 2 모두 연동 가능',
    es: 'Lógica central de funciones puras desacoplada del framework: intégrala con Vue 3, React o Vue 2',
    ar: 'منطق النواة في دوال نقية مفصول عن إطار العمل — يعمل مع Vue 3 و React و Vue 2',
    'fr-FR': 'Logique centrale en fonctions pures découplée du framework : branchez-la sur Vue 3, React ou Vue 2',
    ru: 'Чистые функции ядра развязаны с фреймворком — подключается к Vue 3, React или Vue 2',
  },
  patternTitle: {
    'zh-CN': '花纹背景',
    'en-US': 'Pattern Backgrounds',
    'zh-TW': '花紋背景',
    'ja-JP': '紋様背景',
    'ko-KR': '문양 배경',
    es: 'Fondos con patrones',
    ar: 'خلفيات الأنماط',
    'fr-FR': 'Fonds à motifs',
    ru: 'Узорные фоны',
  },
  patternDesc: {
    'zh-CN': '6种预设国风花纹：柳叶、祥云、波浪、雪花、梅花、竹节',
    'en-US': 'Six guofeng patterns — 柳叶 willow · 祥云 cloud · 波浪 wave · 雪花 snow · 梅花 plum · 竹节 bamboo',
    'zh-TW': '6 種預設國風花紋：柳葉、祥雲、波浪、雪花、梅花、竹節',
    'ja-JP': '6 種のプリセット中華風紋様 — 柳葉 willow · 祥雲 cloud · 波浪 wave · 雪花 snow · 梅花 plum · 竹節 bamboo',
    'ko-KR': '6가지 사전 정의된 중국풍 문양 — 柳叶 버들 · 祥云 구름 · 波浪 파도 · 雪花 눈 · 梅花 매화 · 竹节 대나무',
    es: 'Seis patrones chinos predefinidos — 柳叶 sauce · 祥云 nube · 波浪 ola · 雪花 nieve · 梅花 ciruelo · 竹节 bambú',
    ar: 'ستة أنماط صينية — 柳叶 صفصاف · 祥云 سحابة · 波浪 موجة · 雪花 ثلج · 梅花 برقوق · 竹节 خيزران',
    'fr-FR': 'Six motifs chinois prédéfinis — 柳叶 saule · 祥云 nuage · 波浪 vague · 雪花 neige · 梅花 prunier · 竹节 bambou',
    ru: 'Шесть предустановленных китайских узоров — 柳叶 ива · 祥云 облако · 波浪 волна · 雪花 снег · 梅花 слива · 竹节 бамбук',
  },
  patternCount: {
    'zh-CN': '6种预设',
    'en-US': '6 Presets',
    'zh-TW': '6 種預設',
    'ja-JP': '6 種プリセット',
    'ko-KR': '6가지 사전 설정',
    es: '6 predefinidos',
    ar: '6 معدّات مسبقًا',
    'fr-FR': '6 préréglages',
    ru: '6 предустановок',
  },
  i18nTitle: {
    'zh-CN': '国际化',
    'en-US': 'Internationalization',
    'zh-TW': '國際化',
    'ja-JP': '国際化',
    'ko-KR': '국제화',
    es: 'Internacionalización',
    ar: 'التدويل',
    'fr-FR': 'Internationalisation',
    ru: 'Локализация',
  },
  i18nDesc: {
    'zh-CN': '内置 ConfigProvider 配置体系，支持多语言统一管理',
    'en-US': 'Built-in ConfigProvider system for unified multi-language management',
    'zh-TW': '內建 ConfigProvider 設定體系，支援多語言統一管理',
    'ja-JP': '内蔵の ConfigProvider 設定体系で、多言語を一元管理',
    'ko-KR': '내장 ConfigProvider 설정 체계로 다국어를 통합 관리',
    es: 'Sistema ConfigProvider integrado para gestión unificada de múltiples idiomas',
    ar: 'نظام ConfigProvider مدمج لإدارة موحّدة للغات المتعددة',
    'fr-FR': 'Système ConfigProvider intégré pour la gestion unifiée des langues',
    ru: 'Встроенная система ConfigProvider для единого управления языками',
  },
  // 组件库已支持九语言，徽章随语言数同步
  i18nBadge: {
    'zh-CN': '九语言支持',
    'en-US': '9 Languages',
    'zh-TW': '九語言支援',
    'ja-JP': '9 言語対応',
    'ko-KR': '9개 언어 지원',
    es: '9 idiomas',
    ar: '9 لغات',
    'fr-FR': '9 langues',
    ru: '9 языков',
  },
  themePreview: {
    'zh-CN': '主题预览',
    'en-US': 'Theme Presets',
    'zh-TW': '主題預覽',
    'ja-JP': 'テーマプレビュー',
    'ko-KR': '테마 미리보기',
    es: 'Vista previa de temas',
    ar: 'معاينة السمات',
    'fr-FR': 'Aperçu des thèmes',
    ru: 'Предпросмотр тем',
  },
  componentOverview: {
    'zh-CN': '组件总览',
    'en-US': 'Component Overview',
    'zh-TW': '元件總覽',
    'ja-JP': 'コンポーネント一覧',
    'ko-KR': '컴포넌트 개요',
    es: 'Resumen de componentes',
    ar: 'نظرة عامة على المكوّنات',
    'fr-FR': "Vue d'ensemble des composants",
    ru: 'Обзор компонентов',
  },
} satisfies Record<string, Dict>

// 主题画廊：色值为静态样式，名称为意境词——中文真源 + 各语言注释，副标题统一英文对照
const THEME_GALLERY: { swatch: string; labels: Dict; caption: string }[] = [
  {
    swatch: 'linear-gradient(135deg, #2c5282, #3663a3)',
    labels: { 'zh-CN': '青花瓷', 'en-US': '青花瓷', 'zh-TW': '青花瓷', 'ja-JP': '青花瓷', 'ko-KR': '청화자(青花瓷)', es: 'Porcelana azul y blanca (青花瓷)', ar: 'خزف أزرق وأبيض (青花瓷)', 'fr-FR': 'Porcelaine bleue et blanche (青花瓷)', ru: 'Сине-белый фарфор (青花瓷)' },
    caption: 'Ceramic Blue',
  },
  {
    swatch: 'linear-gradient(135deg, #38a169, #48bb78)',
    labels: { 'zh-CN': '松花绿', 'en-US': '松花绿', 'zh-TW': '松花綠', 'ja-JP': '松花绿', 'ko-KR': '송화록(松花绿)', es: 'Verde pino (松花绿)', ar: 'أخضر الصنوبر (松花绿)', 'fr-FR': 'Vert pin (松花绿)', ru: 'Сосново-зелёный (松花绿)' },
    caption: 'Pine Green',
  },
  {
    swatch: 'linear-gradient(135deg, #c53030, #e53e3e)',
    labels: { 'zh-CN': '朱砂', 'en-US': '朱砂', 'zh-TW': '朱砂', 'ja-JP': '朱砂', 'ko-KR': '진사(朱砂)', es: 'Bermellón (朱砂)', ar: 'الزنجفر (朱砂)', 'fr-FR': 'Vermillon (朱砂)', ru: 'Киноварь (朱砂)' },
    caption: 'Vermilion',
  },
  {
    swatch: 'linear-gradient(135deg, #2d3748, #4a5568)',
    labels: { 'zh-CN': '水墨', 'en-US': '水墨', 'zh-TW': '水墨', 'ja-JP': '水墨', 'ko-KR': '수묵(水墨)', es: 'Tinta china (水墨)', ar: 'الحبر الصيني (水墨)', 'fr-FR': 'Encre de Chine (水墨)', ru: 'Тушь (水墨)' },
    caption: 'Ink Wash',
  },
  {
    swatch: 'linear-gradient(135deg, #d69e2e, #ecc94b)',
    labels: { 'zh-CN': '藤黄', 'en-US': '藤黄', 'zh-TW': '藤黃', 'ja-JP': '藤黄', 'ko-KR': '등황(藤黄)', es: 'Amarillo gamboga (藤黄)', ar: 'الأصفر الغامبي (藤黄)', 'fr-FR': 'Gomme-gutte (藤黄)', ru: 'Гуммигут (藤黄)' },
    caption: 'Golden Autumn',
  },
]

onMounted(() => {
  setTimeout(() => {
    animated.value = true
  }, 200)
})
</script>

<template>
  <div
    class="lh-home"
    :class="{ dark: themeMode === 'dark' }"
  >
    <LhConfigProvider :class="{ dark: themeMode === 'dark' }">
      <!-- 数据统计 -->
      <div
        class="stats-banner fade-in-up"
        :class="{ visible: animated }"
      >
        <div class="stat-item">
          <div class="stat-number">{{ componentCount }}</div>
          <div class="stat-label">{{ t(UI.statComponent) }}</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">5</div>
          <div class="stat-label">{{ t(UI.statTheme) }}</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">6</div>
          <div class="stat-label">{{ t(UI.statPattern) }}</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">9</div>
          <div class="stat-label">{{ t(UI.statLanguage) }}</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">178</div>
          <div class="stat-label">{{ t(UI.statCss) }}</div>
        </div>
      </div>

      <!-- 快速开始 -->
      <div
        class="quick-start fade-in-up"
        :class="{ visible: animated }"
      >
        <h2>{{ t(UI.quickStart) }}</h2>
        <div class="code-block">
          <div class="code-header">
            <span class="code-dot code-dot--red"></span>
            <span class="code-dot code-dot--yellow"></span>
            <span class="code-dot code-dot--green"></span>
          </div>
          <pre>
            <code>
              <span class="code-comment">{{ t(UI.install) }}</span>
                npm install @lh-ui/vue3
              <span class="code-comment">{{ t(UI.usage) }}</span>
              import { LhButton, LhInput } from '@lh-ui/vue3'
              import '@lh-ui/vue3/dist/index.css'
            </code>
          </pre>
        </div>
      </div>

      <!-- 特色展示网格 -->
      <div class="features-grid">
        <div
          class="feature-card fade-in-up"
          :class="{ visible: animated }"
        >
          <div class="feature-icon">🎨</div>
          <h3>{{ t(UI.designTitle) }}</h3>
          <!-- 水墨丹青为意境词，各语言保留中文并附注释 -->
          <p>
            {{ t(UI.designDesc) }}
          </p>
          <div class="feature-tags">
            <span class="feature-badge feature-badge--primary">
              {{ t(UI.statCss) }}
            </span>
            <span class="feature-badge feature-badge--success">
              {{ t(UI.darkMode) }}
            </span>
          </div>
        </div>

        <div
          class="feature-card fade-in-up"
          :class="{ visible: animated }"
        >
          <div class="feature-icon">🧩</div>
          <h3>{{ t(UI.archTitle) }}</h3>
          <p>
            {{ t(UI.archDesc) }}
          </p>
          <div class="feature-tags">
            <span class="feature-badge feature-badge--primary">TypeScript</span>
            <span class="feature-badge feature-badge--success">Pure Logic</span>
          </div>
        </div>

        <div
          class="feature-card fade-in-up"
          :class="{ visible: animated }"
        >
          <div class="feature-icon">🌊</div>
          <h3>{{ t(UI.patternTitle) }}</h3>
          <!-- 柳叶/祥云等花纹名为意境词，保留中文并附各语言对照 -->
          <p>
            {{ t(UI.patternDesc) }}
          </p>
          <div class="feature-tags">
            <span class="feature-badge feature-badge--primary">bg-pattern</span>
            <span class="feature-badge feature-badge--warning">
              {{ t(UI.patternCount) }}
            </span>
          </div>
        </div>

        <div
          class="feature-card fade-in-up"
          :class="{ visible: animated }"
        >
          <div class="feature-icon">🌍</div>
          <h3>{{ t(UI.i18nTitle) }}</h3>
          <p>
            {{ t(UI.i18nDesc) }}
          </p>
          <div class="feature-tags">
            <span class="feature-badge feature-badge--primary">i18n</span>
            <span class="feature-badge feature-badge--success">
              {{ t(UI.i18nBadge) }}
            </span>
          </div>
        </div>
      </div>

      <!-- 主题预览 Gallery -->
      <div
        class="theme-gallery fade-in-up"
        :class="{ visible: animated }"
      >
        <h2>{{ t(UI.themePreview) }}</h2>
        <div class="gallery-grid">
          <div
            v-for="theme in THEME_GALLERY"
            :key="theme.caption"
            class="gallery-card"
          >
            <div
              class="gallery-swatch"
              :style="{ background: theme.swatch }"
            >
              <span>{{ t(theme.labels) }}</span>
            </div>
            <p>{{ theme.caption }}</p>
          </div>
        </div>
      </div>

      <!-- 组件总览（分组导航，计数与横幅同源） -->
      <div
        class="component-preview fade-in-up"
        :class="{ visible: animated }"
      >
        <h2>{{ t(UI.componentOverview) }}</h2>
        <div class="overview-groups">
          <div
            v-for="group in HOME_COMPONENT_GROUPS"
            :key="group.labels['zh-CN']"
            class="overview-group"
          >
            <div class="overview-group-title">
              {{ t(group.labels) }}
              <span class="overview-group-count">{{ group.items.length }}</span>
            </div>
            <div class="overview-chips">
              <a
                v-for="item in group.items"
                :key="item.name"
                class="ripple overview-chip"
                :href="componentLink(item.link)"
              >
                {{ item.name }}
                <span class="overview-chip-zh">{{ t(item.labels) }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- 宣纸底纹装饰 -->
      <div class="paper-texture"></div>
    </LhConfigProvider>
  </div>
</template>

<style scoped>
.lh-home {
  position: relative;
  width: 100%;
  margin: 0 auto;
  padding: 40px 0px;
}

.theme-toggle {
  position: sticky;
  top: var(--vp-nav-height);
  right: 20px;
  z-index: 100;
  display: flex;
  gap: 8px;
}

/* 数据统计横幅 */
.stats-banner {
  display: flex;
  justify-content: center;
  gap: 48px;
  padding: 32px 16px;
  margin: 24px 0 40px;
  background: linear-gradient(135deg, rgba(44, 82, 130, 0.05), rgba(56, 161, 105, 0.05));
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
  min-width: 80px;
}

.stat-number {
  font-size: 36px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--lh-docs-primary), var(--lh-docs-bamboo));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.2;
}

.stat-label {
  font-size: 14px;
  color: var(--vp-c-text-2);
  margin-top: 4px;
}

/* 快速开始代码块 */
.quick-start {
  margin: 40px 0;
  padding: 32px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.quick-start h2 {
  margin: 0 0 20px 0;
  font-size: 24px;
  color: var(--lh-docs-primary);
  text-align: center;
}

.code-block {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  background: #1a1a2e;
}

.code-header {
  display: flex;
  gap: 6px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.05);
}

.code-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.code-dot--red {
  background: #ff5f56;
}

.code-dot--yellow {
  background: #ffbd2e;
}

.code-dot--green {
  background: #27ca40;
}

.code-block pre {
  margin: 0;
  padding: 16px;
  color: #e2e8f0;
  font-family: 'Fira Code', monospace;
  font-size: 13px;
  line-height: 1.6;
}

.code-comment {
  color: #718096;
}

/* 特色展示网格 */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin: 40px 0;
}

.feature-card {
  padding: 24px;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  position: relative;
  overflow: hidden;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(44, 82, 130, 0.15);
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--lh-docs-primary), var(--lh-docs-bamboo));
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.feature-card:hover::before {
  transform: scaleX(1);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.feature-card h3 {
  margin: 0 0 8px 0;
  font-size: 20px;
  color: var(--lh-docs-primary);
  font-family: var(--vp-font-family-base);
}

.feature-card p {
  margin: 0 0 16px 0;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}

.feature-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* 主题 Gallery */
.theme-gallery {
  margin: 60px 0;
  padding: 32px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.theme-gallery h2 {
  margin: 0 0 24px 0;
  font-size: 24px;
  color: var(--lh-docs-primary);
  text-align: center;
  font-family: var(--vp-font-family-base);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.gallery-card {
  text-align: center;
}

.gallery-swatch {
  height: 80px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
  font-size: 16px;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.gallery-swatch:hover {
  transform: scale(1.05);
}

.gallery-card p {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

/* 组件总览 */
.component-preview {
  margin-top: 60px;
  padding: 32px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: linear-gradient(to bottom, var(--vp-c-bg-soft), var(--vp-c-bg));
}

.component-preview h2 {
  margin: 0 0 24px 0;
  font-size: 24px;
  color: var(--lh-docs-primary);
  font-family: var(--vp-font-family-base);
  text-align: center;
}

.overview-groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, 1fr);
  gap: 24px;
}

.overview-group-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--lh-docs-primary);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.overview-group-count {
  font-size: 12px;
  font-weight: 500;
  padding: 1px 8px;
  border-radius: 10px;
  background: var(--lh-docs-primary-light);
}

.overview-chips {
  display: grid;
  grid-template-columns: repeat(auto-fit, min(140px, 1fr));
  display: flex;
  flex-wrap: wrap;
  
  gap: 10px;
}

.overview-chip {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap:1rem;
  justify-content: space-between;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  text-decoration: none;
  max-width:fit-content;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

.overview-chip:hover {
  border-color: var(--lh-docs-primary);
  transform: translateY(-2px);
}

.overview-chip-zh {
  font-size: 12px;
  font-weight: 400;
  color: var(--vp-c-text-2);
}

/* 涟漪效果 */
.ripple::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(44, 82, 130, 0.1) 0%, transparent 70%);
  opacity: 0;
  transform: scale(0);
  transition:
    opacity 0.3s,
    transform 0.5s;
}

.ripple:hover::after {
  opacity: 1;
  transform: scale(2);
}

/* 宣纸纹理 */
.paper-texture {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* 淡入上移动画 */
.fade-in-up {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
}

.fade-in-up.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ink 水墨动画 */
.ink-animate {
  animation: inkFloat 8s ease-in-out infinite;
}

@keyframes inkFloat {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }

  50% {
    transform: translateY(-20px) rotate(2deg);
  }
}

/* 特性标签样式 */
.feature-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.feature-badge--primary {
  background: var(--lh-docs-primary-light);
  color: var(--lh-docs-primary);
}

.feature-badge--success {
  background: rgba(56, 161, 105, 0.15);
  color: #38a169;
}

.feature-badge--warning {
  background: rgba(214, 158, 46, 0.15);
  color: #d69e2e;
}
</style>
