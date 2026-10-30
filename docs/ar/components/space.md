# تباعد Space

حاوية تخطيط توفّر تباعدًا موحّدًا للمكوّنات الفرعية، مبنية على `gap` الأصلي في CSS. حاوية تخطيط بحتة (`role="presentation"`)، لا تشارك في شجرة إمكانية الوصول.

## الاستخدام الأساسي

<DemoBlock title="تباعد أفقي">
  <LhSpace>
    <LhButton>زر أول</LhButton>
    <LhButton>زر ثان</LhButton>
    <LhButton>زر ثالث</LhButton>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSpace>
    <LhButton>زر أول</LhButton>
    <LhButton>زر ثان</LhButton>
    <LhButton>زر ثالث</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSpace>
    <LhButton>زر أول</LhButton>
    <LhButton>زر ثان</LhButton>
    <LhButton>زر ثالث</LhButton>
  </LhSpace>
</template>
```

## تباعد عمودي

<DemoBlock title="تباعد عمودي">
  <LhSpace direction="vertical">
    <LhButton>زر أول</LhButton>
    <LhButton>زر ثان</LhButton>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSpace direction="vertical">
    <LhButton>زر أول</LhButton>
    <LhButton>زر ثان</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSpace direction="vertical">
    <LhButton>زر أول</LhButton>
    <LhButton>زر ثان</LhButton>
  </LhSpace>
</template>
```

## أحجام التباعد

ثلاث درجات مسبقة تُطابق رموز السمة `--lh-spacing-*`؛ وتُدعم أيضًا أرقام البكسل أو مصفوفة `[أفقي, عمودي]`.

<DemoBlock title="أحجام التباعد">
  <div class="demo-space-sizes">
    <LhSpace size="small"><LhButton>small</LhButton><LhButton>small</LhButton></LhSpace>
    <LhSpace size="medium"><LhButton>medium</LhButton><LhButton>medium</LhButton></LhSpace>
    <LhSpace size="large"><LhButton>large</LhButton><LhButton>large</LhButton></LhSpace>
    <LhSpace :size="8"><LhButton>8px</LhButton><LhButton>8px</LhButton></LhSpace>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- الدرجة المسبقة small -->
  <LhSpace size="small">
    <LhButton>small</LhButton>
    <LhButton>small</LhButton>
  </LhSpace>
  <!-- الدرجة المسبقة medium -->
  <LhSpace size="medium">
    <LhButton>medium</LhButton>
    <LhButton>medium</LhButton>
  </LhSpace>
  <!-- الدرجة المسبقة large -->
  <LhSpace size="large">
    <LhButton>large</LhButton>
    <LhButton>large</LhButton>
  </LhSpace>
  <!-- بكسل مخصص 8 -->
  <LhSpace :size="8">
    <LhButton>8px</LhButton>
    <LhButton>8px</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- الدرجة المسبقة small -->
  <LhSpace size="small">
    <LhButton>small</LhButton>
    <LhButton>small</LhButton>
  </LhSpace>
  <!-- الدرجة المسبقة medium -->
  <LhSpace size="medium">
    <LhButton>medium</LhButton>
    <LhButton>medium</LhButton>
  </LhSpace>
  <!-- الدرجة المسبقة large -->
  <LhSpace size="large">
    <LhButton>large</LhButton>
    <LhButton>large</LhButton>
  </LhSpace>
  <!-- بكسل مخصص 8 -->
  <LhSpace :size="8">
    <LhButton>8px</LhButton>
    <LhButton>8px</LhButton>
  </LhSpace>
</template>
```

## الالتفاف والمحاذاة

<DemoBlock title="التفاف">
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">وسم {{ n }}</LhTag>
  </LhSpace>
</DemoBlock>

يتحكم `alignment` في محاذاة العناصر الفرعية: الافتراضي هو الوسط، ويمكن تبديله إلى محاذاة البداية أو النهاية.

<DemoBlock title="المحاذاة">
  <LhSpace alignment="start">
    <LhButton>محاذاة start</LhButton>
    <span style="height: 48px; line-height: 48px">محتوى أطول</span>
  </LhSpace>
  <LhSpace alignment="end">
    <LhButton>محاذاة end</LhButton>
    <span style="height: 48px; line-height: 48px">محتوى أطول</span>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- السماح بالالتفاف -->
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">وسم {{ n }}</LhTag>
  </LhSpace>
  <!-- محاذاة start -->
  <LhSpace alignment="start">
    <LhButton>محاذاة start</LhButton>
    <span style="height: 48px; line-height: 48px">محتوى أطول</span>
  </LhSpace>
  <!-- محاذاة end -->
  <LhSpace alignment="end">
    <LhButton>محاذاة end</LhButton>
    <span style="height: 48px; line-height: 48px">محتوى أطول</span>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- السماح بالالتفاف -->
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">وسم {{ n }}</LhTag>
  </LhSpace>
  <!-- محاذاة start -->
  <LhSpace alignment="start">
    <LhButton>محاذاة start</LhButton>
    <span style="height: 48px; line-height: 48px">محتوى أطول</span>
  </LhSpace>
  <!-- محاذاة end -->
  <LhSpace alignment="end">
    <LhButton>محاذاة end</LhButton>
    <span style="height: 48px; line-height: 48px">محتوى أطول</span>
  </LhSpace>
</template>
```

## Space API

### Props

| الخاصية | الوصف | النوع | الافتراضي |
| ---- | ---- | ---- | ------ |
| direction | اتجاه الترتيب | `"horizontal" \| "vertical"` | `'horizontal'` |
| size | التباعد: درجة مسبقة / رقم بكسل / `[أفقي, عمودي]` | `number \| "small" \| "medium" \| "large" \| [number, number]` | `'medium'` |
| wrap | السماح بالالتفاف (الاتجاه الأفقي فقط) | `boolean` | `true` |
| alignment | المحاذاة | `"start" \| "center" \| "end" \| "baseline"` | `'start'` |
| sx | خصائص التخطيط السريع (مثل `{ mt: 2 }`)، تُدمج مع النمط المضمّن وأولويتها أعلى من `alignment` | `LhSxProps` | — |

### إمكانية الوصول

- الحاوية عنصر تخطيط محض بـ `role="presentation"`، لا يعترض التركيز
- التباعد مبنٍ على `gap` الأصلي في CSS، دون عناصر DOM تغلّف العناصر الفرعية

<style scoped>
.demo-space-sizes {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن للخارج (مستخرجة تلقائيًا من `packages/components/space/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لتوسيع تعريفه الكامل؛ لأوصاف الخصائص انظر جدول Props أعلاه):

<details id="type-LhSpaceProps">
<summary><code>LhSpaceProps</code></summary>

```ts
export interface LhSpaceProps {
  /** اتجاه الترتيب */
  direction?: 'horizontal' | 'vertical'
  /** التباعد: درجة مسبقة / رقم بكسل / [أفقي, عمودي] */
  size?: LhSpaceSizeInput
  /** السماح بالالتفاف (الاتجاه الأفقي فقط) */
  wrap?: boolean
  /** المحاذاة */
  alignment?: LhSpaceAlignment
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhSpaceSizeInput">
<summary><code>LhSpaceSizeInput</code> <sub>(مأخوذ من @lh-ui/share/core/space)</sub></summary>

```ts
/**
 * تباعد مُوحَّد: الدرجات المسبقة تُطابق رموز spacing، والأرقام تُفهم كبكسل
 */
export type LhSpaceSizeInput = 'small' | 'medium' | 'large' | number | [number, number]
```

</details>

<details id="type-LhSpaceAlignment">
<summary><code>LhSpaceAlignment</code> <sub>(مأخوذ من @lh-ui/share/core/space)</sub></summary>

```ts
/** طريقة محاذاة التباعد */
export type LhSpaceAlignment = 'start' | 'center' | 'end' | 'baseline'
```

</details>

<!-- lh-types:end -->
