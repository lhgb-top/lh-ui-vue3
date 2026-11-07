# Comparación e investigación de mercado

Una revisión de mercado objetiva de lh-ui-plus: una comparación horizontal con las principales bibliotecas de componentes para Vue 3, junto con una evaluación honesta de su propia utilidad, verificabilidad pública y alcance.
**Todos los datos se recopilaron el 2026-11-05, con enlaces a las fuentes para que puedas verificarlos tú mismo.**

## Metodología

- Descargas semanales de npm: `https://api.npmjs.org/downloads/point/last-week/<paquete>`
- Métricas de GitHub: `https://api.github.com/repos/<owner>/<repo>`
- Autoauditoría: código fuente del repositorio (`packages/components/`, `tests/`, `docs/`) frente a los artefactos publicados en npm (`@lh-ui/vue3@1.1.0`, `@lh-ui/share@0.4.1`)
- Las descargas miden instalaciones reales; las estrellas miden atención. No son intercambiables, por lo que se muestran juntas

## Panorama de las bibliotecas Vue 3 (2026-11-05)

| Biblioteca | Descargas semanales npm | Estrellas GitHub | Último push | Posicionamiento | Modelo |
| --- | --- | --- | --- | --- | --- |
| Vuetify | 1,319,715 | 41,032 | 2026-11-04 | Framework full-stack Material Design | OSS + temas/consultoría de pago |
| PrimeVue | 1,031,126 | 14,450 | 2026-09-24 | Suite UI multi-framework | OSS + PrimeFaces comercial |
| Element Plus | 765,555 | 27,840 | 2026-11-04 | La biblioteca Vue 3 empresarial más usada en China | OSS puro |
| Ant Design Vue | 235,576 | 21,702 | 2026-10-22 | Implementación Vue de Ant Design | OSS puro |
| Naive UI | 195,115 | 18,603 | 2026-10-26 | TypeScript nativo, temas profundamente personalizables | OSS puro |
| Vant | 100,492 | 24,410 | 2026-11-04 | Componentes para móvil H5 | OSS puro (Youzan) |
| TDesign Vue Next | 31,488 | 2,201 | 2026-11-05 | Tencent, sistema de diseño multiplataforma | OSS puro |
| Arco Design Vue | 25,444 | 3,120 | 2026-10-30 | ByteDance, sistema de diseño empresarial | OSS puro |
| **lh-ui-plus** | **9** | **0** | ver más abajo | Biblioteca empresarial de estilo chino (tinta) | OSS puro |

La conclusión es inequívoca: **las bibliotecas líderes mueven de cientos de miles a millones de descargas semanales; esta biblioteca tiene un solo dígito, en la fase de "publicada pero sin adopción"**. Es un problema de distribución y confianza, no de calidad; a continuación presentamos las pruebas y un plan de crecimiento.

## Matriz de características

| Característica | lh-ui-plus | Element Plus | Ant Design Vue | Naive UI | Vuetify |
| --- | --- | --- | --- | --- | --- |
| Lenguaje de estilos | Variables CSS (190 tokens) | Variables SCSS | Tokens Less + variables CSS | CSS-in-JS + funciones de tema | SASS + clases generadas |
| Modo oscuro | ✅ | ✅ | ✅ | ✅ | ✅ |
| Temas predefinidos | ✅ 5 (estilo chino) | ❌ (manual) | ❌ (manual) | ❌ (manual) | ✅ |
| Fondos con patrón | ✅ 6 tipos | ❌ | ❌ | ❌ | ❌ |
| Núcleo multi-framework | ✅ lógica pura en `@lh-ui/share`; la familia incluye versiones Vue 2 / React | ❌ | ❌ | ❌ | ❌ |
| i18n | ✅ sitio de docs en 9 idiomas; textos de componentes vía paquetes de idioma | ✅ | ✅ | ✅ | ✅ |
| Layout atómico sx | ✅ integrado en 63/65 componentes | ❌ | ❌ | ❌ | ❌ |
| PassThrough | ❌ (sustituido por variables CSS + themeVars) | ❌ | ✅ | ✅ | ❌ |
| Nomenclatura BEM | `lh-` | `el-` | `ant-` | `n-` | `v-` |

## Evaluación de utilidad (completitud de ingeniería)

Verificada contra el código fuente y los artefactos publicados:

| Dimensión | Estado |
| --- | --- |
| Escala de componentes | 65 directorios, 83 componentes registrados (incl. subcomponentes Row/Col, Item) |
| Tipos | TypeScript completo, ~130 exportaciones de tipos públicos |
| Builds | ESM / CJS / UMD + `.d.ts` independientes, `files: ["es","lib","dist"]` |
| Importación bajo demanda | `sideEffects` configurado; tree-shaking y rutas de subimportación |
| Tests | 68 specs (65 uno por componente + 3 suites unitarias), Vitest + jsdom |
| Documentación | 65 páginas de componentes × 9 idiomas + 15 guías × 9 idiomas (~720 páginas) |
| Precisión de las tablas API | Las secciones API de los docs se generan desde `src/types.ts` con `pnpm api:check`: **la divergencia docs↔código se evita por construcción** |
| Temas | La fuente de las variables CSS es `@lh-ui/share/styles/theme/common/var.scss`, 190 variables `--lh-*` únicas |
| CI / Releases | GitHub Actions: lint → typecheck → tests → cobertura → docs build → build; changesets publica a npm |

**Conclusión**: como biblioteca *utilizable*, la completitud de ingeniería de lh-ui-plus es comparable a los competidores de nivel medio. Sus puntos débiles frente a los adultos del sector son el ecosistema, la confianza y la distribución, no la cantidad ni la calidad de los componentes.

## Auditoría de verificabilidad pública

¿Resiste esta biblioteca el escrutinio público? Verifícalo tú mismo:

| Comprobación | Resultado | Notas |
| --- | --- | --- |
| Paquete npm | ✅ Aprobado | [@lh-ui/vue3](https://www.npmjs.com/package/@lh-ui/vue3) 1.1.0 (publicado 2026-10-12, Apache-2.0), [@lh-ui/share](https://www.npmjs.com/package/@lh-ui/share) 0.4.1 |
| CDN | ✅ Aprobado | Los metadatos del paquete configuran unpkg / jsdelivr hacia `dist/vue3.js`: funciona con etiqueta script |
| Sitio de docs | ✅ Aprobado | [https://www.lhgb.top/lhui/vue3/](https://www.lhgb.top/lhui/vue3/) accesible, cambio de idioma correcto |
| Docs ↔ implementación | ✅ Aprobado | Muestreos (p. ej. ColorPicker) coinciden con `src/types.ts`; el test de registro verifica que cada directorio de componentes está registrado |
| Enlace al repositorio GitHub | ✅ Corregido (2026-11-06) | El campo `repository` de `package.json` apuntaba a `github.com/lhgb-top/lh-ui-plus` — **404 público**. Corregido en 1.2.0 al remoto real [lh-ui-vue3](https://github.com/lhgb-top/lh-ui-vue3) (el git remote de este repo; la organización aloja 10 repositorios de la familia) |
| Frescura del sitio desplegado | 🔄 Compilado, pendiente de subir | La página principal mostraba "58 componentes" mientras la fuente de datos local tiene 65 (incluidos los 7 de Wave G). La nueva compilación de 9 idiomas está lista; en cuanto se suba coincidirá |
| Completitud de dependencias | ✅ Corregido (2026-11-06) | El `@lh-ui/share@0.4.0` bloqueado localmente carecía de los estilos de los componentes Wave G (y 0.4.1 tampoco los incluía). **Corrección real**: share `0.5.0` añadió los `styles/` y `es/core/` de los siete componentes; esta biblioteca subió a `^0.5.0` con la regresión completa en verde |

## Alcance actual (misma vara de medir)

| Métrica | lh-ui-plus | Comparación (Element Plus) |
| --- | --- | --- |
| Descargas semanales npm | 9 | 765,555 |
| Descargas mensuales npm | 480 (2026-10-06 ~ 11-04) | ~3M |
| Estrellas GitHub | 0 (espejo público lh-ui-vue3) | 27,840 |
| Historial de versiones | 3 versiones (todas publicadas el mismo 2026-10-12) | Años de versiones continuos |

Honestamente: **esta biblioteca aún no tiene usuarios reales.** Tras publicar 1.0.0 y 1.1.0 el mismo día no hubo más versiones ni interacción comunitaria pública.

## Posicionamiento: la diferenciación del estilo chino y su techo

- **La diferenciación es real**: un lenguaje visual "china/ink-wash", fondos con patrón y paletas de pigmentos tradicionales **no tienen competidor directo** entre las bibliotecas Vue 3. Todas las líderes son lenguajes de diseño genéricos (Material / Ant / estilos neutros propios).
- **Audiencia**: apps de estilo chino, proyectos culturales, sitios personales, dashboards que necesitan una identidad visual fuerte; desarrolladores dispuestos a pagar un coste de compatibilidad por "que se vea bien".
- **El techo también es real**: la selección empresarial prioriza estabilidad, ecosistema y facilidad de contratación; el estilo visual pesa poco. El estilo chino es **un punto de entrada, no un foso defensivo**: a largo plazo se compite por calidad, docs y ecosistema.
- **Ventaja estructural**: el núcleo agnóstico al framework en `@lh-ui/share` permite que la familia (Vue 2 / React / Uniapp) comparta la misma lógica y estilos, una estructura de costes que la mayoría de competidores no puede igualar.

## Plan de crecimiento (por prioridad)

### P0 Reparar credibilidad (en una semana) — completado el 2026-11-06

1. **Corregir los campos `repository` / `bugs`** — ✅ hecho en 1.2.0, apuntando al repositorio público real
2. **Actualizar `@lh-ui/share` y publicar** — ✅ se publicó share `0.5.0` (con los estilos de los siete componentes); esta biblioteca subió a `^0.5.0` y se validó con regresión junto a 1.2.0
3. **Redesplegar el sitio de docs** — 🔄 compilación de 9 idiomas lista (65 componentes, incluida esta página); la subida a producción es manual
4. Badges del README (versión / licencia / descargas) — ✅ añadidos

### P1 Bajar la barrera de prueba (una o dos semanas)

1. **Playground online**: embeber StackBlitz / CodeSandbox para probar sin instalar nada
2. **Tutorial de 5 minutos por CDN**: destacar el uso con etiqueta script de `dist/vue3.js` (ya soportado, pero no visible en los docs)
3. **Plantilla de andamiaje**: `pnpm create lh-ui` o un repo plantilla de Vite, un comando para un proyecto funcional
4. Añadir una guía honesta de "para quién sirve / para quién no" en la página principal

### P2 Distribución de contenido (continuo)

1. **Publicación en comunidades**: artículos de lanzamiento en foros técnicos chinos (juejin / zhihu / SegmentFault / V2EX) con el gancho memorable de "biblioteca de componentes de estilo chino", capturas del estudio de temas y GIFs
2. **Envíos a directorios**: awesome-vue, la lista del ecosistema oficial de Vue, agregadores de bibliotecas UI
3. **SEO y artículos de comparación**: esta misma página es un activo — "comparativa de bibliotecas UI Vue 3" es una búsqueda de cola larga y los datos reales de esta página son indexables
4. Canales visuales: grabaciones de pantalla (el cambio de tema y los fondos con patrón destacan en vídeo corto)

### P3 Operación sostenida (mecanismos)

1. **Ritmo de publicación fijo** (changesets ya está integrado), con un changelog legible
2. Respuesta rápida a issues / PRs y una hoja de ruta pública
3. Acumular casos de uso reales, aunque al principio sean proyectos personales
4. Ampliar la narrativa de "estilo chino" a "sistema de diseño de estética oriental" para ganar mente de mercado

::: tip Objetivo
En la fase de arranque no se trata de competir con los líderes en descargas, sino de validar si la hipótesis del "estilo chino" consigue **los primeros usuarios reales y estrellas**. P0 + P1 deben completarse antes de la promoción (P2), o el tráfico aterrizará en un repo 404 y una documentación obsoleta.
:::

## Guía de elección

| Necesidad | Recomendación |
| --- | --- |
| Estilo chino / fondos con patrón / estética oriental | **lh-ui-plus** (única opción hoy) |
| Dashboards empresariales genéricos, estabilidad | Element Plus / Ant Design Vue |
| Personalización profunda de temas, TypeScript nativo | Naive UI |
| Material Design multiplataforma | Vuetify |
| Móvil H5 | Vant |
| Sistemas de diseño de Tencent / ByteDance | TDesign / Arco Design Vue |
| Una sola lógica de componentes compartida entre frameworks | **lh-ui-plus** (núcleo `@lh-ui/share`; la familia incluye versiones Vue 2 / React) |
