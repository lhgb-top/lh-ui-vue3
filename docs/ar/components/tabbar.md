# شريط التبويبات السفلي Tabbar

تنقل سفلي بمستوى التطبيق: فهرس العنصر النشط (مُتحكم به عبر `modelValue`
مع احتياطي حالة داخلية)، وأيقونة / أيقونة النشاط، والشارات (تجاوز رقمي
`99+` أو نقطة). لا يتم دمج التوجيه عمدًا (يُطلَق `select` +
`update:modelValue` فقط، ويتولى التطبيق ربط التنقل).

حساب الحالة النشطة (تحديد النطاق)، وتنسيق الشارات، وأسماء الأصناف
وتسميات aria، كلها تأتي من الدوال النقية في `@lh-ui/share/core/tabbar`.

## الاستخدام الأساسي

يحتوي `items` على عناصر التبويبات (`text` إلزامي، و`icon` /
`activeIcon` اختياريان). تستخدم العرضة `:fixed="false"` لعرضها داخل
الصفحة، بينما يُثبّت `fixed` الشريط في أسفل إطار العرض في التطبيقات
الحقيقية:

<DemoBlock title="الاستخدام الأساسي">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'الرئيسية', icon: 'home' },
  { text: 'استكشاف', icon: 'search' },
  { text: 'حسابي', icon: 'user' },
]
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'الرئيسية', icon: 'home' },
        { text: 'استكشاف', icon: 'search' },
        { text: 'حسابي', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

عند التبديل يُطلق المكوّن `update:modelValue` (الفهرس الجديد) و`select`
(فهرس العنصر النشط، بما يتوافق مع عقد المنصات الخمس)؛ وربط `v-model` يجعله مُتحكمًا به، وإلا
تُستخدم الحالة الداخلية:

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## الشارات والتعطيل

`badge` رقم (`>99` يعرض `99+`) أو `true` (نقطة)؛ و`dot` تنبيه نقطي
تتفوق عليه `badge` عند اجتماعهما؛ و`disabled` يُرمّج العنصر ويمنع
النقر:

<DemoBlock title="الشارات والتعطيل">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'الرسائل', icon: 'message', badge: 5 },
  { text: 'المهام', icon: 'task', badge: 120 },
  { text: 'النشاط', icon: 'star', dot: true },
  { text: 'حسابي', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- الشارات والتعطيل -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'الرسائل', icon: 'message', badge: 5 },
        { text: 'المهام', icon: 'task', badge: 120 },
        { text: 'النشاط', icon: 'star', dot: true },
        { text: 'حسابي', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- الشارات والتعطيل -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## التثبيت في الأسفل والمنطقة الآمنة

يُثبّت `fixed` (افتراضي `true`) الشريط في أسفل إطار العرض (z-index
1050، فوق navbar وتحت رصة الطبقات المنبثقة)؛ ويعرض `placeholder`
(افتراضي `true`) عنصرًا بنفس الارتفاع لمنع انهيار المحتوى؛
ويضيف `safeAreaInsetBottom` (افتراضي `true`) منطقة آمنة في الأسفل
للشاشات ذات النوتش:

```vue
<LhTabbar :items="items" v-model="active" />
<!-- مكافئ للقيم الافتراضية: fixed + placeholder + safe-area-inset-bottom جميعها مفعّلة -->
```

## API

### Tabbar Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | فهرس العنصر النشط (مُتحكم؛ احتياطي داخلي عند الحذف) | `number` | — |
| items | قائمة عناصر التبويبات | `LhTabbarItem[]` | `() => []` |
| fixed | التثبيت في الأسفل | `boolean` | `true` |
| placeholder | منع الانهيار عند التثبيت | `boolean` | `true` |
| safeAreaInsetBottom | منطقة آمنة في الأسفل | `boolean` | `true` |
| label | اسم الوصول (افتراضي "lh-tabbar") | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### Tabbar Items

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| text | عنوان التبويب | `string` | — |
| icon | اسم الأيقونة | `string` | — |
| activeIcon | اسم أيقونة الحالة النشطة (تحتسب احتياطيًا icon) | `string` | — |
| dot | تنبيه نقطي (متنافٍ مع badge: badge تتفوق) | `boolean` | `false` |
| badge | شارة رقمية (>99 تظهر 99+؛ true ترسم نقطة) | `number \| true` | — |
| disabled | تعطيل العنصر | `boolean` | `false` |

### Tabbar Events

| الحدث | الوصف | الاستدعاء |
| --- | --- | --- |
| update:modelValue | تغيّر الفهرس النشط | `(index: number)` |
| select | يُطلق عند النقر على عنصر غير معطّل | `(index: number)` |

### إمكانية الوصول

- كل عنصر هو `<button>` حقيقي، وتكون `aria-label` افتراضيًا "{text}، العنصر {n}"، ويلحق بالعنصر النشط وصف «الحالي»
- يحمل العنصر النشط `aria-current="true"`، ويحمل العنصر المعطّل خاصية `disabled` التي تقطع النقر
- يُضبط `modelValue` خارج النطاق تلقائيًا إلى فهرس صالح (clampTabbarIndex من core)

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: 'الرئيسية', icon: 'home' },
  { text: 'استكشاف', icon: 'search' },
  { text: 'حسابي', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: 'الرسائل', icon: 'message', badge: 5 },
  { text: 'المهام', icon: 'task', badge: 120 },
  { text: 'النشاط', icon: 'star', dot: true },
  { text: 'حسابي', icon: 'user', disabled: true },
]
</script>
