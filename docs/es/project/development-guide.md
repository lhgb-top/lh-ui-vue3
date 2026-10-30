# Guía de desarrollo del proyecto

## Responsabilidades de los directorios

- `@lh-ui/share` (dependencia npm): funciones puras agnósticas al framework, tipos, variables de tema y todo el código fuente SCSS de los componentes; conviene probarlas de forma independiente.
- `packages/components/`: componentes Vue y sus tipos.
- `packages/components/index.ts`: lista de registro completo de los componentes y exportaciones con nombre.
- `packages/composables/`, `packages/locale/`, `packages/imperative/`: composables específicos de Vue, envoltorios reactivos de idioma y llamadas imperativas.
- `tests/unit/`: pruebas de utilidades y de la lista de registro (las pruebas unitarias del Core agnóstico al framework se encuentran en el repositorio `@lh-ui/share` y no se duplican en este).
- `tests/components/`: pruebas de renderizado e interacción de los componentes.
- `docs/components/`: API, ejemplos y formas de importación de los componentes. Convención de los bloques de código de ejemplo (reflejada de forma idéntica en chino e inglés):
  **todos los ejemplos van siempre por pares**: a la valla `vue composition`
  (`<script setup lang="ts">`) le sigue de inmediato la valla `vue options`
  (`export default`); ya no se permite una valla `vue` simple sin marcar que contenga
  únicamente plantilla. En los ejemplos estáticos (plantilla con solo literales en las
  props) ambas vallas llevan un script vacío; en los ejemplos con estado, el script de
  la opción de composición utiliza `ref` tipado y el script de la opción de
  opciones utiliza `data()`/`methods`, con nombres de estado coherentes con el
  `<script setup>` a nivel de página del final de la página (demostración en vivo de DemoBlock).
  Valida con `node scripts/check-api-style-pairs.mjs --check` (debe dar 0 deficiencias)
  y audita las declaraciones de estado de DemoBlock con
  `node scripts/fix-docs-demo-state.mjs` (debe dar 0 afectados).
- `ai/`: análisis y registros de optimización por fases; las normas de desarrollo estables se sincronizan en este directorio.

## Convenciones de nomenclatura

- **Raíz de dominio inverso**: `top.lhgb` (escritura inversa de `www.lhgb.top`), raíz de nomenclatura de todos los repositorios de la familia lh-ui.
- **Extremo JS / npm**: el nombre del paquete mantiene el scope `@lh-ui/*`; los nombres de paquete npm no admiten puntos, de modo que `top.lhgb` no se puede usar directamente como nombre de paquete. El dominio inverso cae en la capa de metainformación: `homepage` / `repository` / `author` de `package.json` utilizan uniformemente `lhgb.top`.
- **Extremos nativos**: solo `lh-ui-android` / `lh-ui-ios` / `lh-ui-harmony` / `lh-ui-windows` usan la forma `top.lhgb.*` para su applicationId / bundleId / package / espacio de nombres raíz (fuera de este repositorio).
- **Prefijo `LH` (obligatorio para los símbolos que no son de terceros)**: constantes `LH_XXX`; tipos / interfaces `LhXxx`; composables `useLhXxx`; singletons a nivel de módulo u objetos en minúsculas `lhXxx`. Las clases BEM `lh-xxx` y el `name: 'LhXxx'` de los componentes pertenecen asimismo a esta convención. No se impone a los símbolos exportados por `@lh-ui/share` (repositorio hermano) ni por las dependencias de terceros; este repositorio solo regula los símbolos que él mismo declara.

## Enlace local para el desarrollo (disposición de la familia)

Con la disposición de la familia (`lh-ui-plus` y `lh-ui-share` en el mismo directorio padre), las cuatro rutas locales dev / test / typecheck / build prescinden por completo de la publicación en npm: las tres primeras se resuelven al **código fuente del repositorio hermano share** (los cambios en share surten efecto de inmediato, sin necesidad de construir) y la cadena de construcción se resuelve a los ** productos ya construidos del repositorio hermano share**. Los artefactos npm de share solo sirven a los usuarios finales. Cada una de las cuatro rutas dispone de sus propios mecanismos de guardia; cuando el repositorio hermano no existe (clonación única en CI, descarga independiente), se retrotrae automáticamente al paquete npm ya instalado, de modo que ambas disposiciones funcionan:

| Ruta | Mecanismo | Punto de entrada |
| --- | --- | --- |
| `pnpm dev` / `pnpm docs:dev` | vite alias resuelve `@lh-ui/share/**` por expresión regular → `src/` y `styles/` del repositorio hermano | `scripts/local-share-alias.mjs` (`createLocalShareAliases`) |
| `pnpm test` / `pnpm vitest` | ídem (la configuración de vitest reutiliza el mismo conjunto de alias) | ídem |
| `pnpm typecheck` | genera `tsconfig.dev.json`, donde `paths` añade `@lh-ui/share/*` → código fuente del repositorio hermano | `scripts/gen-dev-tsconfig.mjs` |
| `pnpm build:local` | remonta `node_modules/@lh-ui/share` al directorio del repositorio hermano; la cadena de construcción lee su `es/` + `lib/` + `styles/` | `scripts/link-local-share.mjs` |

Notas:

- **El `tsconfig.json` raíz no configura paths de share**: lo que `rollup-plugin-dts` encuentra al remontar con `ts.findConfigFile` es precisamente este archivo; si se añadiera una asignación al código fuente, arrastraría los `.ts` del repositorio hermano a cada program de dts (el comentario de `rollup.dts.config.js` documentó un caso con 120 program y un error de memoria agotada). El typecheck de desarrollo solo puede pasar por el `tsconfig.dev.json` generado (ya en gitignore; no modificarlo a mano ni confirmarlo).
- **La cadena de construcción no configura alias de rollup/vite**: la verificación `['vue', /^@lh-ui\/share/]` de external de rollup coincide con especificadores de importación bare; un alias metería el código fuente de share en el producto y rompería tanto external como la importación bajo demanda. `pnpm build:local` únicamente cambia la destino de `node_modules/@lh-ui/share` (el especificador de resolución sigue siendo el bare `@lh-ui/share/**` y external sigue funcionando con normalidad), de modo que ni elude external ni exige que share se publique primero. Si el repositorio hermano aún no ha ejecutado `pnpm build`, el script se salta la operación y muestra un aviso, para evitar leer un producto incompleto. Con `--restore` o con una sola ejecución de `pnpm install` se restaura el paquete npm.
- **La cadena de publicación sigue yendo por npm**: `pnpm build` (incluido `prepublishOnly`) lee el paquete npm, de modo que share debe haberse publicado antes (línea roja de la familia). `build:local` solo sirve para la verificación local.
- **`scripts/verify-theme-contrast.mjs` / `gen-type-docs.mjs`** siguen la resolución de `node_modules/@lh-ui/share`: con la vinculación de `build:local` leen el producto del repositorio hermano; sin vinculación, leen el artefacto npm.
- **Requisito previo para la clonación única del repositorio**: al retrotraer al paquete npm, el `@lh-ui/share/styles/index.scss` importado por `dev/main.ts` requiere share ≥ 0.4.0.

## Lista de comprobación para añadir componentes

1. Crea el directorio del componente, su punto de entrada independiente, `src/index.vue`, `src/types.ts` y el punto de entrada de estilos; junto a cada SFC (incluidos los subcomponentes como `group.vue`) debe existir una declaración shim `.vue.d.ts` del mismo nombre (`DefineComponent<LhXxxProps, Record<string, any>, any>`); de lo contrario, los d.ts publicados conservarán importaciones `.vue` irresolubles.
2. Añade la exportación y el registro completo en `packages/components/index.ts` y en `src/index.ts`.
3. Para la lógica reutilizable, añade las pruebas unitarias correspondientes en `src/core/<component>/` de `@lh-ui/share` (se completan en el repositorio share).
4. Añade las pruebas del componente, la documentación del API y el Changeset.
5. Ejecuta, por este orden: `pnpm lint`, `pnpm typecheck`, las pruebas pertinentes, `pnpm docs:build` y `pnpm build`.

## Convenciones de los registros Git

- El código fuente, las pruebas, la documentación, la configuración y `.changeset/` deben confirmarse.
- No se confirman `node_modules/`, coverage, los productos de construcción, las cachés, los registros ni los archivos del entorno local.
- `.env.example` se puede confirmar; el archivo `.env` real no debe confirmarse.
- No confirmes a mano las salidas de construcción `es/`, `lib/`, `dist/`, `theme/`, etc.; durante la publicación las generan los scripts de construcción.
- **La IA / el agente no debe ejecutar por su cuenta operaciones que alteren el estado o el historial de git** (`commit`, `push`, `git add` incluido `--renormalize`, `reset`, `revert`, `restore`, `checkout` para restaurar, `stash`, `merge`, `rebase`, etc.); las instrucciones de solo lectura (`status`/`diff`/`log`/`show`) no están restringidas. Cuando sean realmente necesarias, debe consultarse antes al mantenimiento, explicando el contenido de la operación, su alcance y su justificación, y ejecutarse únicamente tras obtener la aprobación. El área de trabajo y el área de preparación siempre quedan bajo el control del mantenimiento.
