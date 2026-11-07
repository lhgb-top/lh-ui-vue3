# Dialog 對話框

強制回應對話框元件，用於展示重要資訊或確認操作。

## 基礎用法

<DemoBlock title="基礎用法">
  <LhButton @click="dialogVisible1 = true">開啟對話框</LhButton>
  <LhDialog v-model="dialogVisible1" title="提示">
    <p>這是一個對話框內容</p>
    <template #footer>
      <LhButton @click="dialogVisible1 = false">取消</LhButton>
      <LhButton type="primary" @click="dialogVisible1 = false">確定</LhButton>
    </template>
  </LhDialog>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhDialog } from '@lh-ui/vue3'

const dialogVisible1 = ref(false)
</script>

<template>
  <!-- 基礎用法 -->
  <LhButton @click="dialogVisible1 = true">打开对话框</LhButton>
  <LhDialog v-model="dialogVisible1" title="提示">
    <p>这是一个对话框内容</p>
    <template #footer>
      <LhButton @click="dialogVisible1 = false">取消</LhButton>
      <LhButton type="primary" @click="dialogVisible1 = false">確定</LhButton>
    </template>
  </LhDialog>
</template>
```

```vue options
<script>
import { LhButton, LhDialog } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhDialog },
  data() {
    return {
      dialogVisible1: false
    }
  }
}
</script>

<template>
  <!-- 基礎用法 -->
  <LhButton @click="dialogVisible1 = true">打开对话框</LhButton>
  <LhDialog v-model="dialogVisible1" title="提示">
    <p>这是一个对话框内容</p>
    <template #footer>
      <LhButton @click="dialogVisible1 = false">取消</LhButton>
      <LhButton type="primary" @click="dialogVisible1 = false">確定</LhButton>
    </template>
  </LhDialog>
</template>
```

## 自訂寬高

<DemoBlock title="自訂寬度">
  <LhButton @click="dialogVisible2 = true">開啟大對話框</LhButton>
  <LhDialog v-model="dialogVisible2" title="大對話框" width="600px">
    <p>自訂尺寸的對話框</p>
    <template #footer>
      <LhButton @click="dialogVisible2 = false">關閉</LhButton>
    </template>
  </LhDialog>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhDialog } from '@lh-ui/vue3'

const dialogVisible2 = ref(false)
</script>

<template>
  <!-- 自訂寬高 -->
  <LhButton @click="dialogVisible2 = true">打开大对话框</LhButton>
  <LhDialog v-model="dialogVisible2" title="大對話框" width="600px">
    <p>自訂尺寸的对话框</p>
    <template #footer>
      <LhButton @click="dialogVisible2 = false">關閉</LhButton>
    </template>
  </LhDialog>
</template>
```

```vue options
<script>
import { LhButton, LhDialog } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhDialog },
  data() {
    return {
      dialogVisible2: false
    }
  }
}
</script>

<template>
  <!-- 自訂寬高 -->
  <LhButton @click="dialogVisible2 = true">打开大对话框</LhButton>
  <LhDialog v-model="dialogVisible2" title="大對話框" width="600px">
    <p>自訂尺寸的对话框</p>
    <template #footer>
      <LhButton @click="dialogVisible2 = false">關閉</LhButton>
    </template>
  </LhDialog>
</template>
```

## 可拖曳

<DemoBlock title="可拖曳">
  <LhButton @click="dialogVisible3 = true">開啟可拖曳對話框</LhButton>
  <LhDialog v-model="dialogVisible3" title="可拖曳對話框" draggable>
    <p>拖曳標題列可以移動此對話框。</p>
    <template #footer>
      <LhButton @click="dialogVisible3 = false">關閉</LhButton>
    </template>
  </LhDialog>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhDialog } from '@lh-ui/vue3'

const dialogVisible3 = ref(false)
</script>

<template>
  <!-- 可拖曳 -->
  <LhButton @click="dialogVisible3 = true">打开可拖曳对话框</LhButton>
  <LhDialog v-model="dialogVisible3" title="可拖曳對話框" draggable>
    <p>拖曳標題栏可以移動此对话框。</p>
    <template #footer>
      <LhButton @click="dialogVisible3 = false">關閉</LhButton>
    </template>
  </LhDialog>
</template>
```

```vue options
<script>
import { LhButton, LhDialog } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhDialog },
  data() {
    return {
      dialogVisible3: false
    }
  }
}
</script>

<template>
  <!-- 可拖曳 -->
  <LhButton @click="dialogVisible3 = true">打开可拖曳对话框</LhButton>
  <LhDialog v-model="dialogVisible3" title="可拖曳對話框" draggable>
    <p>拖曳標題栏可以移動此对话框。</p>
    <template #footer>
      <LhButton @click="dialogVisible3 = false">關閉</LhButton>
    </template>
  </LhDialog>
</template>
```

## 自訂主題

為對話框套用自訂主題色。

<DemoBlock title="青花瓷主題對話框">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <div>
      <LhButton @click="dialogThemeVisible = true" type="primary">開啟主題對話框</LhButton>
      <LhDialog v-model="dialogThemeVisible" title="青花瓷主題">
        <p>該對話框使用青花瓷主題色</p>
        <template #footer>
          <LhButton @click="dialogThemeVisible = false">關閉</LhButton>
        </template>
      </LhDialog>
    </div>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhButton, LhDialog } from '@lh-ui/vue3'

const dialogThemeVisible = ref(false)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <!-- 青花瓷主題 -->
    <LhButton @click="dialogThemeVisible = true" type="primary">打开主題对话框</LhButton>
    <LhDialog v-model="dialogThemeVisible" title="青花瓷主題">
      <p>该对话框使用青花瓷主題色</p>
      <template #footer>
        <LhButton @click="dialogThemeVisible = false">關閉</LhButton>
      </template>
    </LhDialog>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhButton, LhDialog } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhButton, LhDialog },
  data() {
    return {
      dialogThemeVisible: false,
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
      },
    }
  },
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <!-- 青花瓷主題 -->
    <LhButton @click="dialogThemeVisible = true" type="primary">打开主題对话框</LhButton>
    <LhDialog v-model="dialogThemeVisible" title="青花瓷主題">
      <p>该对话框使用青花瓷主題色</p>
      <template #footer>
        <LhButton @click="dialogThemeVisible = false">關閉</LhButton>
      </template>
    </LhDialog>
  </LhConfigProvider>
</template>
```

更多主題請參考[主題定製](/zh-TW/guide/theme-customization)。

## sx 快速版面配置

透過 `sx` 屬性快速設定 Dialog 的維度與間距。

<DemoBlock title="sx 快速版面配置">
  <LhButton @click="visible = true">開啟對話框</LhButton>
  <LhDialog v-model="visible" title="sx 版面配置" :sx="{ maxWidth: 400 }">
    <p>設定了最大寬度</p>
    <template #footer>
      <LhButton @click="visible = false">取消</LhButton>
    </template>
  </LhDialog>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhDialog } from '@lh-ui/vue3'

const visible = ref(false)
</script>

<template>
  <!-- 開啟對話框 -->
  <LhButton @click="visible = true">打开对话框</LhButton>
  <!-- sx 版面配置對話框 -->
  <LhDialog v-model="visible" title="sx 版面配置" :sx="{ maxWidth: 400 }">
    <p>设置了最大寬度</p>
    <template #footer>
      <LhButton @click="visible = false">取消</LhButton>
    </template>
  </LhDialog>
</template>
```

```vue options
<script>
import { LhButton, LhDialog } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhDialog },
  data() {
    return { visible: false }
  },
}
</script>

<template>
  <!-- 開啟對話框 -->
  <LhButton @click="visible = true">打开对话框</LhButton>
  <!-- sx 版面配置對話框 -->
  <LhDialog v-model="visible" title="sx 版面配置" :sx="{ maxWidth: 400 }">
    <p>设置了最大寬度</p>
    <template #footer>
      <LhButton @click="visible = false">取消</LhButton>
    </template>
  </LhDialog>
</template>
```

## 國際化


對話框文字可以透過 `LhConfigProvider` 配合語言包實現國際化切換。

<DemoBlock title="國際化">
  <LhConfigProvider :locale="messages">
    <LhButton @click="i18nVisible = true">
      {{ locale === 'zh-CN' ? '開啟對話框' : 'Open Dialog' }}
    </LhButton>
    <LhDialog v-model="i18nVisible" :title="locale === 'zh-CN' ? '提示' : 'Notice'">
      <p>{{ locale === 'zh-CN' ? '對話框內容' : 'Dialog content' }}</p>
      <template #footer>
        <LhButton @click="i18nVisible = false">
          {{ locale === 'zh-CN' ? '取消' : 'Cancel' }}
        </LhButton>
      </template>
    </LhDialog>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhButton, LhDialog, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const i18nVisible = ref(false)
const messages = computed(() => (locale.value === 'zh-CN' ? zhCN : enUS))
</script>

<template>
  <LhConfigProvider :locale="messages">
    <!-- 開啟對話框 -->
    <LhButton @click="i18nVisible = true">
      {{ locale === 'zh-CN' ? '打开对话框' : 'Open Dialog' }}
    </LhButton>
    <!-- 國際化對話框 -->
    <LhDialog v-model="i18nVisible" :title="locale === 'zh-CN' ? '提示' : 'Notice'">
      <p>{{ locale === 'zh-CN' ? '对话框内容' : 'Dialog content' }}</p>
      <template #footer>
        <LhButton @click="i18nVisible = false">
          {{ locale === 'zh-CN' ? '取消' : 'Cancel' }}
        </LhButton>
      </template>
    </LhDialog>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhButton, LhDialog, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhButton, LhDialog },
  data() {
    return {
      locale: 'zh-CN',
      i18nVisible: false,
    }
  },
  computed: {
    messages() {
      return this.locale === 'zh-CN' ? zhCN : enUS
    },
  },
}
</script>

<template>
  <LhConfigProvider :locale="messages">
    <!-- 開啟對話框 -->
    <LhButton @click="i18nVisible = true">
      {{ locale === 'zh-CN' ? '打开对话框' : 'Open Dialog' }}
    </LhButton>
    <!-- 國際化對話框 -->
    <LhDialog v-model="i18nVisible" :title="locale === 'zh-CN' ? '提示' : 'Notice'">
      <p>{{ locale === 'zh-CN' ? '对话框内容' : 'Dialog content' }}</p>
      <template #footer>
        <LhButton @click="i18nVisible = false">
          {{ locale === 'zh-CN' ? '取消' : 'Cancel' }}
        </LhButton>
      </template>
    </LhDialog>
  </LhConfigProvider>
</template>
```

## 行為開關

<DemoBlock title="關閉方式 / 捲動鎖定 / beforeClose">
  <LhButton @click="dialogAdv1 = true">僅按鈕關閉</LhButton>
  <LhButton @click="dialogAdv2 = true">不鎖定捲動</LhButton>
  <LhButton @click="dialogAdv3 = true">非同步關閉</LhButton>
  <LhDialog
    v-model="dialogAdv1"
    title="僅按鈕關閉"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <p>隱藏右上角關閉按鈕，點選遮罩與按 ESC 也不會關閉，只能透過底部按鈕關閉。</p>
    <template #footer>
      <LhButton type="primary" @click="dialogAdv1 = false">我知道了</LhButton>
    </template>
  </LhDialog>
  <LhDialog v-model="dialogAdv2" title="不鎖定捲動" :lock-scroll="false">
    <p>對話框開啟時頁面仍可捲動，適合內容較短的輕量提示。</p>
  </LhDialog>
  <LhDialog v-model="dialogAdv3" title="非同步關閉" :before-close="handleAdvBeforeClose">
    <p>點選右上角關閉按鈕、遮罩或按 ESC 後，延遲 500ms 才真正關閉（模擬關閉前校驗）。</p>
  </LhDialog>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhDialog } from '@lh-ui/vue3'

const dialogAdv1 = ref(false)
const dialogAdv2 = ref(false)
const dialogAdv3 = ref(false)

function handleAdvBeforeClose(done: () => void) {
  setTimeout(done, 500)
}
</script>

<template>
  <!-- 僅按鈕關閉 -->
  <LhButton @click="dialogAdv1 = true">仅按鈕關閉</LhButton>
  <LhDialog
    v-model="dialogAdv1"
    title="僅按鈕關閉"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <p>隐藏右上角關閉按鈕，點選遮罩与按 ESC 也不会關閉，只能通过底部按鈕關閉。</p>
    <template #footer>
      <LhButton type="primary" @click="dialogAdv1 = false">我知道了</LhButton>
    </template>
  </LhDialog>
  <!-- 不鎖定捲動 -->
  <LhButton @click="dialogAdv2 = true">不鎖定捲動</LhButton>
  <LhDialog v-model="dialogAdv2" title="不鎖定捲動" :lock-scroll="false">
    <p>对话框打开时页面仍可滾動，适合内容较短的轻量提示。</p>
  </LhDialog>
  <!-- 非同步關閉 -->
  <LhButton @click="dialogAdv3 = true">非同步關閉</LhButton>
  <LhDialog v-model="dialogAdv3" title="非同步關閉" :before-close="handleAdvBeforeClose">
    <p>點選右上角關閉按鈕、遮罩或按 ESC 后，延迟 500ms 才真正關閉（模拟關閉前校验）。</p>
  </LhDialog>
</template>
```

```vue options
<script>
import { LhButton, LhDialog } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhDialog },
  data() {
    return {
      dialogAdv1: false,
      dialogAdv2: false,
      dialogAdv3: false,
    }
  },
  methods: {
    handleAdvBeforeClose(done) {
      setTimeout(done, 500)
    },
  },
}
</script>

<template>
  <!-- 僅按鈕關閉 -->
  <LhButton @click="dialogAdv1 = true">仅按鈕關閉</LhButton>
  <LhDialog
    v-model="dialogAdv1"
    title="僅按鈕關閉"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <p>隐藏右上角關閉按鈕，點選遮罩与按 ESC 也不会關閉，只能通过底部按鈕關閉。</p>
    <template #footer>
      <LhButton type="primary" @click="dialogAdv1 = false">我知道了</LhButton>
    </template>
  </LhDialog>
  <!-- 不鎖定捲動 -->
  <LhButton @click="dialogAdv2 = true">不鎖定捲動</LhButton>
  <LhDialog v-model="dialogAdv2" title="不鎖定捲動" :lock-scroll="false">
    <p>对话框打开时页面仍可滾動，适合内容较短的轻量提示。</p>
  </LhDialog>
  <!-- 非同步關閉 -->
  <LhButton @click="dialogAdv3 = true">非同步關閉</LhButton>
  <LhDialog v-model="dialogAdv3" title="非同步關閉" :before-close="handleAdvBeforeClose">
    <p>點選右上角關閉按鈕、遮罩或按 ESC 后，延迟 500ms 才真正關閉（模拟關閉前校验）。</p>
  </LhDialog>
</template>
```

## 位置與層級

<DemoBlock title="fullscreen / position / top / zIndex / center">
  <LhButton @click="dialogAdv4 = true">全螢幕</LhButton>
  <LhButton @click="dialogAdv5 = true">底部位置</LhButton>
  <LhButton @click="dialogAdv6 = true">頂部偏移 + 層級</LhButton>
  <LhButton @click="dialogAdv7 = true">內容置中（center）</LhButton>
  <LhDialog v-model="dialogAdv4" title="全螢幕對話框" fullscreen>
    <p>fullscreen 時對話框鋪滿整個視窗。</p>
  </LhDialog>
  <LhDialog v-model="dialogAdv5" title="底部位置" position="bottom">
    <p>position 為 bottom 時對話框貼近視窗底部展示。</p>
  </LhDialog>
  <LhDialog v-model="dialogAdv6" title="頂部偏移 + 層級" position="top" top="10vh" :z-index="3000">
    <p>top 調整距視窗頂部的距離，z-index 控制層疊順序。</p>
  </LhDialog>
  <LhDialog v-model="dialogAdv7" title="內容置中" center>
    <p>center 讓標題與內容置中顯示（相容舊版，新程式碼建議使用 position）。</p>
    <template #footer>
      <LhButton @click="dialogAdv7 = false">取消</LhButton>
      <LhButton type="primary" @click="dialogAdv7 = false">確定</LhButton>
    </template>
  </LhDialog>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhDialog } from '@lh-ui/vue3'

const dialogAdv4 = ref(false)
const dialogAdv5 = ref(false)
const dialogAdv6 = ref(false)
const dialogAdv7 = ref(false)
</script>

<template>
  <!-- 全螢幕 -->
  <LhButton @click="dialogAdv4 = true">全屏</LhButton>
  <LhDialog v-model="dialogAdv4" title="全螢幕對話框" fullscreen>
    <p>fullscreen 时对话框铺满整个视口。</p>
  </LhDialog>
  <!-- 底部位置 -->
  <LhButton @click="dialogAdv5 = true">底部位置</LhButton>
  <LhDialog v-model="dialogAdv5" title="底部位置" position="bottom">
    <p>position 为 bottom 时对话框贴近视口底部展示。</p>
  </LhDialog>
  <!-- 頂部偏移+層級 -->
  <LhButton @click="dialogAdv6 = true">頂部偏移 + 層級</LhButton>
  <LhDialog v-model="dialogAdv6" title="頂部偏移 + 層級" position="top" top="10vh" :z-index="3000">
    <p>top 调整距视口顶部的距离，z-index 控制层叠顺序。</p>
  </LhDialog>
  <!-- 內容置中 -->
  <LhButton @click="dialogAdv7 = true">內容置中（center）</LhButton>
  <LhDialog v-model="dialogAdv7" title="內容置中" center>
    <p>center 让標題与內容置中显示（兼容旧版，新代码建议使用 position）。</p>
    <template #footer>
      <LhButton @click="dialogAdv7 = false">取消</LhButton>
      <LhButton type="primary" @click="dialogAdv7 = false">確定</LhButton>
    </template>
  </LhDialog>
</template>
```

```vue options
<script>
import { LhButton, LhDialog } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhDialog },
  data() {
    return {
      dialogAdv4: false,
      dialogAdv5: false,
      dialogAdv6: false,
      dialogAdv7: false,
    }
  },
}
</script>

<template>
  <!-- 全螢幕 -->
  <LhButton @click="dialogAdv4 = true">全屏</LhButton>
  <LhDialog v-model="dialogAdv4" title="全螢幕對話框" fullscreen>
    <p>fullscreen 时对话框铺满整个视口。</p>
  </LhDialog>
  <!-- 底部位置 -->
  <LhButton @click="dialogAdv5 = true">底部位置</LhButton>
  <LhDialog v-model="dialogAdv5" title="底部位置" position="bottom">
    <p>position 为 bottom 时对话框贴近视口底部展示。</p>
  </LhDialog>
  <!-- 頂部偏移+層級 -->
  <LhButton @click="dialogAdv6 = true">頂部偏移 + 層級</LhButton>
  <LhDialog v-model="dialogAdv6" title="頂部偏移 + 層級" position="top" top="10vh" :z-index="3000">
    <p>top 调整距视口顶部的距离，z-index 控制层叠顺序。</p>
  </LhDialog>
  <!-- 內容置中 -->
  <LhButton @click="dialogAdv7 = true">內容置中（center）</LhButton>
  <LhDialog v-model="dialogAdv7" title="內容置中" center>
    <p>center 让標題与內容置中显示（兼容旧版，新代码建议使用 position）。</p>
    <template #footer>
      <LhButton @click="dialogAdv7 = false">取消</LhButton>
      <LhButton type="primary" @click="dialogAdv7 = false">確定</LhButton>
    </template>
  </LhDialog>
</template>
```

## Dialog API

### Props

| 屬性名            | 說明               | 類型               | 預設值   |
| ----------------- | ------------------ | ------------------ | -------- |
| modelValue | 是否顯示對話框 | `boolean` | `false` |
| title | 對話框標題 | `string` | `''` |
| width | 對話框寬度 | `string \| number` | `'480px'` |
| fullscreen | 是否全螢幕 | `boolean` | `false` |
| showClose | 是否顯示關閉按鈕 | `boolean` | `true` |
| closeOnClickModal | 點選遮罩層是否關閉 | `boolean` | `true` |
| closeOnPressEscape | 按 ESC 是否關閉 | `boolean` | `true` |
| draggable | 是否可拖曳 | `boolean` | `false` |
| center | 是否置中顯示（相容舊版，建議使用 position） | `boolean` | `false` |
| position | 彈窗位置：top / center / bottom | `"top" \| "center" \| "bottom"` | `'center'` |
| lockScroll | 是否鎖定捲動 | `boolean` | `true` |
| beforeClose | 關閉前回呼 | `(done: () => void) => void` | — |
| top | 頂部距離(px) | `string` | `'15vh'` |
| zIndex | z-index | `number` | — |
| themeVars | 元件級主題變數，覆寫 ConfigProvider 設定 | `{ [x: string]: string; }` | — |
| bgPattern | 元件級背景花紋，覆寫 ConfigProvider 設定 | `string` | — |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### Events

| 事件名            | 說明         | 回呼參數           |
| ----------------- | ------------ | ------------------ |
| update:modelValue | 顯示狀態改變 | `(value: boolean)` |
| open              | 開啟動畫結束 | —                  |
| close             | 關閉動畫結束 | —                  |
| opened            | 對話框完全開啟後觸發 | —                  |
| closed            | 對話框完全關閉後觸發 | —                  |

### Slots

| 插槽名  | 說明           |
| ------- | -------------- |
| default | 對話框內容     |
| header  | 對話框標題區域 |
| footer  | 對話框底部區域 |


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## 類型定義

本元件對外匯出的 TypeScript 類型結構如下（自動提取自 `packages/components/dialog/src/types.ts` 與 `@lh-ui/share/core/*` 原始碼，點選各條目展開檢視完整定義；屬性說明見上方 Props 表）：

<details id="type-LhDialogProps">
<summary><code>LhDialogProps</code></summary>

```ts
/**
 * Dialog 元件 Props
 */
export interface LhDialogProps {
  /** 是否顯示 */
  modelValue?: boolean
  /** 標題 */
  title?: string
  /** 寬度 */
  width?: string | number
  /** 是否全螢幕 */
  fullscreen?: boolean
  /** 是否顯示關閉按鈕 */
  showClose?: boolean
  /** 點選遮罩是否關閉 */
  closeOnClickModal?: boolean
  /** 按 ESC 是否關閉 */
  closeOnPressEscape?: boolean
  /** 是否可拖曳 */
  draggable?: boolean
  /** 是否置中顯示（相容舊版，建議使用 position） */
  center?: boolean
  /** 彈窗位置：top / center / bottom */
  position?: 'top' | 'center' | 'bottom'
  /** 是否鎖定捲動 */
  lockScroll?: boolean
  /** 關閉前回呼 */
  beforeClose?: (done: () => void) => void
  /** 頂部距離(px) */
  top?: string
  /** z-index */
  zIndex?: number
  /** 元件級主題變數，覆寫 ConfigProvider 設定 */
  themeVars?: Record<string, string>
  /** 元件級背景花紋，覆寫 ConfigProvider 設定 */
  bgPattern?: string
  /** sx 快速版面配置屬性 */
  sx?: LhSxProps
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const visible = ref(false)
const locale = ref('zh-CN')
const i18nVisible = ref(false)
const messages = computed(() => (locale.value === 'zh-CN' ? zhCN : enUS))

const dialogVisible1 = ref(false)
const dialogVisible2 = ref(false)
const dialogVisible3 = ref(false)
const dialogThemeVisible = ref(false)
const dialogAdv1 = ref(false)
const dialogAdv2 = ref(false)
const dialogAdv3 = ref(false)
const dialogAdv4 = ref(false)
const dialogAdv5 = ref(false)
const dialogAdv6 = ref(false)
const dialogAdv7 = ref(false)

function handleAdvBeforeClose(done: () => void) {
  setTimeout(done, 500)
}

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>
