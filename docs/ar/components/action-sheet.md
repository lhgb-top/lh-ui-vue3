# لوحة الإجراءات ActionSheet

قائمة إجراءات سفلية للجوال: قائمة `items` (تتجمّع العناصر المتجاورة
ذات `group` نفسه، وتُرمّج العناصر المعطّلة، ويمثل `color: 'danger'`
إجراءً مدمّرًا)، وعنوان علوي اختياري، وزر إلغاء. الظهور مُتحكم به عبر
`modelValue` (نفس عقد Dialog)؛ وأعتمد القناع ورصة الطبقات المنبثقة على
نظام overlay في هذا المستودع (Esc يغلق الطبقة العلوية فقط، وقفل
التمرير، وفخ التركيز).

التجميع، ودلالات التعطيل، وقرارات إغلاق القناع وأسماء الأصناف، كلها
تأتي من الدوال النقية في `@lh-ui/share/core/action-sheet`؛ وعند عدم تمرير
`cancelText` تؤخذ تسمية زر الإلغاء من حزمة اللغة.

## الاستخدام الأساسي

يحتوي `items` على عناصر الإجراء (`name` إلزامي، و`subname` سطر
ثانوي). ينقر المستخدم على عنصر مفعّل فيُطلق `select` (مرجع العنصر +
الفهرس الإجمالي) ثم تُغلق اللوحة:

<DemoBlock title="الاستخدام الأساسي">
  <LhButton @click="visible1 = true">فتح لوحة الإجراءات</LhButton>
  <LhActionSheet v-model="visible1" title="اختر إجراءً" :items="baseItems" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible = ref(false)
const items = [
  { name: 'التقاط صورة', subname: 'من الكاميرا' },
  { name: 'اختيار من الألبوم' },
]
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhButton @click="visible = true">فتح لوحة الإجراءات</LhButton>
  <LhActionSheet v-model="visible" title="اختر إجراءً" :items="items" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'التقاط صورة', subname: 'من الكاميرا' },
        { name: 'اختيار من الألبوم' },
      ],
    }
  },
}
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhButton @click="visible = true">فتح لوحة الإجراءات</LhButton>
  <LhActionSheet v-model="visible" title="اختر إجراءً" :items="items" />
</template>
```

## التجميع والتعطيل ولون الخطر

تتجمّع العناصر المتجاورة ذات `group` نفسه في مجموعة (بفاصل رمادي بين
المجموعات)؛ و`disabled` يُرمّج العنصر ولا يستجيب للنقر؛
و`color: 'danger'` يستخدم رمز لون الخطر بينما تُطبّق أي قيمة لون أخرى
ضمنيًا:

<DemoBlock title="التجميع والإجراء الخطِر">
  <LhButton @click="visible2 = true">حذف الصورة</LhButton>
  <LhActionSheet
    v-model="visible2"
    :items="groupItems"
    cancel-text="إلغاء"
    @select="onSelect"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'
import type { LhActionSheetItem } from '@lh-ui/vue3'

const visible = ref(false)
const items: LhActionSheetItem[] = [
  { name: 'تعيين كخلفية' },
  { name: 'تحرير العلامات', group: 'edit' },
  { name: 'تدوير وقص', group: 'edit' },
  { name: 'حذف', color: 'danger' },
]

function onSelect(item: LhActionSheetItem, index: number) {
  console.log(item.name, index)
}
</script>

<template>
  <!-- التجميع والإجراء الخطِر -->
  <LhButton @click="visible = true">حذف الصورة</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="إلغاء" @select="onSelect" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'تعيين كخلفية' },
        { name: 'تحرير العلامات', group: 'edit' },
        { name: 'تدوير وقص', group: 'edit' },
        { name: 'حذف', color: 'danger' },
      ],
    }
  },
  methods: {
    onSelect(item, index) {
      console.log(item.name, index)
    },
  },
}
</script>

<template>
  <!-- التجميع والإجراء الخطِر -->
  <LhButton @click="visible = true">حذف الصورة</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="إلغاء" @select="onSelect" />
</template>
```

## سلوك الإغلاق

النقر على القناع (`closeOnClickMask`، افتراضي `true`) والضغط على مفتاح
Esc (عندما تكون اللوحة هي الطبقة العلوية) يغلقانها ويُطلِقان
`update:modelValue`؛ ويُطلق زر الإلغاء `cancel` (مرّر سلسلة فارئة
لإخفائه):

```vue
<!-- عدم الإغلاق عند النقر على القناع (العناصر / الإلغاء / Esc فقط) -->
<LhActionSheet v-model="visible" :items="items" :close-on-click-mask="false" />

<!-- إخفاء زر الإلغاء -->
<LhActionSheet v-model="visible" :items="items" cancel-text="" />
```

## API

### ActionSheet Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | الظهور (مُتحكم) | `boolean` | `false` |
| items | قائمة عناصر الإجراء | `LhActionSheetItem[]` | `() => []` |
| title | العنوان العلوي | `string` | — |
| cancelText | تسمية زر الإلغاء (سلسلة فارئة تخفيه؛ افتراضيًا كلمة اللغة لـ«إلغاء») | `string` | — |
| closeOnClickMask | الإغلاق عند النقر على القناع | `boolean` | `true` |
| safeAreaInsetBottom | منطقة آمنة في الأسفل | `boolean` | `true` |
| sx | خصائص التخطيط السريع sx (تُطبّق على جسم اللوحة) | `LhSxProps` | — |

### ActionSheet Items

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| name | اسم الإجراء | `string` | — |
| subname | وصف ثانوي (سطر رمادي) | `string` | — |
| disabled | تعطيل العنصر (رمادي، غير قابل للنقر) | `boolean` | `false` |
| color | لون النص (`'danger'` يستخدم رمز لون الخطر؛ والقيم الأخرى تُطبّق ضمنيًا) | `string` | — |
| group | مفتاح التجميع (ذات المفتاح المتجاورة تتجمع؛ دون مفتاح في المجموعة الافتراضية) | `string` | — |

### ActionSheet Events

| الحدث | الوصف | الاستدعاء |
| --- | --- | --- |
| update:modelValue | تغيّر حالة الظهور | `(value: boolean)` |
| select | يُطلق عند النقر على عنصر مفعّل (تُغلق اللوحة بعده) | `(item: LhActionSheetItem, index: number)` |
| cancel | يُطلق عند النقر على زر الإلغاء (تُغلق اللوحة بعده) | — |

### إمكانية الوصول

- جذر اللوحة يحمل `role="dialog"` و`aria-modal="true"`، ويأتي `aria-label` من `title` أو تسمية ثابتة
- عند الفتح يُحتجز التركيز داخل اللوحة ويُعاد عند الإغلاق (نفس تطبيق Dialog / Drawer)
- كل عنصر هو `<button>` حقيقي، ويحمل العنصر المعطّل خاصية `disabled`

<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible1 = ref(false)
const baseItems = [
  { name: 'التقاط صورة', subname: 'من الكاميرا' },
  { name: 'اختيار من الألبوم' },
]
const visible2 = ref(false)
const groupItems = [
  { name: 'تعيين كخلفية' },
  { name: 'تحرير العلامات', group: 'edit' },
  { name: 'تدوير وقص', group: 'edit' },
  { name: 'حذف', color: 'danger' },
]

function onSelect(item: { name: string }, index: number) {
  console.log(item.name, index)
}
</script>
