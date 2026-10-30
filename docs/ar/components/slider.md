# شريط تمرير Slider

`LhSlider` مكوّن شريط تمرير لإنشاء عنصر إدخال مجال، يسحب المستخدم المقبض بين `min` و`max` لاختيار قيمة.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي">
  <LhSlider v-model="baseValue" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const baseValue = ref(0)
</script>

<template>
  <LhSlider v-model="baseValue" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { baseValue: 0 }
  },
}
</script>

<template>
  <LhSlider v-model="baseValue" />
</template>
```

## مجال مخصَّص

<DemoBlock title="مجال مخصَّص">
  <LhSlider v-model="rangeValue" :min="10" :max="200" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const rangeValue = ref(50)
</script>

<template>
  <LhSlider v-model="rangeValue" :min="10" :max="200" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { rangeValue: 50 }
  },
}
</script>

<template>
  <LhSlider v-model="rangeValue" :min="10" :max="200" />
</template>
```

## اختيار مجال

<DemoBlock title="اختيار مجال">
  <LhSlider v-model="rangeMode" range />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const rangeMode = ref([20, 50])
</script>

<template>
  <LhSlider v-model="rangeMode" range />
</template>
```

```vue options
<script>
export default {
  data() {
    return { rangeMode: [20, 50] }
  },
}
</script>

<template>
  <LhSlider v-model="rangeMode" range />
</template>
```

## الخطوة

<DemoBlock title="الخطوة">
  <LhSlider v-model="stepValue" :step="10" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const stepValue = ref(0)
</script>

<template>
  <LhSlider v-model="stepValue" :step="10" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { stepValue: 0 }
  },
}
</script>

<template>
  <LhSlider v-model="stepValue" :step="10" />
</template>
```

## العلامات

<DemoBlock title="العلامات">
  <LhSlider v-model="marksValue" :marks="customMarks" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const marksValue = ref(0)
const customMarks = {
  0: '0°C',
  25: '25°C',
  50: '50°C',
  75: '75°C',
  100: '100°C',
}
</script>

<template>
  <LhSlider v-model="marksValue" :marks="customMarks" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      marksValue: 0,
      customMarks: {
        0: '0°C',
        25: '25°C',
        50: '50°C',
        75: '75°C',
        100: '100°C',
      },
    }
  },
}
</script>

<template>
  <LhSlider v-model="marksValue" :marks="customMarks" />
</template>
```

## إظهار حقل الإدخال

<DemoBlock title="إظهار حقل الإدخال">
  <LhSlider v-model="inputValue" show-input />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const inputValue = ref(50)
</script>

<template>
  <LhSlider v-model="inputValue" show-input />
</template>
```

```vue options
<script>
export default {
  data() {
    return { inputValue: 50 }
  },
}
</script>

<template>
  <LhSlider v-model="inputValue" show-input />
</template>
```

## تعطيل

<DemoBlock title="تعطيل">
  <LhSlider v-model="disabledValue" :value="50" disabled />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const disabledValue = ref(50)
</script>

<template>
  <LhSlider v-model="disabledValue" :value="50" disabled />
</template>
```

```vue options
<script>
export default {
  data() {
    return { disabledValue: 50 }
  },
}
</script>

<template>
  <LhSlider v-model="disabledValue" :value="50" disabled />
</template>
```

## الحجم

<DemoBlock title="الحجم">
  <LhSlider v-model="smallValue" size="small" />
  <LhSlider v-model="mediumValue" size="medium" />
  <LhSlider v-model="largeValue" size="large" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const smallValue = ref(50)
const mediumValue = ref(50)
const largeValue = ref(50)
</script>

<template>
  <LhSlider v-model="smallValue" size="small" />
  <LhSlider v-model="mediumValue" size="medium" />
  <LhSlider v-model="largeValue" size="large" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      smallValue: 50,
      mediumValue: 50,
      largeValue: 50,
    }
  },
}
</script>

<template>
  <LhSlider v-model="smallValue" size="small" />
  <LhSlider v-model="mediumValue" size="medium" />
  <LhSlider v-model="largeValue" size="large" />
</template>
```

## سمة مخصَّصة

يمكن تطبيق لون سمة مخصَّص على شريط التمرير.

<DemoBlock title="سمة 青花瓷 (الخزف الأزرق)">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSlider v-model="themeValue" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'

const value = ref(50)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'

export default {
  data() {
    return {
      value: 50,
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
      },
    }
  },
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

## التدويل

<DemoBlock title="التدويل">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'

const locale = ref('ar')
const value = ref(50)
</script>

<template>
  <!-- إعداد حزمة اللغة -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'

export default {
  data() {
    return {
      locale: 'ar',
      value: 50,
      ar: ar,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- إعداد حزمة اللغة -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

## Slider API

### Props

| اسم الخاصية        | الوصف                  | النوع                                             | الافتراضي     |
| ----------- | --------------------- | ------------------------------------------------ | ---------- |
| modelValue | قيمة شريط التمرير | `number \| [number, number]` | `null` |
| min | الحد الأدنى | `number` | `0` |
| max | الحد الأقصى | `number` | `100` |
| step | قيمة الخطوة | `number` | `1` |
| disabled | هل يعطَّل | `boolean` | `false` |
| range | هل يُفعَّل اختيار المجال | `boolean` | `false` |
| showInput | هل يُعرَض حقل الإدخال | `boolean` | `false` |
| size | الحجم | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| marks | نقاط العلامات | `{ [x: number]: string; }` | — |
| sx | خصائص التخطيط السريع (مثل `{ mt: 2, w: '50%' }`)، تتحوّل إلى نمط مضمَّن يُطبَّق على العنصر الجذري | `LhSxProps` | — |

### Events

| اسم الحدث            | الوصف              | النوع                                       |
| ----------------- | ----------------- | ------------------------------------------ |
| update:model-value | يُطلق عند تغيّر القيمة   | `(value: number \| [number, number]) => void` |
| change            | يُطلق عند تأكيد تغيّر القيمة | `(value: number \| [number, number]) => void` |


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن للخارج (مستخرجة تلقائيًا من `packages/components/slider/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لتوسيع تعريفه الكامل؛ لأوصاف الخصائص انظر جدول Props أعلاه):

<details id="type-LhSliderProps">
<summary><code>LhSliderProps</code></summary>

```ts
export interface LhSliderProps {
  modelValue?: number | [number, number] | null
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  range?: boolean
  showInput?: boolean
  size?: LhComponentSize
  marks?: Record<number, string>
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhSliderSize">
<summary><code>LhSliderSize</code></summary>

```ts
export type LhSliderSize = LhComponentSize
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
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'

const baseValue = ref(0)
const rangeValue = ref(50)
const rangeMode = ref([20, 50])
const stepValue = ref(0)
const marksValue = ref(0)
const inputValue = ref(50)
const disabledValue = ref(50)
const smallValue = ref(50)
const mediumValue = ref(50)
const largeValue = ref(50)
const themeValue = ref(50)
const locale = ref('ar')
const value = ref(50)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
const customMarks = {
  0: '0°C',
  25: '25°C',
  50: '50°C',
  75: '75°C',
  100: '100°C',
}
</script>
