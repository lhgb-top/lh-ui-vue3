# شريط التنقل العلوي Navbar

شريط تنقل علوي بمستوى التطبيق: عنوان مركزي مع منطقتي إجراءات يمين ويسار
(نص وأيقونة معًا). يُثبّت `fixed` الشريط في الأعلى ويمنع `placeholder`
انهيار المحتوى. تأتي قرارات العرض (هل يُعرض كل جانب، وأسماء الأصناف،
وتسميات aria) جميعها من الدوال النقية في `@lh-ui/share/core/navbar`،
وتستخدم تسمية الزر الأيسر لقارئات الشاشة الكلمة المُترجمة لـ«رجوع».

الحد الفاصل مع `Menu`: `Menu` هو قائمة تنقل داخل الصفحة (متعددة
المستويات / رأسية)؛ أما `Navbar` فهو شريط علوي بأسلوب تطبيقات الجوال
(رجوع + عنوان + إجراء).

## الاستخدام الأساسي

`title` هو العنوان المركزي (يستخدم الجانبان `flex: 1` لتوسيطه، ويُقتطع
النص الطويل). ويتحكم `leftText` / `rightText` في الزرين الجانبيين،
ويُطلِق النقر عليهما `left-click` / `right-click`:

<DemoBlock title="الاستخدام الأساسي">
  <LhNavbar title="تفاصيل الطلب" left-text="رجوع" right-text="المزيد" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhNavbar title="تفاصيل الطلب" left-text="رجوع" right-text="المزيد" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhNavbar title="تفاصيل الطلب" left-text="رجوع" right-text="المزيد" />
</template>
```

## أزرار بأيقونات

يأخذ `leftIcon` / `rightIcon` اسم أيقونة `lh-icon` ويمكن جمعه مع النص
(التباعد داخل الزر يأتي من `--lh-spacing-xs` في ورقة الأنماط). عند عدم
وجود نص، تعود تسمية الزر الأيسر لقارئات الشاشة إلى الكلمة المُترجمة
لـ«رجوع»:

<DemoBlock title="أزرار بأيقونات">
  <LhNavbar title="الرسائل" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- أزرار بأيقونات -->
  <LhNavbar title="الرسائل" left-icon="arrow-left" right-icon="more" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- أزرار بأيقونات -->
  <LhNavbar title="الرسائل" left-icon="arrow-left" right-icon="more" />
</template>
```

## بدون فاصل والمنحنيات (slots)

`bordered` افتراضيه `true` (يأتي الفاصل السفلي من رموز التصميم)؛ وضعه
`false` يُزيله. وتلغي المنحنيات `title` / `left` / `right` قيم
الخصائص:

<DemoBlock title="بدون فاصل والمنحنيات">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">جانب مخصص</span>
    </template>
    <template #title>عنوان مخصص</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- بدون فاصل والمنحنيات -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>جانب مخصص</span>
    </template>
    <template #title>عنوان مخصص</template>
  </LhNavbar>
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- بدون فاصل والمنحنيات -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>جانب مخصص</span>
    </template>
    <template #title>عنوان مخصص</template>
  </LhNavbar>
</template>
```

## التثبيت في الأعلى

يُثبّت `fixed` الشريط في أعلى إطار العرض (z-index 1000، تحت رصة
الطبقات المنبثقة)؛ ويتبع `placeholder` افتراضيًا `fixed` في عرض عنصر
بنفس الارتفاع لمنع انهيار المحتوى:

```vue
<LhNavbar title="تنقل مثبت" fixed />
<!-- مكافئ صريح: fixed + placeholder -->
<LhNavbar title="تنقل مثبت" fixed :placeholder="true" />
```

## API

### Navbar Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان المركزي | `string` | — |
| leftText | نص الزر الأيسر (يجمع مع leftIcon) | `string` | — |
| leftIcon | اسم الأيقونة اليسرى | `string` | — |
| rightText | نص الزر الأيمن (يجمع مع rightIcon) | `string` | — |
| rightIcon | اسم الأيقونة اليمنى | `string` | — |
| bordered | الفاصل السفلي | `boolean` | `true` |
| fixed | تثبيت في الأعلى | `boolean` | `false` |
| placeholder | منع الانهيار عند التثبيت (افتراضيًا يتبع fixed) | `boolean` | — |
| label | اسم الوصول (افتراضي "lh-navbar") | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### Navbar Events

| الحدث | الوصف | الاستدعاء |
| --- | --- | --- |
| left-click | النقر على الزر الأيسر (دلالة الرجوع) | `(event: MouseEvent)` |
| right-click | النقر على الزر الأيمن (دلالة الإجراء) | `(event: MouseEvent)` |

### Navbar Slots

| المنحنى | الوصف |
| --- | --- |
| title | العنوان المركزي (يلغي خاصية title) |
| left | محتوى الزر الأيسر (وجوده يعرض المنطقة اليسرى؛ يلغي leftText/leftIcon) |
| right | محتوى الزر الأيمن (وجوده يعرض المنطقة اليمنى؛ يلغي rightText/rightIcon) |

### إمكانية الوصول

- الجذر عنصر `<nav>` دلالي، ويستخدم `aria-label` تسمية ثابتة افتراضيًا قابلة للإلغاء عبر `label`
- الزران الجانبيان عنصرا `<button>` حقيقيان، وتسمية الزر الأيسر هي `leftText` أو الكلمة المُترجمة لـ«رجوع»
- يتبع الارتفاع رمز navbar الأصلي (44px) مع ظهور إطار عند `focus-visible`

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
