# وسم Tag

يُستخدم `LhTag` للتمييز والتصنيف.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي">
  <div class="demo-row">
    <LhTag>وسم أول</LhTag>
    <LhTag>وسم ثان</LhTag>
    <LhTag>وسم ثالث</LhTag>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhTag } from '@lh-ui/vue3'
</script>

<template>
  <LhTag>وسم أول</LhTag>
  <LhTag>وسم ثان</LhTag>
  <LhTag>وسم ثالث</LhTag>
</template>
```

```vue options
<script>
import { LhTag } from '@lh-ui/vue3'

export default {
  components: { LhTag }
}
</script>

<template>
  <LhTag>وسم أول</LhTag>
  <LhTag>وسم ثان</LhTag>
  <LhTag>وسم ثالث</LhTag>
</template>
```

## النوع

<DemoBlock title="النوع">
  <LhTag type="primary">وسم رئيسي</LhTag>
  <LhTag type="success">وسم نجاح</LhTag>
  <LhTag type="warning">وسم تحذير</LhTag>
  <LhTag type="danger">وسم خطر</LhTag>
  <LhTag type="info">وسم معلومات</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTag type="primary">وسم رئيسي</LhTag>
  <LhTag type="success">وسم نجاح</LhTag>
  <LhTag type="warning">وسم تحذير</LhTag>
  <LhTag type="danger">وسم خطر</LhTag>
  <LhTag type="info">وسم معلومات</LhTag>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTag type="primary">وسم رئيسي</LhTag>
  <LhTag type="success">وسم نجاح</LhTag>
  <LhTag type="warning">وسم تحذير</LhTag>
  <LhTag type="danger">وسم خطر</LhTag>
  <LhTag type="info">وسم معلومات</LhTag>
</template>
```

## الحجم

<DemoBlock title="الحجم">
  <LhTag size="small">وسم صغير</LhTag>
  <LhTag size="medium">وسم متوسط</LhTag>
  <LhTag size="large">وسم كبير</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTag size="small">وسم صغير</LhTag>
  <LhTag size="medium">وسم متوسط</LhTag>
  <LhTag size="large">وسم كبير</LhTag>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTag size="small">وسم صغير</LhTag>
  <LhTag size="medium">وسم متوسط</LhTag>
  <LhTag size="large">وسم كبير</LhTag>
</template>
```

## قابل للإغلاق

<DemoBlock title="قابل للإغلاق">
  <LhTag v-if="show1" closable @close="show1 = false">وسم أول</LhTag>
  <LhTag v-if="show2" type="primary" closable @close="show2 = false">وسم ثان</LhTag>
  <LhTag disabled>وسم معطّل</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const show1 = ref(true)
const show2 = ref(true)
</script>

<template>
  <LhTag v-if="show1" closable @close="show1 = false">وسم أول</LhTag>
  <LhTag v-if="show2" type="primary" closable @close="show2 = false">وسم ثان</LhTag>
  <LhTag disabled>وسم معطّل</LhTag>
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      show1: true,
      show2: true,
    }
  },
}
</script>

<template>
  <LhTag v-if="show1" closable @close="show1 = false">وسم أول</LhTag>
  <LhTag v-if="show2" type="primary" closable @close="show2 = false">وسم ثان</LhTag>
  <LhTag disabled>وسم معطّل</LhTag>
</template>
```

## الانحناء والحد

<DemoBlock title="الانحناء والحد">
  <LhTag round>وسم بزوايا</LhTag>
  <LhTag hit>وسم بحد</LhTag>
  <LhTag round hit>وسم بزوايا وحد</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTag round>وسم بزوايا</LhTag>
  <LhTag hit>وسم بحد</LhTag>
  <LhTag round hit>وسم بزوايا وحد</LhTag>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTag round>وسم بزوايا</LhTag>
  <LhTag hit>وسم بحد</LhTag>
  <LhTag round hit>وسم بزوايا وحد</LhTag>
</template>
```

## سمة مخصصة

تطبيق سمة لون مخصصة على الوسم.

<DemoBlock title="سمة 松花绿 (أخضر الصنوبر)">
  <LhConfigProvider :theme-vars="songhuaTheme">
    <div class="demo-row">
      <LhTag type="primary">وسم أخضر الصنوبر</LhTag>
      <LhTag type="success">نجاح</LhTag>
    </div>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhTag } from '@lh-ui/vue3'

const songhuaTheme = {
  'primary-color': '#5B8C5A',
  'primary-color-hover': '#7BB079',
  'primary-color-bg': '#E8F5E8',
}
</script>

<template>
  <!-- سمة جزئية: أخضر الصنوبر -->
  <LhConfigProvider :theme-vars="songhuaTheme">
    <LhTag type="primary">وسم أخضر الصنوبر</LhTag>
    <LhTag type="success">نجاح</LhTag>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhTag } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhTag },
  data() {
    return {
      songhuaTheme: {
        'primary-color': '#5B8C5A',
        'primary-color-hover': '#7BB079',
        'primary-color-bg': '#E8F5E8',
      },
    }
  },
}
</script>

<template>
  <!-- سمة جزئية: أخضر الصنوبر -->
  <LhConfigProvider :theme-vars="songhuaTheme">
    <LhTag type="primary">وسم أخضر الصنوبر</LhTag>
    <LhTag type="success">نجاح</LhTag>
  </LhConfigProvider>
</template>
```

لمزيد من السمات راجع [تخصيص السمة](/ar/guide/theme-customization).

## التدويل

يمكن تدويل نصوص الوسم عبر `LhConfigProvider` مع حزمة لغة.

<DemoBlock title="التدويل">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTag>{{ locale === 'zh-CN' ? '标签' : 'Tag' }}</LhTag>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhTag } from '@lh-ui/vue3'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'

const locale = ref('ar')
</script>

<template>
  <!-- تبديل حزمة اللغة عبر ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTag>{{ locale === 'zh-CN' ? '标签' : 'Tag' }}</LhTag>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhTag, LhButton } from '@lh-ui/vue3'
import ar from '@lh-ui/share/locales/lang/ar'
import enUS from '@lh-ui/share/locales/lang/en-US'

export default {
  components: { LhConfigProvider, LhTag, LhButton },
  data() {
    return {
      locale: 'ar',
      ar: ar,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- تبديل حزمة اللغة عبر ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTag>{{ locale === 'zh-CN' ? '标签' : 'Tag' }}</LhTag>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

## Tag API

### Props

| الخاصية    | الوصف              | النوع                                            | الافتراضي  |
| ---------- | ------------------ | ------------------------------------------------ | ---------- |
| type | نوع الوسم | `"primary" \| "success" \| "warning" \| "danger" \| "info" \| "default"` | `'default'` |
| size | الحجم | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| closable | قابل للإغلاق | `boolean` | `false` |
| disabled | تعطيل | `boolean` | `false` |
| round | زوايا دائرية | `boolean` | `false` |
| hit | وجود حد | `boolean` | `false` |
| onClose | معالجة مخصصة عند الإغلاق | `(e: Event) => void` | — |
| sx | خصائص التخطيط السريع (مثل `{ mt: 2, w: '50%' }`)، تتحول إلى نمط مضمّن يُطبَّق على العنصر الجذري | `LhSxProps` | — |

### Events

| الحدث  | الوصف         | النوع          |
| ----- | ------------ | ------------- |
| click | يُطلق عند النقر على الوسم | `(e: MouseEvent) => void` |
| close | يُطلق عند إغلاق الوسم | `(e: Event) => void` |

### Slots

| اسم الفتحة | الوصف     |
| ------- | -------- |
| default | محتوى الوسم |

### إمكانية الوصول

- زر الإغلاق زر أيقونة خالص، و`aria-label` مأخوذ من حزمة اللغة `tag.close` («إغلاق»)، ويتبدّل مع لغة ConfigProvider
- أيقونة `<svg>` داخل زر الإغلاق موسومة `aria-hidden`، لتفادي الإذاع المكرر في قارئ الشاشة
- نص الوسم نفسه قابل للقراءة مباشرة، دون حاجة إلى تسمية إضافية

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن للخارج (مستخرجة تلقائيًا من `packages/components/tag/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لتوسيع تعريفه الكامل؛ لأوصاف الخصائص انظر جدول Props أعلاه):

<details id="type-LhTagProps">
<summary><code>LhTagProps</code></summary>

```ts
export interface LhTagProps {
  type?: LhTagType
  size?: LhTagSize
  closable?: boolean
  disabled?: boolean
  round?: boolean
  hit?: boolean
  /** معالجة مخصصة عند الإغلاق */
  onClose?: (e: Event) => void
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhTagSize">
<summary><code>LhTagSize</code></summary>

```ts
export type LhTagSize = LhComponentSize
```

</details>

<details id="type-LhTagType">
<summary><code>LhTagType</code> <sub>(مأخوذ من @lh-ui/share/core/tag)</sub></summary>

```ts
export type LhTagType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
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

const show1 = ref(true)
const show2 = ref(true)
const songhuaTheme = {
  'primary-color': '#5B8C5A',
  'primary-color-hover': '#7BB079',
  'primary-color-bg': '#E8F5E8',
}
const locale = ref('ar')
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
