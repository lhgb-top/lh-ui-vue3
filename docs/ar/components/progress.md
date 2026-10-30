# شريط التقدم Progress

يُستخدم `LhProgress` لعرض تقدّم مهمة أو سعة، بشكليه الخطي والدائري، مع إمكانية تخصيص اللون والنص.

## الاستخدام الأساسي

<DemoBlock title="شريط تقدم خطي">
  <LhProgress :percentage="60" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhProgress :percentage="60" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhProgress :percentage="60" />
</template>
```

## الحالة

<DemoBlock title="normal / success / warning / exception، بلوغ 100 يحوّلها تلقائيًا إلى success">
  <div style="display: flex; flex-direction: column; gap: 12px">
    <LhProgress :percentage="100" />
    <LhProgress :percentage="80" status="warning" />
    <LhProgress :percentage="40" status="exception" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <LhProgress :percentage="100" />
    <LhProgress :percentage="80" status="warning" />
    <LhProgress :percentage="40" status="exception" />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <LhProgress :percentage="100" />
    <LhProgress :percentage="80" status="warning" />
    <LhProgress :percentage="40" status="exception" />
  </div>
</template>
```

## لون ونص مخصّصان

<DemoBlock title="color يقبل سلسلة أو دالة، وformat يخصّص النص">
  <div style="display: flex; flex-direction: column; gap: 12px">
    <LhProgress :percentage="55" color="#B8860B" />
    <LhProgress
      :percentage="70"
      :color="(p: number) => `hsl(${p * 1.2}, 60%, 45%)`"
      :format="(p: number) => `${p} نقطة`"
    />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <LhProgress :percentage="55" color="#B8860B" />
    <LhProgress
      :percentage="70"
      :color="(p: number) => `hsl(${p * 1.2}, 60%, 45%)`"
      :format="(p: number) => `${p} نقطة`"
    />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <LhProgress :percentage="55" color="#B8860B" />
    <LhProgress
      :percentage="70"
      :color="(p: number) => `hsl(${p * 1.2}, 60%, 45%)`"
      :format="(p: number) => `${p} نقطة`"
    />
  </div>
</template>
```

## تقدّم دائري

<DemoBlock title="تعيين type إلى circle">
  <div style="display: flex; align-items: center; gap: 24px">
    <LhProgress type="circle" :percentage="75" />
    <LhProgress
      type="circle"
      :percentage="100"
      :width="100"
      :stroke-width="8"
    />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div style="display: flex; align-items: center; gap: 24px">
    <LhProgress type="circle" :percentage="75" />
    <LhProgress type="circle" :percentage="100" :width="100" :stroke-width="8" />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div style="display: flex; align-items: center; gap: 24px">
    <LhProgress type="circle" :percentage="75" />
    <LhProgress type="circle" :percentage="100" :width="100" :stroke-width="8" />
  </div>
</template>
```

## إخفاء النص

<DemoBlock title="تعيين showText إلى false">
  <LhProgress :percentage="45" :show-text="false" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhProgress :percentage="45" :show-text="false" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhProgress :percentage="45" :show-text="false" />
</template>
```

## API

### Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| percentage | نسبة التقدّم، يُطبَّق عليها clamp تلقائيًا إذا تجاوزت [0, 100] | `number` | `0` |
| type | الشكل | `"line" \| "circle"` | `'line'` |
| status | الحالة، عند `normal` تتحول تلقائيًا إلى `success` عند بلوغ 100 | `"normal" \| "success" \| "warning" \| "exception"` | `'normal'` |
| color | لون شريط التقدّم: سلسلة أو دالة تُرجع لونًا حسب النسبة | `string \| ((percentage: number) => string)` | — |
| strokeWidth | عرض الخط بالبكسل (ارتفاع في line، عرض حد في circle) | `number` | `6` |
| width | عرض لوحة الرسم في الوضع الدائري بالبكسل | `number` | `126` |
| showText | إظهار النص | `boolean` | `true` |
| format | تنسيق النص مخصص | `(percentage: number) => string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### Slots

| اسم الفتحة | الوصف | النطاق |
| --- | --- | --- |
| text | محتوى النص المخصص | `{ percentage }` |

### إمكانية الوصول

- العنصر الجذري يحمل `role="progressbar"` مع `aria-valuemin` / `aria-valuemax` / `aria-valuenow`، موافقًا لنمط progressbar في WAI-ARIA
- يُزامِن `aria-valuetext` النص الظاهر: افتراضيًا النسبة المئوية، وعند تمرير `format` يُذاع النص المنسَّق (مثل «42 نقطة»)
- القيمة بعد القطع تُزامَن إلى `aria-valuenow`، فلن يحدث إذاع يتجاوز النطاق

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن للخارج (مستخرجة تلقائيًا من `packages/components/progress/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لتوسيع تعريفه الكامل؛ لأوصاف الخصائص انظر جدول Props أعلاه):

<details id="type-LhProgressProps">
<summary><code>LhProgressProps</code></summary>

```ts
export interface LhProgressProps {
  /** نسبة التقدّم 0-100 (تُقطع تلقائيًا عند التجاوز) */
  percentage: number
  type?: LhProgressType
  status?: LhProgressStatus
  /** لون شريط التقدّم: سلسلة أو دالة تُرجع لونًا حسب النسبة */
  color?: string | ((percentage: number) => string)
  /** عرض الخط بالبكسل (ارتفاع في line، عرض حد في circle) */
  strokeWidth?: number
  /** عرض لوحة الرسم في الوضع الدائري بالبكسل */
  width?: number
  showText?: boolean
  /** تنسيق النص مخصص */
  format?: (percentage: number) => string
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhProgressType">
<summary><code>LhProgressType</code> <sub>(مأخوذ من @lh-ui/share/core/progress)</sub></summary>

```ts
export type LhProgressType = 'line' | 'circle'
```

</details>

<details id="type-LhProgressStatus">
<summary><code>LhProgressStatus</code> <sub>(مأخوذ من @lh-ui/share/core/progress)</sub></summary>

```ts
export type LhProgressStatus = 'normal' | 'success' | 'warning' | 'exception'
```

</details>

<!-- lh-types:end -->
