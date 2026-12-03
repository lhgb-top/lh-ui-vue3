# List 滾動列表

捲動列表觸底載入：觸底判定與狀態機（idle → loading → finished / error）全部消費
`@lh-ui/share/core/list`；捲動容器自動探測（最近可捲動祖先，無則 window），
rAF 節流一幀一查。loading 指示重用 spinner 元件。

## 基礎用法

<DemoBlock title="基礎用法（觸底載入 + 沒有更多）">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">訂單 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">已載入 {{ items.length }} 條，捲動到底觸發 load（每頁 8 條，共 20 條）</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) {
      items.value.push(items.value.length + 1)
    }
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">订单 {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { items: [], loading: false, finished: false, error: false }
  },
  methods: {
    onLoad() {
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">订单 {{ item }}</div>
  </LhList>
</div>
</template>
```

## 錯誤與空態

<DemoBlock title="載入失敗（點擊重試）與空態文案">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="暫無訂單" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">訂單 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">第一次觸底模擬失敗（點擊「點擊重試」復原），資料為空時顯示 emptyText</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)
const attempts = ref(0)

function onFailLoad() {
  attempts.value += 1
  if (attempts.value === 1) {
    failError.value = true
    return
  }
  failFinished.value = true
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="暂无订单" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">订单 {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { failItems: [], failError: false, failFinished: false, attempts: 0 }
  },
  methods: {
    onFailLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.failError = true
        return
      }
      this.failFinished = true
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="暂无订单" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">订单 {{ item }}</div>
  </LhList>
</div>
</template>
```

## List API

### Props

| 屬性名 | 說明 | 類型 | 預設值 |
| --- | --- | --- | --- |
| loading | 載入中（拉資料前置 true，完成後置 false） | `boolean` | `false` |
| finished | 沒有更多（底部算繪語言包文案或 finished 插槽） | `boolean` | `false` |
| error | 載入失敗（底部算繪重試入口） | `boolean` | `false` |
| offset | 觸底提前量 px | `number` | `100` |
| immediateCheck | 掛載後立即執行一次觸底檢查 | `boolean` | `true` |
| emptyText | 空態文案（finished 且無內容時算繪） | `string` | — |
| ariaLabel | 無障礙名稱 | `string` | — |
| sx | 快速版面配置屬性 | `LhSxProps` | — |

### Events

| 屬性名 | 說明 | 類型 |
| --- | --- | --- |
| load | 觸底（使用方拉資料後改 loading / finished） | `[]` |
| update:error | 重試點擊回寫（error 受控清零） | `(value: boolean)` |

### Slots

| 屬性名 | 說明 |
| --- | --- |
| default | 列表內容 |
| loading | 載入中指示（預設 spinner） |
| finished | 「沒有更多了」文案（預設走語言包 `list.finished`） |
| error | 錯誤區（預設「載入失敗，點擊重試」重試入口） |
| empty | 空態（預設算繪 emptyText） |

### 無障礙

- 根元素 `aria-busy` 反映載入中；可達名稱取 `ariaLabel`

<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) items.value.push(items.value.length + 1)
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)

function onFailLoad() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    if (!failError.value && !failFinished.value) {
      // 第一次模擬失敗，重試後拉到空資料收尾
      failError.value = true
    } else if (!failFinished.value) {
      failError.value = false
      failFinished.value = true
    }
  }, 500)
}
</script>

<style scoped>
.list-demo-scroll {
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.list-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
