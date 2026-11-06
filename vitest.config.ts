import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { createLocalShareAliases } from './scripts/local-share-alias.mjs'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      // 与 tsconfig.json compilerOptions.paths 保持一致
      { find: '~', replacement: resolve(__dirname, 'packages') },
      { find: '@', replacement: resolve(__dirname, 'src') },
      { find: '@lh-ui/vue3', replacement: resolve(__dirname, 'src/index.ts') },
      { find: 'types', replacement: resolve(__dirname, 'types') },
      // 本地联动：家族布局下解析到同级 share 仓源码，无则回退 npm 包（见 scripts/local-share-alias.mjs）
      ...createLocalShareAliases(__dirname),
    ],
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/**/*.spec.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', 'clover'],
      // core 单测唯一一份在 @lh-ui/share，本仓库只覆盖 Vue 专属层
      include: [
        'packages/components/**',
        'packages/composables/**',
        'packages/imperative/**',
        'packages/locale/**',
      ],
      // 类型专属文件无运行时代码，计入只会稀释指标（types.ts / *.d.ts 全零分）
      exclude: ['packages/**/*.d.ts', 'packages/**/types.ts', 'packages/**/*.vue.d.ts'],
      // 防回退地板：按 2026-11-05 第三十轮实测基线（82.55/71.9/81.76/85.38）
      // 下浮约 1.5 点设线，允许正常波动，但持续退化会直接红 CI。
      // 收口路径：每轮深测后跑 pnpm test:coverage 取新基线，
      // 只许上调、不许下调；单件目标在 ai/项目分析.md §5.5 登记
      thresholds: {
        statements: 81,
        branches: 70,
        functions: 80,
        lines: 83,
      },
    },
  },
})
