# منتقي التاريخ DatePicker

`LhDatePicker` مكوّن منتقي للتاريخ والوقت، يدعم أوضاع اختيار متعددة مثل اليوم والشهر والسنة.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي">
  <LhDatePicker v-model="baseDate" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const baseDate = ref(new Date(2024, 0, 1))
</script>

<template>
  <LhDatePicker v-model="baseDate" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      baseDate: new Date(2024, 0, 1),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="baseDate" />
</template>
```

## حالة التعطيل

<DemoBlock title="حالة التعطيل">
  <LhDatePicker v-model="disabledDate" disabled />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const disabledDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="disabledDate" disabled />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      disabledDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="disabledDate" disabled />
</template>
```

## تنسيق التاريخ

<DemoBlock title="تنسيق التاريخ">
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const formatDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      formatDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</template>
```

## زر المسح

<DemoBlock title="زر المسح">
  <LhDatePicker v-model="clearDate" clearable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const clearDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="clearDate" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      clearDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="clearDate" clearable />
</template>
```

## الحجم

<DemoBlock title="الحجم">
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const smallDate = ref(new Date())
const mediumDate = ref(new Date())
const largeDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      smallDate: new Date(),
      mediumDate: new Date(),
      largeDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</template>
```

## وضع الاختيار

يدعم `mode` القيم `'date'` (افتراضي) / `'month'` / `'year'`. ويؤدي النقر على العنوان داخل اللوحة إلى النزول مستوىً مستوى: اليوم ← الشهر ← السنة؛ وفي وضعَي الشهر/السنة تفتح اللوحة مباشرةً على الشبكة المقابلة، ويؤدي النقر إلى التحديد والإغلاق (دون أزرار سفلية).

<DemoBlock title="وضعا الشهر والسنة">
  <div class="demo-row">
    <LhDatePicker v-model="monthDate" mode="month" />
    <LhDatePicker v-model="yearDate" mode="year" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const monthDate = ref(new Date())
const yearDate = ref(new Date(2024, 0, 1))
</script>

<template>
  <LhDatePicker v-model="monthDate" mode="month" />
  <LhDatePicker v-model="yearDate" mode="year" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      monthDate: new Date(),
      yearDate: new Date(2024, 0, 1),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="monthDate" mode="month" />
  <LhDatePicker v-model="yearDate" mode="year" />
</template>
```

## العنصر النائب والقراءة فقط والتخصيص

يخصّص `placeholder` النص النائب؛ ويجعل `readonly` الحقل للقراءة فقط (تُفحص اللوحة دون القدرة على الاختيار)؛ ويخصّص `range-separator` فاصل المجال؛ ويضيف `cell-class-name` صنفًا مخصصًا لخلايا التاريخ؛ ويخصّص `popper-class` نمط اللوحة.

<DemoBlock title="placeholder / readonly / range-separator">
  <LhDatePicker v-model="dp1" placeholder="يرجى اختيار تاريخ تسجيل الوصول" />
  <LhDatePicker :model-value="dp2" readonly />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const dp1 = ref(null)
const dp2 = ref(new Date())
</script>

<template>
  <!-- نص نائب -->
  <LhDatePicker v-model="dp1" placeholder="يرجى اختيار تاريخ تسجيل الوصول" />
  <!-- قراءة فقط -->
  <LhDatePicker :model-value="dp2" readonly />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      dp1: null,
      dp2: new Date(),
    }
  },
}
</script>

<template>
  <!-- نص نائب -->
  <LhDatePicker v-model="dp1" placeholder="يرجى اختيار تاريخ تسجيل الوصول" />
  <!-- قراءة فقط -->
  <LhDatePicker :model-value="dp2" readonly />
</template>
```

## واجهة برمجة تطبيقات DatePicker

> **ملاحظة**: اختيار `datetime` والمجال لديهما حاليًا **نوعٌ مُرحَّل فقط دون واجهة اختيار مقابلة** (أعمدة الوقت ولوحة المجال غير منفَّذة،
> راجع سجلّ العائلة P-08). وعند تمرير قيمة مجال `[Date, Date]` من الخارج تُعرض اللوحة بشكل سليم، لكن التأكيد داخل اللوحة لا يتجاوز قيمة المجال.

| الخاصية | الوصف | النوع | الافتراضي |
| --------------- | ---------------- | ------------------------------------------------------ | ----------- |
| modelValue | التاريخ المرتبط | `Date \| [Date, Date]` | `null` |
| mode | وضع الاختيار | `"date" \| "month" \| "year" \| "datetime"` | `'date'` |
| size | الحجم | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | ما إذا كان معطّلًا | `boolean` | `false` |
| clearable | ما إذا كان زر المسح يُعرض | `boolean` | `true` |
| placeholder | النص النائب (عند عدم تمريره يُولَّد وفق format، وتُؤخذ القيمة من حزمة اللغة `datepicker.year/month`) | `string` | `''` |
| format | تنسيق التاريخ | `string` | `'yyyy-MM-dd'` |
| readonly | حقل الإدخال للقراءة فقط | `boolean` | `true` |
| rangeSeparator | فاصل المجال | `string` | `'~'` |
| cellClassName | — | `(date: Date) => string` | — |
| popperClass | — | `string` | — |
| sx | خصائص التخطيط السريع (مثل `{ mt: 2, w: '50%' }`)، تُحوّل إلى أنماط سطرية تُطبَّق على العنصر الجذري للمُشغِّل (لا تتأثر لوحة القائمة المنبثقة) | `LhSxProps` | — |

## أحداث DatePicker

| الحدث | الوصف | النوع |
| ------------------ | ---------------- | ------------------------------------- |
| update:model-value | يُطلق عند تغيّر القيمة | `(value: Date \| [Date, Date]) => void` |
| change | يُطلق عند تأكيد تغيّر القيمة | `(value: Date \| [Date, Date]) => void` |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن خارجيًا (مستخرَجة تلقائيًا من `packages/components/date-picker/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لعرض التعريف كاملًا؛ وصف الخصائص في جدول الخصائص أعلاه):

<details id="type-LhDatePickerProps">
<summary><code>LhDatePickerProps</code></summary>

```ts
export interface LhDatePickerProps {
  modelValue?: Date | [Date, Date] | null
  mode?: LhDatePickerMode
  size?: LhComponentSize
  disabled?: boolean
  clearable?: boolean
  placeholder?: string
  format?: string
  readonly?: boolean
  rangeSeparator?: string
  cellClassName?: (date: Date) => string
  popperClass?: string
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhDatePickerMode">
<summary><code>LhDatePickerMode</code> <sub>(مأخوذ من @lh-ui/share/core/date-picker)</sub></summary>

```ts
/**
 * أوضاع DatePicker
 */
export type LhDatePickerMode = 'date' | 'month' | 'year' | 'datetime'
```

</details>

<details id="type-LhComponentSize">
<summary><code>LhComponentSize</code> <sub>(مأخوذ من @lh-ui/share/core/shared)</sub></summary>

```ts
export type LhComponentSize = (typeof LH_SIZE_CONST)[keyof typeof LH_SIZE_CONST]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'

const baseDate = ref(new Date(2024, 0, 1))
const disabledDate = ref(new Date(2024, 0, 1))
const formatDate = ref(new Date())
const clearDate = ref(new Date())
const smallDate = ref(new Date())
const mediumDate = ref(new Date())
const largeDate = ref(new Date())
const monthDate = ref(new Date())
const yearDate = ref(new Date(2024, 0, 1))
const dp1 = ref(null)
const dp2 = ref(new Date())
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
