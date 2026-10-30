# تنبيه Alert

تنبيه ثابت على مستوى الصفحة (غير حتمي، على عكس Message). ترتبط دلالته بدور live region: تستخدم `warning`/`danger` الخاصية `role="alert"` للإعلان الفوري، بينما تستخدم `info`/`success` الخاصية `role="status"` للإعلان اللطيف.

## الاستخدام الأساسي

<DemoBlock title="أربع دلالات">
  <div class="demo-alert-stack">
    <LhAlert>رسالة محايدة.</LhAlert>
    <LhAlert type="success">اكتملت العملية بنجاح.</LhAlert>
    <LhAlert type="warning">مساحة القرص على وشك النفاد.</LhAlert>
    <LhAlert type="danger">انقطع الاتصال بالشبكة.</LhAlert>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- رسالة محايدة -->
  <LhAlert>رسالة محايدة.</LhAlert>
  <!-- success -->
  <LhAlert type="success">اكتملت العملية بنجاح.</LhAlert>
  <!-- warning -->
  <LhAlert type="warning">مساحة القرص على وشك النفاد.</LhAlert>
  <!-- danger -->
  <LhAlert type="danger">انقطع الاتصال بالشبكة.</LhAlert>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- رسالة محايدة -->
  <LhAlert>رسالة محايدة.</LhAlert>
  <!-- success -->
  <LhAlert type="success">اكتملت العملية بنجاح.</LhAlert>
  <!-- warning -->
  <LhAlert type="warning">مساحة القرص على وشك النفاد.</LhAlert>
  <!-- danger -->
  <LhAlert type="danger">انقطع الاتصال بالشبكة.</LhAlert>
</template>
```

## الأيقونة والعنوان

<DemoBlock title="أيقونة وعنوان">
  <div class="demo-alert-stack">
    <LhAlert type="success" show-icon title="تم الحفظ بنجاح">
      تمت مزامنة المستند مع السحابة.
    </LhAlert>
    <LhAlert type="danger" show-icon title="فشل الحذف">
      هذا العنصر قيد التحرير من قبل مساهم آخر.
    </LhAlert>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- تم الحفظ بنجاح -->
  <LhAlert type="success" show-icon title="تم الحفظ بنجاح">تمت مزامنة المستند مع السحابة.</LhAlert>
  <!-- فشل الحذف -->
  <LhAlert type="danger" show-icon title="فشل الحذف">هذا العنصر قيد التحرير من قبل مساهم آخر.</LhAlert>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- تم الحفظ بنجاح -->
  <LhAlert type="success" show-icon title="تم الحفظ بنجاح">تمت مزامنة المستند مع السحابة.</LhAlert>
  <!-- فشل الحذف -->
  <LhAlert type="danger" show-icon title="فشل الحذف">هذا العنصر قيد التحرير من قبل مساهم آخر.</LhAlert>
</template>
```

## قابل للإغلاق

<DemoBlock title="قابل للإغلاق">
  <LhAlert closable>انقر الزر الموجود على اليسار لإغلاقي.</LhAlert>
  <LhAlert closable close-label="فهمت">نص مخصص لزر الإغلاق.</LhAlert>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- نص الإغلاق الافتراضي -->
  <LhAlert closable>انقر الزر الموجود على اليسار لإغلاقي.</LhAlert>
  <!-- نص إغلاق مخصص -->
  <LhAlert closable close-label="فهمت">نص مخصص لزر الإغلاق.</LhAlert>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- نص الإغلاق الافتراضي -->
  <LhAlert closable>انقر الزر الموجود على اليسار لإغلاقي.</LhAlert>
  <!-- نص إغلاق مخصص -->
  <LhAlert closable close-label="فهمت">نص مخصص لزر الإغلاق.</LhAlert>
</template>
```

## النمط البسيط

<DemoBlock title="نمط بسيط">
  <div class="demo-alert-stack">
    <LhAlert type="warning" plain show-icon>نمط بسيط بخلفية فاتحة وحدّ واضح.</LhAlert>
    <LhAlert type="danger" plain show-icon>يناسب الخلفيات الفاتحة.</LhAlert>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- warning بسيط -->
  <LhAlert type="warning" plain show-icon>نمط بسيط بخلفية فاتحة وحدّ واضح.</LhAlert>
  <!-- danger بسيط -->
  <LhAlert type="danger" plain show-icon>يناسب الخلفيات الفاتحة.</LhAlert>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- warning بسيط -->
  <LhAlert type="warning" plain show-icon>نمط بسيط بخلفية فاتحة وحدّ واضح.</LhAlert>
  <!-- danger بسيط -->
  <LhAlert type="danger" plain show-icon>يناسب الخلفيات الفاتحة.</LhAlert>
</template>
```

## واجهة برمجة تطبيقات Alert

### الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| ---- | ---- | ---- | ------ |
| type | النوع الدلالي | `"info" \| "success" \| "warning" \| "danger"` | `'info'` |
| title | العنوان (يمكن أيضًا استخدام فتحة title) | `string` | — |
| closable | ما إذا كان قابلًا للإغلاق | `boolean` | `false` |
| showIcon | ما إذا كانت أيقونة الدلالة تُعرض | `boolean` | `false` |
| plain | نمط بسيط بخلفية فاتحة (خلفية بيضاء وحدّ) | `boolean` | `false` |
| closeLabel | اسم إمكانية الوصول لزر الإغلاق (إذا لم يُمرَّر، تُؤخذ القيمة من حزمة اللغة `alert.close`) | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### الأحداث

| الحدث | الوصف | المعاملات |
| ---- | ---- | ---- |
| close | يُطلق بعد النقر على زر الإغلاق | — |

### الفتحات

| الفتحة | الوصف |
| ---- | ---- |
| title | عنوان مخصص |
| default | محتوى الوصف |

### إمكانية الوصول

- `warning`/`danger` ← `role="alert"` (إعلان فوري)؛ `info`/`success` ← `role="status"` (إعلان لطيف)
- زر الإغلاق هو عنصر `<button>` حقيقي، ويأخذ قيمة aria-label من حزمة اللغة `alert.close`، مع حلقة تركيز `:focus-visible`
- الخلفية الفاتحة للألوان الدلالية مشتقّة عبر `color-mix()` من اللون الدلالي، وتتبع السمة والوضع الفاتح/الداكن تلقائيًا

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن خارجيًا (مستخرَجة تلقائيًا من `packages/components/alert/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لعرض التعريف كاملًا؛ وصف الخصائص في جدول الخصائص أعلاه):

<details id="type-LhAlertProps">
<summary><code>LhAlertProps</code></summary>

```ts
export interface LhAlertProps {
  /** النوع الدلالي */
  type?: LhAlertType
  /** العنوان (يمكن أيضًا استخدام فتحة title) */
  title?: string
  /** ما إذا كان قابلًا للإغلاق */
  closable?: boolean
  /** ما إذا كانت أيقونة الدلالة تُعرض */
  showIcon?: boolean
  /** ما إذا كان النمط بسيطًا بخلفية فاتحة */
  plain?: boolean
  /** اسم إمكانية الوصول لزر الإغلاق (إذا لم يُمرَّر، تُؤخذ القيمة من حزمة اللغة alert.close) */
  closeLabel?: string
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhAlertType">
<summary><code>LhAlertType</code> <sub>(مأخوذ من @lh-ui/share/core/alert)</sub></summary>

```ts
/** النوع الدلالي للتنبيه */
export type LhAlertType = 'info' | 'success' | 'warning' | 'danger'
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
</script>

<style scoped>
.demo-alert-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
</style>
