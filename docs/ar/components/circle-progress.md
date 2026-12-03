# CircleProgress تقدّم دائري

تقدّم دائري: يتتبع `viewBox` تكبير/تصغير `size` بنفس النسبة (لم يعد لوحةً ثابتة 100×100
كما في شكل circle لدى مكوّن progress)، ويُحسَب نصف القطر والمحيط و`stroke-dasharray`
بالكامل بواسطة منطق نقي من `@lh-ui/share/core/circle-progress`
(`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`)،
دون أي تفرّق بصري. يدعم اللون المتدرّج (`color` كمصفوفة)، وزاوية بداية مخصّصة (`startAngle`)،
والاتجاه المعاكس (`clockwise`)، وأطراف الخط (`linecap`)، وتنسيق النص (`format`).

## الاستخدام الأساسي

<DemoBlock title="نسبة مئوية مُتحكَّم بها">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// مكوّن مُتحكَّم به بالكامل: لا يُطلق أحداثًا، وتُحرَّك النسبة المئوية بحالة خارجية
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## لون متدرّج

عند تمرير `color` كمصفوفة (عنصران أو أكثر)، يُصوِّر المكوّن `linearGradient` وحيدًا داخل `defs`
(المعرّف مشتقّ من uid الخاص بالمثيل، فلا تتعارض المثيلات المتعددة)، وتتطابق النهايتان مع طرفي المصفوفة:

<DemoBlock title="حلقة تقدّم متدرّجة">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## الاتجاه المعاكس وزاوية البداية

عند `clockwise=false` يُلحَق `scaleX(-1)` كمرآة بـ svg؛ ويعتبر `startAngle` اتجاه الساعة 12
نقطة الصفر، وإيجابيًا مع اتجاه عقارب الساعة (0 = الأعلى، 90 = الساعة 3، 180 = الأسفل، 270 = الساعة 9):

<DemoBlock title="الاتجاه ونقطة البداية">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## نص مخصّص ولون المسار

ينسّق `format` النص الافتراضي؛ وتتجاوز الفتحة الافتراضية النص بالكامل؛ ويمرّر `trackColor` لون خط المسار
(عند عدم تمريره يُلجأ إلى الرمز `--lh-bg-color-disabled`):

<DemoBlock title="النص والمسار">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `اكتمل ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">التقدّم {{ percentage }} نقطة</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## واجهة برمجة تطبيقات CircleProgress

### خصائص CircleProgress

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | نسبة التقدّم 0-100 (مُتحكَّم بها، الافتراضي 0، وتُثبَّت تلقائيًا عند التجاوز) | `number` | `0` |
| size | حجم الحلقة px (القطر) | `number` | `120` |
| strokeWidth | عرض الخط px | `number` | `6` |
| color | لون التقدّم: سلسلة لون واحد أو مصفوفة ألوان متدرّجة (عنصران أو أكثر تكون طرفي التدرّج) | `string \| string[]` | — |
| trackColor | لون المسار (عند عدم تمريره يُلجأ إلى رمز lh-circle-progress-track) | `string` | — |
| clockwise | مع اتجاه عقارب الساعة (الافتراضي true) | `boolean` | `true` |
| startAngle | زاوية البداية (درجات، 0 = اتجاه الساعة 12، وإيجابية مع عقارب الساعة) | `number` | `0` |
| showText | إظهار نص النسبة المئوية الافتراضي | `boolean` | `true` |
| format | تنسيق النص (الافتراضي نسبة مئوية مقرّبة) | `LhCircleProgressFormatter` | — |
| linecap | شكل طرف الخط (الافتراضي round) | `LhCircleProgressLinecap` | `'round'` |
| label | اسم إمكانية الوصول | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### فتحات CircleProgress

| الفتحة | الوصف | معاملات النطاق |
| --- | --- | --- |
| default | تجاوز نص النسبة المئوية الافتراضي | `{ percentage: number }` |

### إمكانية الوصول

العنصر الجذري هو `role="progressbar"`، ويحمل `aria-valuemin=0` / `aria-valuemax=100` /
`aria-valuenow=النسبة بعد التثبيت`؛ ويعمل `label` كاسم قابل للوصول (يُستحسن تمريره إلزاميًا عند غياب نص مرئي).
حاوية النص تحمل `pointer-events: none` فلا تتداخل مع التفاعل.

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
