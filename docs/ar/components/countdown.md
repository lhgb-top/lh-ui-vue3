# العد التنازلي Countdown

عدّ تنازلي لحظي: مدفوع بفرق زمن الساعة (لا ينحرف عند التبديل إلى الخلفية)، ويدعم وضعين:
العرض المباشر المُتحكَّم به والسير الذاتي غير المُتحكَّم به،
مع رموز التنسيق `DD / HH / mm / ss / S`.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي">
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const time = ref(2 * 3600 * 1000)
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="time" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

## عرض مباشر مُتحكَّم به

عند تمرير `v-model` لا يدفع المكوّن نفسه، بل يتولّى الخارج عملية التقدّم (يناسب مصدر ساعة خاص بك).

<DemoBlock title="عرض مباشر مُتحكَّم به">
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown, LhButton } from '@lh-ui/vue3'

const controlled = ref(65_000)
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

```vue options
<script>
import { LhCountdown, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhCountdown, LhButton },
  data() {
    return { controlled: 65_000 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

## صيغة الأيام + المللي ثانية ورد الانتهاء

<DemoBlock title="أيام DD + جزء المللي ثانية">
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCountdown } from '@lh-ui/vue3'
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

## واجهة برمجة تطبيقات Countdown

### الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| v-model / modelValue | المللي ثانية المتبقية (عرض مباشر مُتحكَّم به: لا يدفع المكوّن نفسه) | `number` | — |
| time | المدة الإجمالية للوضع غير المُتحكَّم به ms (يسير ذاتيًا بعد التركيب مع autoStart) | `number` | — |
| format | سلسلة التنسيق (الرموز `DD/HH/mm/ss/S`؛ عند غياب DD يحمل HH إجمالي الساعات) | `string` | `'HH:mm:ss'` |
| autoStart | البدء تلقائيًا بعد التركيب في الوضع غير المُتحكَّم به | `boolean` | `true` |
| millisecond | تحديث كل إطار (يُستحسن تفعيله عند عرض جزء المللي ثانية) | `boolean` | `false` |
| disabled | تعطيل (رماديّ وإيقاف العد) | `boolean` | `false` |
| ariaLabel | اسم إمكانية الوصول (عند عدم تمريره يُؤخَذ من النص المنسَّق) | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### الأحداث

| الخاصية | الوصف | النوع |
| --- | --- | --- |
| update:modelValue | تغيّر القيمة المُتحكَّم بها | `(value: number)` |
| change | تغيّر المللي ثانية المتبقية (استدعاء عند كل خطوة في الوضع غير المُتحكَّم به) | `(value: number)` |
| finish | بلوغ العد التنازلي الصفر | `()` |

### الطرق (ref)

| الطريقة | الوصف |
| --- | --- |
| start() | البدء / الاستئناف (يكمل من نقطة الإيقاف) |
| pause() | إيقاف مؤقت (مع تذكّر المتبقي) |
| reset() | إعادة إلى المدة الإجمالية time (إعادة بدء فورية عند autoStart) |

### إمكانية الوصول

- العنصر الجذري `role="timer"`، والاسم القابل للوصول مأخوذ من `ariaLabel` أو النص المنسَّق

<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const controlled = ref(60 * 1000)
</script>

<style scoped>
</style>
