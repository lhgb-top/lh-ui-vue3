# تقويم Calendar

تقويم بعرض شهري. يعيد استخدام خوارزمية الشبكة الشهرية من DatePicker core، ويدعم قيود النطاق والتنقّل بشبكة مفاتيح الأسهم.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي">
  <LhCalendar v-model="date" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const date = ref(new Date())
</script>

<template>
  <LhCalendar v-model="date" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { date: new Date() }
  },
}
</script>

<template>
  <LhCalendar v-model="date" />
</template>
```

## فترة زمنية واختيار متعدد

يدعم `selection` ثلاثة أوضاع: `'single'` (افتراضي) / `'range'` (نقرتان لتحديد البداية والنهاية) / `'multiple'` (نقر لتبديل تواريخ متعددة).

<DemoBlock title="فترة زمنية">
  <LhCalendar v-model="span" selection="range" :panels="2" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const span = ref([new Date(2026, 8, 5), new Date(2026, 8, 20)])
</script>

<template>
  <LhCalendar v-model="span" selection="range" :panels="2" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { span: [new Date(2026, 8, 5), new Date(2026, 8, 20)] }
  },
}
</script>

<template>
  <LhCalendar v-model="span" selection="range" :panels="2" />
</template>
```

<DemoBlock title="اختيار متعدد">
  <LhCalendar v-model="dates" selection="multiple" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const dates = ref([new Date(2026, 8, 10)])
</script>

<template>
  <LhCalendar v-model="dates" selection="multiple" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { dates: [new Date(2026, 8, 10)] }
  },
}
</script>

<template>
  <LhCalendar v-model="dates" selection="multiple" />
</template>
```

## قيود النطاق القابل للاختيار

<DemoBlock title="قيد النطاق">
  <LhCalendar v-model="rangeDate" :range="range" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

// ملاحظة: تبدأ الأشهر في JS من 0، أي أن new Date(2026, 8, 1) هو 1 سبتمبر
const range = [new Date(2026, 8, 1), new Date(2026, 8, 28)]
const rangeDate = ref(new Date())
</script>

<template>
  <LhCalendar v-model="rangeDate" :range="range" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      // ملاحظة: تبدأ الأشهر في JS من 0، أي أن new Date(2026, 8, 1) هو 1 سبتمبر
      range: [new Date(2026, 8, 1), new Date(2026, 8, 28)],
      rangeDate: new Date(),
    }
  },
}
</script>

<template>
  <LhCalendar v-model="rangeDate" :range="range" />
</template>
```

## الشكل المطوي input

يضمّ `mode="input"` اللوحة الدائمة داخل حقل إدخال تنفتح عند النقر، موفّرًا المساحة العمودية. ويتحكم `panels` في عدد ألواح الأشهر بعد الانفتاح، ويخصّص `placeholder` النص النائب، ويحدد `close-on-select` ما إذا كانت تُطوى تلقائيًا بعد الاختيار.

<DemoBlock title="شكل input + لوحتان">
  <LhCalendar
    v-model="inputDate"
    mode="input"
    :panels="2"
    placeholder="يرجى اختيار تاريخ"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const inputDate = ref(new Date())
</script>

<template>
  <LhCalendar
    v-model="inputDate"
    mode="input"
    :panels="2"
    placeholder="يرجى اختيار تاريخ"
  />
</template>
```

```vue options
<script>
export default {
  data() {
    return { inputDate: new Date() }
  },
}
</script>

<template>
  <LhCalendar
    v-model="inputDate"
    mode="input"
    :panels="2"
    placeholder="يرجى اختيار تاريخ"
  />
</template>
```

<DemoBlock title="عدم الطي التلقائي بعد الاختيار">
  <LhCalendar
    v-model="inputDate2"
    mode="input"
    :close-on-select="false"
    placeholder="إبقاء اللوحة مفتوحة بعد الاختيار"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const inputDate2 = ref(new Date())
</script>

<template>
  <LhCalendar
    v-model="inputDate2"
    mode="input"
    :close-on-select="false"
    placeholder="إبقاء اللوحة مفتوحة بعد الاختيار"
  />
</template>
```

```vue options
<script>
export default {
  data() {
    return { inputDate2: new Date() }
  },
}
</script>

<template>
  <LhCalendar
    v-model="inputDate2"
    mode="input"
    :close-on-select="false"
    placeholder="إبقاء اللوحة مفتوحة بعد الاختيار"
  />
</template>
```

## API

### خصائص LhCalendar

| الخاصية | الوصف | النوع | الافتراضي |
|--------|------|------|--------|
| modelValue | التاريخ المختار حاليًا (v-model محكوم) | `Date \| Date[]` | — |
| selection | وضع الاختيار: فردي (افتراضي) / فترة زمنية (تاريخ البداية والنهاية) / متعدد | `"single" \| "range" \| "multiple"` | `'single'` |
| range | قيد نطاق التواريخ القابلة للاختيار | `[Date, Date]` | — |
| mode | شكل العرض | `"panel" \| "input"` | `'panel'` |
| panels | عدد ألواح الأشهر المعروضة معًا (مرتبة بـ flex مع الالتفاف) | `number` | `1` |
| placeholder | النص النائب في وضع input | `string` | — |
| closeOnSelect | ما إذا كانت اللوحة تُطوى تلقائيًا بعد الاختيار في وضع input | `boolean` | `true` |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### أحداث LhCalendar

| الحدث | الوصف | معاملات الاستدعاء |
|--------|------|----------|
| update:modelValue | يُطلق عند تغيّر القيمة المختارة (v-model) | `(value: Date \| Date[])` |
| change | يُطلق عند تغيّر القيمة المختارة | `(value: Date \| Date[])` |
| select | يُطلق عند اختيار تاريخ (بالنقر أو التنقّل بلوحة المفاتيح) | `(value: Date)` |

الفتحات: `cell` (خلية مخصصة)، `header` (الرأس).

## إمكانية الوصول

- دلالة الشبكة `role="grid"` (صفوف `row` وخلايا `gridcell`)، ويُعلَّم اليوم الحالي بـ `aria-current="date"`
- تنقل مفاتيح الأسهم بين التواريخ (±1 يوم / ±7 أيام)، وHome/End إلى طرفَي الصف، وPageUp/Down لتقليب الأشهر — موائمةً لنمط APG grid
- التواريخ خارج النطاق تُزال من التفاعل عبر `disabled` أصلي

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن خارجيًا (مستخرَجة تلقائيًا من `packages/components/calendar/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لعرض التعريف كاملًا؛ وصف الخصائص في جدول الخصائص أعلاه):

<details id="type-LhCalendarMode">
<summary><code>LhCalendarMode</code></summary>

```ts
/** شكل العرض: panel لوحة دائمة (افتراضي) / input لوحة مطوية تنفتح عند النقر على حقل الإدخال */
export type LhCalendarMode = 'panel' | 'input'
```

</details>

<details id="type-LhCalendarValue">
<summary><code>LhCalendarValue</code></summary>

```ts
/** يتغير شكل القيمة المحكومة وفق selection: فردي Date / فترة زمنية Date[] (طول 2: بداية ونهاية) / متعدد Date[].
 *  لا يُستخدم صف (tuple) من النوع [Date, Date]: فمصرّف SFC لا يستطيع استنتاج النوع وقت التشغيل من الصفوف، مما يسبب تحذيرًا في التحقق من الخصائص */
export type LhCalendarValue = Date | Date[]
```

</details>

<details id="type-LhCalendarProps">
<summary><code>LhCalendarProps</code></summary>

```ts
export interface LhCalendarProps {
  /** الاختيار الحالي (v-model محكوم؛ عند عدم تمريره يحتفظ المكوّن بحالة الاختيار داخليًا) */
  modelValue?: LhCalendarValue
  /** وضع الاختيار: فردي (افتراضي) / فترة زمنية (تاريخ البداية والنهاية) / متعدد */
  selection?: LhCalendarSelection
  /** قيد نطاق التواريخ القابلة للاختيار */
  range?: LhCalendarRange
  /** شكل العرض: panel لوحة دائمة (افتراضي) / input لوحة مطوية تنفتح عند النقر على حقل الإدخال */
  mode?: LhCalendarMode
  /** عدد ألواح الأشهر المعروضة معًا (مرتبة بـ flex مع الالتفاف) */
  panels?: number
  /** النص النائب في وضع input */
  placeholder?: string
  /** ما إذا كانت اللوحة تُطوى تلقائيًا بعد الاختيار في وضع input */
  closeOnSelect?: boolean
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhCalendarSelection">
<summary><code>LhCalendarSelection</code> <sub>(مأخوذ من @lh-ui/share/core/calendar)</sub></summary>

```ts
/** وضع الاختيار: فردي / فترة زمنية (بداية ونهاية) / متعدد */
export type LhCalendarSelection = 'single' | 'range' | 'multiple'
```

</details>

<details id="type-LhCalendarRange">
<summary><code>LhCalendarRange</code> <sub>(مأخوذ من @lh-ui/share/core/calendar)</sub></summary>

```ts
/** قيد نطاق التواريخ القابلة للاختيار */
export type LhCalendarRange = [Date, Date]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
const date = ref(new Date())
// تبدأ الأشهر من 0: أي 8 يعني سبتمبر
const range = [new Date(2026, 8, 1), new Date(2026, 8, 28)]
const rangeDate = ref(new Date())
const span = ref([new Date(2026, 8, 5), new Date(2026, 8, 20)])
const dates = ref([new Date(2026, 8, 10)])
const inputDate = ref(new Date())
const inputDate2 = ref(new Date())
</script>
