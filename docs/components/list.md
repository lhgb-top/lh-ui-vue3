# List 滚动列表

滚动列表触底加载：触底判定与状态机（idle → loading → finished / error）全部消费
`@lh-ui/share/core/list`；滚动容器自动探测（最近可滚动祖先，无则 window），
rAF 节流一帧一查。loading 指示复用 spinner 组件。

## 基础用法

<DemoBlock title="基础用法（触底加载 + 没有更多）">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">订单 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">已加载 {{ items.length }} 条，滚动到底触发 load（每页 8 条，共 20 条）</p>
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

## 错误与空态

<DemoBlock title="加载失败（点击重试）与空态文案">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="暂无订单" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">订单 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">第一次触底模拟失败（点击「点击重试」恢复），数据为空时展示 emptyText</p>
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

| 属性名 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| loading | 加载中（拉数据前置 true，完成后置 false） | `boolean` | `false` |
| finished | 没有更多（底部渲染语言包文案或 finished 插槽） | `boolean` | `false` |
| error | 加载失败（底部渲染重试入口） | `boolean` | `false` |
| offset | 触底提前量 px | `number` | `100` |
| immediateCheck | 挂载后立即执行一次触底检查 | `boolean` | `true` |
| emptyText | 空态文案（finished 且无内容时渲染） | `string` | — |
| ariaLabel | 无障碍名称 | `string` | — |
| sx | 快速布局属性 | `LhSxProps` | — |

### Events

| 属性名 | 说明 | 类型 |
| --- | --- | --- |
| load | 触底（使用方拉数据后改 loading / finished） | `[]` |
| update:error | 重试点击回写（error 受控清零） | `(value: boolean)` |

### Slots

| 属性名 | 说明 |
| --- | --- |
| default | 列表内容 |
| loading | 加载中指示（默认 spinner） |
| finished | 「没有更多了」文案（默认走语言包 `list.finished`） |
| error | 错误区（默认「加载失败，点击重试」重试入口） |
| empty | 空态（默认渲染 emptyText） |

### 无障碍

- 根元素 `aria-busy` 反映加载中；可达名称取 `ariaLabel`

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
      // 第一次模拟失败，重试后拉到空数据收尾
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
