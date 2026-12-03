# قائمة List

قائمة تمرير مع تحميل عند بلوغ القاع: يُستهلك حكم بلوغ القاع وآلة الحالة
(idle → loading → finished / error) بالكامل من `@lh-ui/share/core/list`؛ ويُكتشف
وعاء التمرير تلقائيًا (أقرب سلف قابل للتمرير، وإلا فـ window)، مع تقييد بإطار rAF يُفحَص
كل إطار. ويُعاد استخدام مؤشّر التحميل من مكوّن spinner.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي (تحميل عند بلوغ القاع + لا يوجد المزيد)">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">طلب {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">تم تحميل {{ items.length }} عنصر، ويُطلَع load عند بلوغ القاع (8 عناصر لكل صفحة، 20 عنصرًا إجمالًا)</p>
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
    <div v-for="item in items" :key="item" class="list-demo-item">طلب {{ item }}</div>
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
    <div v-for="item in items" :key="item" class="list-demo-item">طلب {{ item }}</div>
  </LhList>
</div>
</template>
```

## الخطأ والحالة الفارغة

<DemoBlock title="فشل التحميل (نقر لإعادة المحاولة) ونص الحالة الفارغة">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="لا توجد طلبات" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">طلب {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">محاكاة فشل عند أول بلوغ للقاع (انقر «انقر لإعادة المحاولة» للاستئناف)، وعند فراغ البيانات يُعرض emptyText</p>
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
  <LhList :error="failError" :finished="failFinished" empty-text="لا توجد طلبات" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">طلب {{ item }}</div>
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
  <LhList :error="failError" :finished="failFinished" empty-text="لا توجد طلبات" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">طلب {{ item }}</div>
  </LhList>
</div>
</template>
```

## واجهة برمجة تطبيقات List

### الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| loading | جارٍ التحميل (يُضبَط true قبل سحب البيانات، وfalse بعده) | `boolean` | `false` |
| finished | لا يوجد المزيد (يُصوَّر في القاع نص حزمة اللغة أو فتحة finished) | `boolean` | `false` |
| error | فشل التحميل (يُصوَّر في القاع مدخل إعادة المحاولة) | `boolean` | `false` |
| offset | مقدمة بلوغ القاع px | `number` | `100` |
| immediateCheck | تنفيذ فحص بلوغ القاع مرة واحدة فور التركيب | `boolean` | `true` |
| emptyText | نص الحالة الفارغة (يُصوَّر عندما يكون finished ولا يوجد محتوى) | `string` | — |
| ariaLabel | اسم إمكانية الوصول | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### الأحداث

| الخاصية | الوصف | النوع |
| --- | --- | --- |
| load | بلوغ القاع (بعد سحب البيانات تغيّر loading / finished) | `[]` |
| update:error | كتابة إعادة المحاولة (تصفير error المُتحكَّم به) | `(value: boolean)` |

### الفتحات

| الخاصية | الوصف |
| --- | --- |
| default | محتوى القائمة |
| loading | مؤشّر التحميل (افتراضي spinner) |
| finished | نص «لا يوجد المزيد» (يُلجأ افتراضيًا إلى حزمة اللغة `list.finished`) |
| error | منطقة الخطأ (افتراضيًا مدخل إعادة المحاولة «فشل التحميل، انقر لإعادة المحاولة») |
| empty | الحالة الفارغة (تُصوَّر افتراضيًا emptyText) |

### إمكانية الوصول

- يعكس العنصر الجذري `aria-busy` حالة التحميل؛ والاسم القابل للوصول مأخوذ من `ariaLabel`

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
      // محاكاة فشل أول مرة، ثم سحب بيانات فارغة بعد إعادة المحاولة للإنهاء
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
