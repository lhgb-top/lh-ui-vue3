# تحديث بالسحب PullRefresh

تحديث بالسحب: آلة حالة الإيماءة pulling → loosing → loading → success، وحسابات تخميد
الإزاحة (`dampenPull`) وحكم القمة (`canPull`) تُستهلك بالكامل من المنطق النقي في
`@lh-ui/share/core/pull-refresh`. تكتب أطراف الويب الثلاثة إيماءات اللمس يدويًا؛
ويستخدم uniapp/wxapp تعيين أحداث scroll-view refresher؛
ويستخدم alipay `onPullDownRefresh` على مستوى الصفحة (مسجَّل كاستخدام على مستوى الصفحة).

## الاستخدام الأساسي

<DemoBlock title="تحديث بالسحب (يُطلق عند الإفلات + تلميح نجاح)">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">عنصر {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }} عنصرًا · تم التحديث {{ times }} مرة</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false // ضبط false بعد السحب، وإعادة الضبط تلقائيًا بعد تلميح النجاح
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">عنصر {{ item }}</div>
  </LhPullRefresh>
</template>
```

## رأس مخصّص

تستبدل الفتحة المسماة `head` تلميح النص الافتراضي (معامل النطاق `{ state }`):

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">جارٍ التحميل…</span>
    <span v-else>{{ state === 'loosing' ? 'أفلت للتحديث' : 'اسحب للأسفل للتحديث' }}</span>
  </template>
  <div>المحتوى</div>
</LhPullRefresh>
```

## تعطيل

```vue
<LhPullRefresh :model-value="false" disabled />
```

## الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | جارٍ التحديث (مُتحكَّم به، v-model؛ تضبطه الجهة المستخدمة false بعد سحب البيانات) | `boolean` | `false` |
| headHeight | ارتفاع الرأس / عتبة الإطلاق px | `number` | `50` |
| pullingText | تلميح السحب للأسفل (عند عدم تمريره يُلجأ إلى حزمة اللغة pullRefresh.pulling) | `string` | — |
| loosingText | تلميح الإفلات (عند عدم تمريره يُلجأ إلى حزمة اللغة pullRefresh.loosing) | `string` | — |
| loadingText | تلميح أثناء التحديث (عند عدم تمريره يُلجأ إلى حزمة اللغة pullRefresh.loading) | `string` | — |
| successText | تلميح النجاح (عند عدم تمريره يُلجأ إلى حزمة اللغة pullRefresh.success) | `string` | — |
| disabled | تعطيل السحب للأسفل | `boolean` | `false` |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

## الأحداث

| الحدث | الوصف | الحِمْل |
| --- | --- | --- |
| update:modelValue | تغيّر حالة التحديث (كتابة بدء / انتهاء التحديث، مسار v-model) | `value: boolean` |
| refresh | الإفلات بعد تجاوز عتبة السحب للقمة: تضبط الجهة المستخدمة modelValue=false بعد سحب البيانات | — |

## الفتحات

| الاسم | الوصف |
| --- | --- |
| default | محتوى الصفحة |
| head | رأس مخصّص (معامل النطاق `{ state }`) |

## إمكانية الوصول

يعكس العنصر الجذري `aria-busy` حالة التحديث.

## الفروق بين الأطراف

- أطراف الويب الثلاثة: إيماءات اللمس (اكتشاف تلقائي لأقرب سلف قابل للتمرير، وتتجنب
  التمرير عندما يكون scrollTop غير صفر)؛ ولا يُدعم سحب الفأرة على سطح المكتب،
  وللتشغيل الحتمي اضبط `modelValue=true` مباشرة
- uniapp / wxapp: تعيين أحداث `refresher-enabled` /
  `refresher-triggered` في scroll-view (دون كتابة الإيماءات يدويًا)
- alipay: لا يوجد scroll-view refresher، بل `onPullDownRefresh` على مستوى الصفحة
  (مسجَّل كاستخدام على مستوى الصفحة)

<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref<number[]>([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false
  }, 800)
}
</script>

<style scoped>
.pull-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.pull-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
