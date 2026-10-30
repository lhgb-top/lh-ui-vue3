# Comparación

Análisis comparativo de lh-ui-plus frente a otras bibliotecas de UI para Vue más populares.

## Comparación principal

| Característica | lh-ui-plus | Element Plus | Ant Design Vue | Naive UI |
|------|-----------|-------------|----------------|----------|
| Lenguaje de estilos | Variables CSS | Variables SCSS | Variables CSS (token Less) | Variables CSS |
| Modo oscuro | ✅ | ✅ | ✅ (token de tema) | ✅ |
| Fondos con patrón | ✅ 6 tipos | ❌ | ❌ | ❌ |
| Multi-framework | ✅ lógica en funciones puras | ❌ | ❌ | ❌ |
| Internacionalización | ✅ zh/en completos, el resto de paquetes de idioma son marcadores de posición | ✅ | ✅ | ✅ |
| Diseño con sx | ✅ | ❌ | ❌ | ❌ |
| PassThrough | ❌ | ❌ | ❌ | ❌ (sobreescritura de tema) |
| Nomenclatura BEM | `lh-` | `el-` | `ant-` | `n-` |

## Ventajas exclusivas

1. **Sistema de diseño de estilo chino** — paleta basada en pigmentos tradicionales chinos
2. **Sistema de temas con variables CSS (88+ tokens)** — más flexible de actualizar que SCSS
3. **Multi-framework** — lógica en funciones puras, adaptable en el futuro a React
4. **Sistema de fondos con patrón** — texturas SVG tradicionales de fondo
5. **Diseño rápido con sx** — estilos en línea atómicos similares a Tailwind

## Recomendaciones de elección

- Si necesitas **diseño chino / fondos con patrón** → lh-ui-plus
- Si necesitas **modo oscuro** → cualquiera de los cuatro
- Si necesitas **soporte multi-framework** → lh-ui-plus (la lógica de los componentes está desacoplada del framework)
- Si necesitas **un ecosistema completo y formularios de nivel empresarial** → Element Plus / Ant Design Vue
- Si necesitas **sobreescritura profunda del tema** → Naive UI (theme overrides)
