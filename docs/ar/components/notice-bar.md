# شريط الإشعارات NoticeBar

شريط إشعارات بنمط الشريط المتحرك: تأتي كل حسابات التمرير (تقسيم
الأسطر، وكشف التجاوز، وحساب المدة من السرعة، وتكرار النص للحلقة
المتواصلة) من الدوال النقية في `@lh-ui/share/core/notice-bar`؛ وتُفضّل
طبقة عرض الويب تحريك CSS (`@keyframes` بإزاحة -50% لحلقة متواصلة)،
وتتحوّل تلقائيًا إلى تشغيل عبر rAF عندما لا يتوفر تحريك CSS.

## الاستخدام الأساسي

`text` هو نص الإشعار (لا يتحرك الشريط إلا عندما يتجاوز المحتوى
الحاوية، وإلا يبقى ساكنًا إلى اليمين). ويفرض `mode="none"` الوقوف:

<DemoBlock title="الاستخدام الأساسي">
  <LhNoticeBar text="خلال عطلة السنة القمرية الجديدة (28 يناير - 4 فبراير)، تعمل خدمة العملاء من 9:00 إلى 18:00، وتُستأنف الشحنات في أول يوم عمل بعد العطلة." />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhNoticeBar text="خلال العطلة تعمل خدمة العملاء من 9:00 إلى 18:00 وتُستأنف الشحنات بعدها." />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhNoticeBar text="خلال العطلة تعمل خدمة العملاء من 9:00 إلى 18:00 وتُستأنف الشحنات بعدها." />
</template>
```

## أسطر متعددة وسرعة

عند فصل النص بـ `\n` تُعرض الأسطر واحدًا تلو الآخر: تُطلق كل دورة
مكتملة `replay` وتنتقل إلى السطر التالي (تُفلتر الأسطر الفارغة).
`speed` هي سرعة التمرير (px/s، افتراضي 60)، و`delay` تأخير أول تشغيل
(ms، افتراضي 1000):

<DemoBlock title="أسطر متعددة وسرعة">
  <LhNoticeBar
    text="الأول: خصم 20% على كل شيء في يوم الأعضاء\nالثاني: خصم 30 على طلبك الأول\nالثالث: نقاط إضافية عند الطلب عبر التطبيق"
    :speed="80"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- أسطر متعددة وسرعة -->
  <LhNoticeBar
    text="الأول: خصم 20% على كل شيء في يوم الأعضاء\nالثاني: خصم 30 على طلبك الأول\nالثالث: نقاط إضافية عند الطلب عبر التطبيق"
    :speed="80"
  />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- أسطر متعددة وسرعة -->
  <LhNoticeBar
    text="الأول: خصم 20% على كل شيء في يوم الأعضاء\nالثاني: خصم 30 على طلبك الأول\nالثالث: نقاط إضافية عند الطلب عبر التطبيق"
    :speed="80"
  />
</template>
```

## أيقونة وإغلاق

يأخذ `leftIcon` اسم أيقونة `lh-icon` (أيقونة الإشعار)؛ ويرسم
`closeable` زر إغلاق على اليسار يُطلق `close` عند النقر ويزيل الشريط
(يعود للظهور عند تغيّر النص):

<DemoBlock title="أيقونة وإغلاق">
  <LhNoticeBar text="أكمل هذا الموقع تسجيل ICP، انظر التذييل للتفاصيل." left-icon="notification" closeable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- أيقونة وإغلاق -->
  <LhNoticeBar text="أكمل هذا الموقع تسجيل ICP، انظر التذييل للتفاصيل." left-icon="notification" closeable />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- أيقونة وإغلاق -->
  <LhNoticeBar text="أكمل هذا الموقع تسجيل ICP، انظر التذييل للتفاصيل." left-icon="notification" closeable />
</template>
```

## API

### NoticeBar Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| text | نص الإشعار (`\n` يفصل أسطرًا تُعرض تباعًا) | `string` | — |
| mode | وضع التشغيل (`roll` شريط متحرك / `none` ساكن) | `'roll' \| 'none'` | `'roll'` |
| speed | سرعة التمرير (px/s) | `number` | `60` |
| delay | تأخير أول تشغيل (ms) | `number` | `1000` |
| closeable | زر الإغلاق على اليسار | `boolean` | `false` |
| leftIcon | اسم أيقونة الإشعار اليسرى | `string` | — |
| label | اسم الوصول (افتراضي "lh-notice-bar") | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### NoticeBar Events

| الحدث | الوصف | الاستدعاء |
| --- | --- | --- |
| close | النقر على زر الإغلاق (يخفي الشريط نفسه) | — |
| replay | يُطلق بعد كل دورة تمرير مكتملة، ومع الأسطر المتعددة ينتقل إلى السطر التالي | — |

### إمكانية الوصول

- يستخدم `aria-label` للجذر تسمية ثابتة افتراضيًا قابلة للإلغاء عبر `label`، ونص الإشعار نفسه هو ما تقرأه قارئات الشاشة
- زر الإغلاق هو `<button>` حقيقي وتأتي `aria-label` من كلمة اللغة لـ«إغلاق»
- لا يحدث تمرير عندما لا يتجاوز المحتوى الحاوية، تجنبًا للرسوم بلا معنى

<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>
