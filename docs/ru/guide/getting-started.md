# Быстрый старт

## Создание проекта Vue 3

```bash
# Создание проекта Vite с помощью pnpm
pnpm create vite my-app --template vue-ts
cd my-app
```

## Установка @lh-ui/vue3

```bash
pnpm add @lh-ui/vue3
```

## Полный импорт (main.ts)

```ts
import { createApp } from 'vue'
import App from './App.vue'
import LhUiPlus from '@lh-ui/vue3'
import '@lh-ui/vue3/dist/index.css'

const app = createApp(App)
app.use(LhUiPlus)
app.mount('#app')
```

## Использование компонентов

```vue
<script setup lang="ts">
</script>

<template>
  <div>
    <LhButton type="primary">Основная кнопка</LhButton>
    <LhButton type="success">Успех</LhButton>
    <LhButton type="warning">Предупреждение</LhButton>
    <LhButton type="danger">Опасность</LhButton>
    <LhButton type="info">Информация</LhButton>
  </div>
</template>
```

## Глобальная настройка и темы

`LhConfigProvider` предоставляет глобальную настройку (язык, размер) и переменные темы (`themeVars`), передаваемые как независимые пропы:

```vue
<script setup lang="ts">
import { zhCN } from '@lh-ui/vue3'
</script>

<template>
  <LhConfigProvider
    :locale="zhCN"
    size="medium"
    :theme-vars="{ 'primary-color': '#5B8C5A' }"
  >
    <LhButton type="primary">Кнопка в китайском стиле</LhButton>
  </LhConfigProvider>
</template>
```

- `locale`: языковой пакет, поименованный экспорт из корня пакета (`zhCN` / `enUS`).
- `size`: глобальный размер, допустимы `small` / `medium` / `large` / `mini`.
- `themeVars`: переменные темы, в ключах можно опускать префикс `--lh-`. Предустановленные темы переключаются одной командой через `useLhPresetTheme`, подробнее см. [Предустановленные темы](/ru/guide/themes).

## Онлайн-пример

Демонстрация базового использования lh-ui-plus:

<DemoBlock>
  <div class="demo-row">
    <LhButton type="primary">Основная кнопка</LhButton>
    <LhButton type="success">Успех</LhButton>
    <LhButton type="warning">Предупреждение</LhButton>
    <LhButton type="danger">Опасность</LhButton>
    <LhButton>Обычная кнопка</LhButton>
  </div>
  <div class="demo-row" style="margin-top: 12px;">
    <LhButton type="primary" plain>Плоская кнопка</LhButton>
    <LhButton type="primary" round>Скруглённая кнопка</LhButton>
    <LhButton type="primary" circle>Круг</LhButton>
    <LhButton type="primary" loading>Загрузка</LhButton>
    <LhButton type="primary" disabled>Отключено</LhButton>
  </div>
</DemoBlock>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
