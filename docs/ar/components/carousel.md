# عرض دوار Carousel

عرض دوار أفقي: سحب باللمس (عتبتان: الإزاحة والسرعة)، تشغيل تلقائي (يتوقّف مؤقتًا أثناء المرور بالفأرة والسحب)،
وضعان: التفاف حلقي وتقييد عند الحواف، مؤشّرات نقطية (bottom في تدفّق المستند / overlay متراكبة) وأسهم لسطح المكتب.
تستهلك رياضيات ترقيم الصفحات بالكامل `@lh-ui/share/core/carousel`.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي (تشغيل تلقائي + loop)">
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">水墨 (رسم الحبر)</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">丹青 (الطلاء الصيني)</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">工笔 (الرسم الدقيق)</div>
  </LhCarousel>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCarousel } from '@lh-ui/vue3'
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>水墨 (رسم الحبر)</div>
    <div>丹青 (الطلاء الصيني)</div>
    <div>工笔 (الرسم الدقيق)</div>
  </LhCarousel>
</div>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>水墨 (رسم الحبر)</div>
    <div>丹青 (الطلاء الصيني)</div>
    <div>工笔 (الرسم الدقيق)</div>
  </LhCarousel>
</div>
</template>
```

## غير حلقي + أسهم سطح المكتب + مُتحكَّم به

<DemoBlock title="غير حلقي (يتوقّف عند الحواف) + أسهم + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">الصفحة الأولى</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">الصفحة الثانية</div>
  </LhCarousel>
</div>
<p class="demo-note">الصفحة الحالية: {{ page }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>الصفحة الأولى</div>
    <div>الصفحة الثانية</div>
  </LhCarousel>
</div>
<p>الصفحة الحالية: {{ page }}</p>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
  data() {
    return { page: 0 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>الصفحة الأولى</div>
    <div>الصفحة الثانية</div>
  </LhCarousel>
</div>
<p>الصفحة الحالية: {{ page }}</p>
</template>
```

## واجهة برمجة تطبيقات Carousel

### الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| v-model / modelValue | رقم الصفحة الحالية (مُتحكَّم به؛ عند عدم تمريره يعمل تلقائيًا بطريقة غير مُتحكَّم بها) | `number` | — |
| autoplay | فاصل التشغيل التلقائي بالمللي ثانية (0 / عدم التمرير = لا تشغيل تلقائي) | `number` | `0` |
| loop | التفاف حلقي | `boolean` | `true` |
| indicator | شكل المؤشّر | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | موضع المؤشّر | `"bottom" \| "overlay"` | `'bottom'` |
| height | الارتفاع px | `number` | `200` |
| showArrow | إظهار الأسهم (سطح المكتب) | `boolean` | `false` |
| disabled | تعطيل | `boolean` | `false` |
| ariaLabel | اسم إمكانية الوصول (عند عدم تمريره يُؤخَذ من بثّ رقم الصفحة) | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### الأحداث

| الخاصية | الوصف | النوع |
| --- | --- | --- |
| update:modelValue | كتابة رقم الصفحة المُتحكَّم به | `(value: number)` |
| change | تبديل الصفحة | `(value: number)` |

### الفتحات

| الخاصية | الوصف |
| --- | --- |
| default | محتوى صفحات العرض الدوّار (كل عقدة ابنة مباشرة تمثّل صفحة) |
| item | فتحة صفحة مسماة `{ index }` (بديلة عن default) |

### الطرق (ref)

| الطريقة | الوصف |
| --- | --- |
| prev() / next() | الصفحة السابقة / الصفحة التالية |
| goTo(index) | الانتقال إلى صفحة محددة |

### إمكانية الوصول

- العنصر الجذري `role="region"` + `aria-roledescription="carousel"`، والاسم القابل للوصول مأخوذ من `ariaLabel`
  أو نص بثّ رقم الصفحة؛ التنقّل بين الصفحات بمفتاحَي الأسهم؛ الصفحات غير الحالية تحمل `aria-hidden`

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
