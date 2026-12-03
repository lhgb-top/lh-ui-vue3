# مخطط Chart

`LhChart` مكوّن مخططات مطوَّر داخليًا دون أي تبعيات خارجية: خمسة أنواع — خطّي وعمودي ومساحي ودائري وحلقي،
قائم على محرّك تصيير SVG نقي مستقل عن إطار العمل (`@lh-ui/share/core/chart`)، وتسلك ألوان السلاسل متغيرات
CSS `--lh-chart-*`، فتتّحد طبيعيًا مع السمتين الفاتحة والداكنة ومع التجاوز على مستوى المكوّن عبر `ConfigProvider`.
حجمه يعادل نحو 6% من حل ECharts حسب الحاجة.

## الاستخدام الأساسي (مخطط خطّي)

<DemoBlock title="مخطط خطّي type=«line»: وسوم الفئات + سلاسل متعددة">
  <LhChart
    type="line"
    :data="{
      labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
      series: [
        { name: 'الإيرادات', data: [30, 60, 45, 80, 65, 95] },
        { name: 'التكاليف', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
      series: [
        { name: 'الإيرادات', data: [30, 60, 45, 80, 65, 95] },
        { name: 'التكاليف', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
      series: [
        { name: 'الإيرادات', data: [30, 60, 45, 80, 65, 95] },
        { name: 'التكاليف', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

## المخطط العمودي والتكديس

<DemoBlock title="مخطط عمودي type=«bar»: stack يفعّل التكديس، round يفعّل الأعمدة بزوايا مدورة">
  <LhChart
    type="bar"
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'شرق الصين', data: [120, 150, 140, 180] },
        { name: 'شمال الصين', data: [80, 95, 110, 130] },
      ],
    }"
  />
  <LhChart
    type="bar"
    stack
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'شرق الصين', data: [120, 150, 140, 180] },
        { name: 'شمال الصين', data: [80, 95, 110, 130] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'شرق الصين', data: [120, 150, 140, 180] },
        { name: 'شمال الصين', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'شرق الصين', data: [120, 150, 140, 180] },
        { name: 'شمال الصين', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

## المخطط المساحي والمنحنيات الناعمة

<DemoBlock title="مخطط مساحي type=«area» + smooth: منحنى بيزير تكعيبي رتيب يمنع تجاوز الذروة">
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
      series: [{ name: 'المستخدمون النشطون', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
      series: [{ name: 'المستخدمون النشطون', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
      series: [{ name: 'المستخدمون النشطون', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

## المخطط الدائري والحلقي

<DemoBlock title="مخطط دائري / حلقي type=«pie»«donut»: يأخذ السلسلة الأولى، ويمكن إخفاء الشرائح بالنقر على وسيلة الإيضاح">
  <LhChart
    type="donut"
    :data="{
      labels: ['وصول مباشر', 'محرك بحث', 'روابط خارجية', 'أخرى'],
      series: [{ name: 'مصدر الزيارات', data: [335, 310, 234, 135] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['وصول مباشر', 'محرك بحث', 'روابط خارجية', 'أخرى'],
      series: [{ name: 'مصدر الزيارات', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['وصول مباشر', 'محرك بحث', 'روابط خارجية', 'أخرى'],
      series: [{ name: 'مصدر الزيارات', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

## الحالة الفارغة والتحميل

<DemoBlock title="loading غطاء تحميل؛ البيانات الفارغة تُصوَّر كحالة فراغ">
  <LhChart
    :loading="true"
    :data="{
      labels: ['يناير', 'فبراير'],
      series: [{ name: 'الإيرادات', data: [30, 60] }],
    }"
  />
  <LhChart :data="{ labels: [], series: [] }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhChart } from '@lh-ui/vue3'

const loading = ref(true)
const data = ref({ labels: [], series: [] })
</script>

<template>
  <LhChart loading :data="data" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { loading: true, data: { labels: [], series: [] } }
  },
}
</script>

<template>
  <LhChart :loading="loading" :data="data" />
</template>
```

## واجهة برمجة تطبيقات Chart

### الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | نوع المخطط | `'line' \| 'bar' \| 'area' \| 'pie' \| 'donut'` | `'line'` |
| data | بيانات المخطط (وسوم الفئات + السلاسل؛ يأخذ pie / donut السلسلة الأولى) | `LhChartData` | — |
| height | ارتفاع اللوحة px | `number` | `320` |
| smooth | تنعيم الخط/المساحة (منحنى بيزير رتيب يمنع تجاوز الذروة) | `boolean` | `false` |
| stack | تكديس (bar / area فقط؛ القيم السالبة تُحتسب 0) | `boolean` | `false` |
| round | زوايا مدورة للأعمدة (bar فقط) | `boolean` | `false` |
| legend | وسيلة الإيضاح (النقر يُظهر/يُخفي السلاسل) | `boolean` | `true` |
| tooltip | طبقة تلميح عائمة (الالتزام بالفئة) | `boolean` | `true` |
| grid | خطوط الشبكة ووسوم المحاور | `boolean` | `true` |
| animated | حركة الدخول (التصيير الأول فقط) | `boolean` | `true` |
| precision | الحد الأقصى لمنازل القيم العشرية | `number` | `2` |
| innerRadius | نسبة نصف القطر الداخلي للقطاع (donut الافتراضي 0.6) | `number` | `0` |
| loading | غطاء التحميل | `boolean` | `false` |
| ariaLabel | اسم إمكانية الوصول (عند غيابه يُؤخَذ من البيانات) | `string` | — |
| themeVars | متغيرات السمة على مستوى المكوّن (تُضاف تلقائيًا البادئة `--lh-`) | `Record<string, string>` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### الأحداث

| الحدث | الوصف | معاملات الاستدعاء |
| --- | --- | --- |
| legend-change | يُطلق عند النقر على وسيلة الإيضاح لتبديل إظهار السلسلة | `(legend: { name: string; hidden: boolean }[])` |

### بنية بيانات data

```ts
interface LhChartData {
  /** وسوم الفئات؛ عند غيابها يُلجأ إلى الفهرسة */
  labels?: string[]
  /** سلاسل البيانات؛ يأخذ pie / donut السلسلة الأولى */
  series: { name: string; data: number[]; color?: string }[]
}
```

### إمكانية الوصول

- العنصر الجذري `role="img"` + `aria-label` (عند غياب `ariaLabel` يُلجأ إلى نوع المخطط + أسماء السلاسل)
- جدول بيانات أصلي مُخفي بصريًا (`.lh-chart__sr-table`) يمكن لقارئ الشاشة قراءة جميع القيم منه مباشرة
- عناصر وسيلة الإيضاح هي `button` أصلية + `aria-pressed`، قابلة للتشغيل بلوحة المفاتيح
- عند تفعيل «تقليل الحركة» في النظام يتم تخطّي حركة الدخول تلقائيًا (`prefers-reduced-motion`)

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->
<!-- lh-types:end -->
