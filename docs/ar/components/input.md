# حقل إدخال Input

مكوّن حقل الإدخال، يدعم إدخال النصوص وكلمات المرور وعدّ الأحرف وغيرها.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي">
  <LhInput v-model="demoInput1" placeholder="أدخل المحتوى" style="width: 100%; max-width: 300px" />
  <div style="margin-top: 8px; color: var(--vp-c-text-2); font-size: 14px;">
    القيمة الحالية: {{ demoInput1 }}
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- حقل إدخال أساسي -->
  <LhInput v-model="value" placeholder="أدخل المحتوى" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- حقل إدخال أساسي -->
  <LhInput v-model="value" placeholder="أدخل المحتوى" />
</template>
```

## أنواع مختلفة

<DemoBlock title="أنواع مختلفة">
  <div class="demo-row">
    <LhInput v-model="demoInput2" placeholder="إدخال نصّي" style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput3" type="password" placeholder="إدخال كلمة المرور" show-password style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput4" placeholder="إدخال قابل للمسح" clearable style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const password = ref('')
const clearable = ref('مُعبَّأ')
</script>

<template>
  <LhInput v-model="text" placeholder="إدخال نصّي" />
  <LhInput v-model="password" type="password" placeholder="إدخال كلمة المرور" show-password />
  <LhInput v-model="clearable" placeholder="إدخال قابل للمسح" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      text: '',
      password: '',
      clearable: 'مُعبَّأ',
    }
  },
}
</script>

<template>
  <LhInput v-model="text" placeholder="إدخال نصّي" />
  <LhInput v-model="password" type="password" placeholder="إدخال كلمة المرور" show-password />
  <LhInput v-model="clearable" placeholder="إدخال قابل للمسح" clearable />
</template>
```

## حالة التعطيل

<DemoBlock title="حالة التعطيل">
  <LhInput v-model="demoInput5" disabled placeholder="حقل إدخال معطَّل" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" disabled placeholder="حقل إدخال معطَّل" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" disabled placeholder="حقل إدخال معطَّل" />
</template>
```

## عدّ الأحرف

<DemoBlock title="عدّ الأحرف">
  <LhInput v-model="demoInput6" :maxlength="10" show-word-limit placeholder="10 أحرف على الأكثر" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="10 أحرف على الأكثر" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="10 أحرف على الأكثر" />
</template>
```

## الفتحات

<DemoBlock title="فتحات البادئة واللاحقة">
  <div class="demo-row">
    <LhInput v-model="demoInput7" style="flex: 1 1 180px; max-width: 260px">
      <template #prefix>🔍</template>
    </LhInput>
    <LhInput v-model="demoInput8" style="flex: 1 1 180px; max-width: 260px">
      <template #suffix>وحدة</template>
    </LhInput>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>وحدة</template>
  </LhInput>
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>وحدة</template>
  </LhInput>
</template>
```

## سمة مخصَّصة

<DemoBlock title="سمة 青花瓷 (الخزف الأزرق)">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="حقل إدخال بالخزف الأزرق" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
  'bg-color': '#F0F4F8',
}
</script>

<template>
  <!-- تخصيص متغيّرات السمة عبر theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="حقل إدخال بالخزف الأزرق" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

export default {
  data() {
    return {
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
        'bg-color': '#F0F4F8',
      },
    }
  },
}
</script>

<template>
  <!-- تخصيص متغيّرات السمة عبر theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="حقل إدخال بالخزف الأزرق" />
  </LhConfigProvider>
</template>
```

## التخطيط السريع عبر sx

تُضبَط المسافات بسرعة عبر خاصية `sx` دون كتابة CSS إضافي.

<DemoBlock title="التخطيط السريع عبر sx">
  <LhInput placeholder="هامش علوي 2" :sx="{ mt: 2 }" />
  <LhInput placeholder="هامش أفقي 1 وهامش سفلي 3" :sx="{ mx: 1, mb: 3 }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- هامش علوي 2 -->
  <LhInput placeholder="هامش علوي 2" :sx="{ mt: 2 }" />
  <!-- هامش أفقي 1 وهامش سفلي 3 -->
  <LhInput placeholder="هامش أفقي 1 وهامش سفلي 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- هامش علوي 2 -->
  <LhInput placeholder="هامش علوي 2" :sx="{ mt: 2 }" />
  <!-- هامش أفقي 1 وهامش سفلي 3 -->
  <LhInput placeholder="هامش أفقي 1 وهامش سفلي 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

> يعتمد sx شبكة أساسها `8px`: `mt: 2` → `marginTop: 16px`. للاطلاع على الخصائص كاملة راجع [التخطيط السريع عبر sx](/ar/guide/theme-customization#التخطيط-السريع-عبر-sx).

## التدويل

<DemoBlock title="التدويل">
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">تبديل اللغة</LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhInput, LhButton } from '@lh-ui/vue3'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'

const locale = ref('ar')
const messages = computed(() => locale.value === 'zh-CN' ? zhCN : enUS)
</script>

<template>
  <!-- حقن حزمة اللغة عبر ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">تبديل اللغة</LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput, LhButton } from '@lh-ui/vue3'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'

export default {
  components: { LhConfigProvider, LhInput, LhButton },
  data() {
    return { locale: 'ar' }
  },
  computed: {
    messages() {
      return this.locale === 'zh-CN' ? zhCN : enUS
    },
  },
  methods: {
    toggleLocale() {
      this.locale = this.locale === 'zh-CN' ? 'en-US' : 'zh-CN'
    },
  },
}
</script>

<template>
  <!-- حقن حزمة اللغة عبر ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="toggleLocale">تبديل اللغة</LhButton>
  </LhConfigProvider>
</template>
```

## الحجم والقراءة فقط

<DemoBlock title="الحجم والقراءة فقط">
  <div class="demo-row">
    <LhInput v-model="demoInputSize1" size="small" placeholder="small" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize2" size="medium" placeholder="medium" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize3" size="large" placeholder="large" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputReadonly" readonly placeholder="حقل إدخال للقراءة فقط" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="حقل إدخال للقراءة فقط" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="حقل إدخال للقراءة فقط" />
</template>
```

## أيقونتان البادئة واللاحقة

تُضبَط أيقتا البادئة واللاحقة عبر `prefix-icon` / `suffix-icon`، وتأخذان اسم أيقونة من `LhIcon` المدمجة (مثل `search` و`date`).

<DemoBlock title="أيقونتان البادئة واللاحقة">
  <div class="demo-row">
    <LhInput v-model="demoInputPrefix" prefix-icon="search" placeholder="أيقونة بادئة" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputSuffix" suffix-icon="date" placeholder="أيقونة لاحقة" style="width: 100%; max-width: 260px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="أيقونة بادئة" />
  <LhInput v-model="value" suffix-icon="date" placeholder="أيقونة لاحقة" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="أيقونة بادئة" />
  <LhInput v-model="value" suffix-icon="date" placeholder="أيقونة لاحقة" />
</template>
```

## الخصائص الأصلية والارتفاع التلقائي

تُمرَّر الخصائص الأصلية مثل `autocomplete` و`native-type` و`autofocus` و`minlength` إلى حقل الإدخال الداخلي؛ ويُستخدم `autosize` لجعل textarea يُعدِّل ارتفاعه تلقائيًا وفق المحتوى.

<DemoBlock title="الخصائص الأصلية والارتفاع التلقائي">
  <div class="demo-row">
    <LhInput v-model="demoInputNative" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputFocus" autofocus placeholder="تركيز تلقائي" style="width: 100%; max-width: 260px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputAutosize" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="ارتفاع تلقائي" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="تركيز تلقائي" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="ارتفاع تلقائي" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="تركيز تلقائي" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="ارتفاع تلقائي" />
</template>
```

## التسمية والتسمية العائمة

استخدم `label` لتوفير تسمية للحقل و`labelPosition` لتحديد موضعها؛ هناك خمسة مواضع (الافتراضي `float`):

- `float` (الافتراضي): تسمية عائمة. تظهر التسمية داخل الحقل كنص بديل (متنافية مع `placeholder`)؛ وعند التركيز أو وجود قيمة تطفو إلى الفجوة أعلى يسار الحقل وتصغر. مع وجود قيمة تبقى طافية بعد فقد التركيز، ولا تعود إلا عندما تكون القيمة فارغة
- `top` / `bottom`: تُوضع التسمية ثابتة أعلى / أسفل الحقل (دون طفو أو تصغير)
- `left` / `right`: تُوضع التسمية في نفس سطر الحقل، على يساره / يمينه. و`labelWidth` يثبّت عرض التسمية (يعمل مع هذين الموضعين فقط؛ الأرقام تُفسَّر بالبكسل والسلاسل تُستخدم كما هي)

<DemoBlock title="موضع التسمية">
  <div class="demo-row">
    <LhInput v-model="demoInputLabelFloat" label="الاسم" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelTop" label="الاسم" label-position="top" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelBottom" label="الاسم" label-position="bottom" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputLabelLeft" label="الاسم" label-position="left" label-width="64px" style="width: 100%; max-width: 280px" />
    <LhInput v-model="demoInputLabelRight" label="الاسم" label-position="right" style="width: 100%; max-width: 280px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- تسمية عائمة (الافتراضي float): تطفو إلى الفجوة أعلى اليسار عند التركيز أو وجود قيمة -->
  <LhInput v-model="value" label="الاسم" />
  <!-- التسمية أعلى / أسفل الحقل -->
  <LhInput v-model="value" label="الاسم" label-position="top" />
  <LhInput v-model="value" label="الاسم" label-position="bottom" />
  <!-- التسمية يسار / يمين الحقل؛ label-width يثبّت العرض، يعمل مع left / right فقط -->
  <LhInput v-model="value" label="الاسم" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="الاسم" label-position="right" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- تسمية عائمة (الافتراضي float): تطفو إلى الفجوة أعلى اليسار عند التركيز أو وجود قيمة -->
  <LhInput v-model="value" label="الاسم" />
  <!-- التسمية أعلى / أسفل الحقل -->
  <LhInput v-model="value" label="الاسم" label-position="top" />
  <LhInput v-model="value" label="الاسم" label-position="bottom" />
  <!-- التسمية يسار / يمين الحقل؛ label-width يثبّت العرض، يعمل مع left / right فقط -->
  <LhInput v-model="value" label="الاسم" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="الاسم" label-position="right" />
</template>
```

## Input API

### Props

| اسم الخاصية | الوصف | النوع | الافتراضي |
|--------|------|------|--------|
| modelValue | القيمة المربوطة | `string` | — |
| type | نوع حقل الإدخال | `"number" \| "text" \| "textarea" \| "password" \| "email" \| "url" \| "tel" \| "date" \| "time"` | `'text'` |
| size | — | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | حالة التعطيل | `boolean` | `false` |
| readonly | حالة القراءة فقط | `boolean` | `false` |
| placeholder | النص النائب | `string` | — |
| maxlength | أقصى طول للإدخال | `number` | — |
| minlength | — | `number` | — |
| showWordLimit | هل يُعرض عدّ الأحرف | `boolean` | `false` |
| clearable | هل يمكن المسح | `boolean` | `false` |
| prefixIcon | اسم أيقونة البادئة (أيقونات LhIcon المدمجة) | `LhIconName` | — |
| suffixIcon | اسم أيقونة اللاحقة (أيقونات LhIcon المدمجة) | `LhIconName` | — |
| autofocus | — | `boolean` | `false` |
| autocomplete | — | `string` | — |
| nativeType | — | `string` | — |
| autosize | — | `boolean \| { minRows?: number; maxRows?: number; }` | `false` |
| resize | — | `"none" \| "both" \| "horizontal" \| "vertical"` | `'vertical'` |
| name | — | `string` | — |
| rows | — | `number` | — |
| tabindex | — | `string \| number` | — |
| form | — | `string` | — |
| inputStyle | — | `{ [x: string]: string; }` | — |
| label | نص التسمية (تسمية عائمة، متنافية مع placeholder) | `string` | — |
| labelPosition | موضع التسمية: float (الافتراضي، تسمية عائمة——عند التركيز أو وجود قيمة تطفو إلى الفجوة أعلى اليسار وتصغر؛ مع وجود قيمة تبقى طافية بعد فقد التركيز) / top / bottom (ثابتة أعلى / أسفل) / left / right (داخل نفس السطر) | `"float" \| "top" \| "left" \| "right" \| "bottom"` | `'float'` |
| labelWidth | عرض ثابت للتسمية، يعمل مع موضعي left / right فقط (الأرقام تُفسَّر بالبكسل والسلاسل تُستخدم كما هي) | `string \| number` | — |
| themeVars | متغيّرات السمة على مستوى المكوّن، تتجاوز إعداد ConfigProvider | `{ [x: string]: string; }` | — |
| bgPattern | نمط الخلفية على مستوى المكوّن، يتجاوز إعداد ConfigProvider | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### Events

| اسم الحدث | الوصف | وسائط الاستدعاء |
|--------|------|----------|
| update:modelValue | حدث تحديث القيمة | `(value: string)` |
| input | حدث الإدخال | `(value: string)` |
| change | حدث تغيّر القيمة | `(value: string)` |
| focus | حدث الحصول على التركيز | `(event: FocusEvent)` |
| blur | حدث فقدان التركيز | `(event: FocusEvent)` |
| clear | حدث المسح | — |
| keydown | حدث keydown الأصلي | `(event: KeyboardEvent)` |

### Slots

| اسم الفتحة | الوصف |
|--------|------|
| prefix | محتوى رأس حقل الإدخال |
| suffix | محتوى ذيل حقل الإدخال |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن للخارج (مستخرجة تلقائيًا من `packages/components/input/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لتوسيع تعريفه الكامل؛ لأوصاف الخصائص انظر جدول Props أعلاه):

<details id="type-LhInputType">
<summary><code>LhInputType</code></summary>

```ts
export type LhInputType = typeof LH_INPUT_TYPE_CONST[keyof typeof LH_INPUT_TYPE_CONST]
```

</details>

<details id="type-LhInputSize">
<summary><code>LhInputSize</code></summary>

```ts
/**
 * حجم Input
 */
export type LhInputSize = typeof LH_SIZE_CONST[keyof typeof LH_SIZE_CONST]
```

</details>

<details id="type-LhInputState">
<summary><code>LhInputState</code></summary>

```ts
export type LhInputState = typeof LH_INPUT_STATE_CONST[keyof typeof LH_INPUT_STATE_CONST]
```

</details>

<details id="type-LhInputProps">
<summary><code>LhInputProps</code></summary>

```ts
/**
 * واجهة Input Props
 */
export interface LhInputProps {
  modelValue?: string
  type?: LhInputType
  size?: LhInputSize
  disabled?: boolean
  readonly?: boolean
  placeholder?: string
  maxlength?: number
  minlength?: number
  showWordLimit?: boolean
  clearable?: boolean
  /** اسم أيقونة البادئة (أيقونات LhIcon المدمجة، مثل `search`) */
  prefixIcon?: LhIconName
  /** اسم أيقونة اللاحقة (أيقونات LhIcon المدمجة، مثل `date`) */
  suffixIcon?: LhIconName
  autofocus?: boolean
  autocomplete?: string
  nativeType?: string
  autosize?: boolean | { minRows?: number; maxRows?: number }
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  name?: string
  rows?: number
  tabindex?: number | string
  form?: string
  inputStyle?: Record<string, string>
  label?: string
  /** متغيّرات السمة على مستوى المكوّن، تتجاوز إعداد ConfigProvider */
  themeVars?: Record<string, string>
  /** نمط الخلفية على مستوى المكوّن، يتجاوز إعداد ConfigProvider */
  bgPattern?: string
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(مأخوذ من @lh-ui/share/core/icon (svgs.ts))</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'
const demoInput1 = ref('')
const demoInput2 = ref('')
const demoInput3 = ref('')
const demoInput4 = ref('')
const demoInput5 = ref('حالة تعطيل')
const demoInput6 = ref('')
const demoInput7 = ref('')
const demoInput8 = ref('')
const demoInputSize1 = ref('')
const demoInputSize2 = ref('')
const demoInputSize3 = ref('')
const demoInputReadonly = ref('')
const demoInputPrefix = ref('')
const demoInputSuffix = ref('')
const demoInputNative = ref('')
const demoInputFocus = ref('')
const demoInputAutosize = ref('')
const demoInputLabelFloat = ref('')
const demoInputLabelTop = ref('')
const demoInputLabelBottom = ref('')
const demoInputLabelLeft = ref('')
const demoInputLabelRight = ref('')
</script>

<style scoped>
.demo-row {
  /* الحاوية .demo-block__content هي flex أفقي، وتأخذ العناصر الفرعية عرضًا
     بحسب max-content افتراضيًا؛ وعندما لا يكون لـ demo-row عرض محدد،
     فإن حقول الإدخال ذات العرض الثابت تمدّد الصف إلى 300px،
     فتفيض بمحتوى المنطقة على الشاشات الضيقة بحجم 305px تقريبًا.
     وبجعلها تملأ عرض الصف مع السماح بالالتفاف،
     تتقلّص حقول الإدخال مع الحاوية وتلتف تلقائيًا عند عدم الاتساع */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-bottom: 8px;
}
</style>
