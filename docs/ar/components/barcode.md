# Barcode الرمز الشريطي

مكوّن الرمز الشريطي (صيغة SVG للويب): يُرمّز النص إلى مصفوفة وحدات
بواسطة مُرمِّز JS نقي ذاتي في `@lh-ui/share/core/barcode`
(`encodeBarcode`)، ويحوّله `barcodeToSvgPath` إلى سلسلة path للأشرطة
تُرسم داخل `<svg>` (نفس شكل مكوّن Qrcode). **المُرمِّز JS نقي ذاتي
وبلا أي تبعيات خارجية**: CODE128 (اختيار تلقائي للمجموعات الفرعية
A/B/C مع رقم تحقق mod 103) وEAN-13 (إكمال رقم تحقق للإدخال من 12
رقمًا، والتحقق للإدخال من 13 رقمًا).

يدعم ارتفاع الأشرطة ومنطقة السكون والألوان الأمامية / الخلفية والرقم
المقروء. تُتراجَع القيمة الفارغة `value` أو المدخلات غير القابلة للترميز
(CODE128 غير ASCII / عدم تطابق رقم تحقق EAN13) إلى حالة فارغة (لا
تُرسم svg، ويُسجّل `console.warn`)، فلا تتصاعد أخطاء الترميز أبدًا إلى
طبقة العرض.

## الاستخدام الأساسي

`value` هو المحتوى المراد ترميزه؛ و`type` يختار نظام الترميز
(افتراضي `CODE128`):

<DemoBlock title="الاستخدام الأساسي">
  <div class="demo-row">
    <LhBarcode value="LH-UI-2026" show-text />
    <LhBarcode value="690123456789" type="EAN13" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- الاستخدام الأساسي -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

EAN-13: تُكمَّل أرقام التحقق تلقائيًا للإدخال من 12 رقمًا (مثال:
`690123456789` تصبح `6901234567892`)، وعند عدم تطابق رقم تحقق الإدخال
من 13 رقمًا يُرمى خطأ وتُتراجع الحالة إلى الحالة الفارغة.

## الارتفاع ومنطقة السكون

`height` هو ارتفاع الأشرطة (px، افتراضي 64)، و`margin` منطقة السكون
يمينًا ويسارًا (بالوحدات، افتراضي 10، وهو الحد الأدنى لمسح موثوق)؛
ويرسم `showText` الأرقام المقروءة بخط أحادي المسافات أسفل الأشرطة:

<DemoBlock title="الارتفاع ومنطقة السكون">
  <div class="demo-row">
    <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
    <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- الارتفاع ومنطقة السكون -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- الارتفاع ومنطقة السكون -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

## ألوان مخصصة

يُتجاوز `color` اللون الأمامي للأشرطة (عند عدم تمريره يُستخدم رمز
`--lh-text-primary`)؛ ويرسم `bgColor` مستطيلًا خلفيًا (شفاف عند الحذف،
مع استخدام رمز ورقة الأنماط):

<DemoBlock title="الألوان">
  <div class="demo-row">
    <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
    <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- الألوان -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- الألوان -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

## API

### Barcode Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | المحتوى المراد ترميزه (EAN13 تأخذ 12 أو 13 رقمًا) | `string` | `''` |
| type | نظام الترميز | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | ارتفاع الأشرطة (px) | `number` | `64` |
| margin | منطقة السكون يمينًا ويسارًا (بالوحدات) | `number` | `10` |
| color | اللون الأمامي (الأشرطة) | `string` | — |
| bgColor | لون الخلفية (الفراغات) | `string` | — |
| showText | الرقم المقروء أسفل الأشرطة | `boolean` | `false` |
| label | اسم الوصول (افتراضي "الرمز الشريطي") | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### إمكانية الوصول

- يحمل الجذر `role="img"` مع اسم وصول افتراضي «الرمز الشريطي» قابل للإلغاء عبر `label`
- الحالة الفارغة (قيمة فارغة / تراجع فشل الترميز) لا ترسم svg ولا تترك عقدًا متبقية في DOM
- تُسجَّل إخفاقات الترميز عبر `console.warn` وتُتراجع إلى حالة فارغة بدل رمي استثناء

**المُرمِّز JS نقي ذاتيًا (بيانات معيارية CODE128 / EAN-13)، بلا أي تبعيات خارجية.**

<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 640px;
}
</style>
