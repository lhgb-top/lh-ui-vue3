# Barcode

Компонент штрих-кода (веб-SVG форма): текст кодируется в битовый массив
модулей самодельным чисто-JS энкодером из `@lh-ui/share/core/barcode`
(`encodeBarcode`), а `barcodeToSvgPath` превращает его в строку path штрихов,
которая рендерится внутри `<svg>` (та же форма, что у компонента Qrcode).
**Энкодер — самодельный чистый JS без каких-либо сторонних зависимостей**:
CODE128 (автоматический выбор подмножеств A/B/C плюс контрольная цифра
mod 103) и EAN-13 (контрольная цифра вычисляется для 12-значного ввода и
проверяется для 13-значного).

Поддерживаются высота штрихов, зона тишины, цвета переднего плана / фона и
читаемые цифры. Пустое `value` или некодируемый ввод (не-ASCII для CODE128,
несовпадение контрольной цифры EAN13) деградирует в пустое состояние (svg не
рендерится, пишется `console.warn`), так что ошибки кодирования никогда не
всплывают в слой рендера.

## Базовое использование

`value` — кодируемое содержимое; `type` выбирает символику (по умолчанию
`CODE128`):

<DemoBlock title="Базовое использование">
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
  <!-- Базовое использование -->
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
  <!-- Базовое использование -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

EAN-13: для 12-значного ввода контрольная цифра вычисляется автоматически
(например `690123456789` превращается в `6901234567892`); 13-значный ввод с
несовпадающей контрольной цифрой порождает ошибку и деградирует в пустое
состояние.

## Высота и зона тишины

`height` — высота штрихов в px (по умолчанию 64); `margin` — зона тишины
слева / справа в модулях (по умолчанию 10, минимальный порог надёжного
сканирования); `showText` рендерит читаемые цифры моноширинным шрифтом под
штрихами:

<DemoBlock title="Высота и зона тишины">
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
  <!-- Высота и зона тишины -->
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
  <!-- Высота и зона тишины -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

## Пользовательские цвета

`color` переопределяет цвет штрихов (по умолчанию токен
`--lh-text-primary`); `bgColor` рисует фоновый прямоугольник (прозрачный,
если не передан, — используется токен таблицы стилей):

<DemoBlock title="Цвета">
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
  <!-- Цвета -->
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
  <!-- Цвета -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

## API

### Barcode Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Кодируемое содержимое (EAN13 принимает 12 или 13 цифр) | `string` | `''` |
| type | Символика | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | Высота штрихов (px) | `number` | `64` |
| margin | Зона тишины слева / справа (модули) | `number` | `10` |
| color | Цвет переднего плана (штрихи) | `string` | — |
| bgColor | Цвет фона (пробелы) | `string` | — |
| showText | Читаемые цифры под штрихами | `boolean` | `false` |
| label | Доступное имя (по умолчанию «штрих-код») | `string` | — |
| sx | свойства быстрого layout sx | `LhSxProps` | — |

### Доступность

- Корень несёт `role="img"` с доступным именем по умолчанию «штрих-код», переопределяемым через `label`
- Пустое состояние (пустое `value` или сбой кодирования) не рендерит svg и не оставляет остаточных узлов в DOM
- Сбои кодирования пишутся в `console.warn` и деградируют в пустое состояние вместо генерации исключения

**Энкодер — самодельный чистый JS (стандартные данные CODE128 / EAN-13), без сторонних зависимостей.**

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
