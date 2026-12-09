---
description: Directrices base obligatorias de diseño, UX, usabilidad móvil, accesibilidad (WCAG 2.2 AA) y plataforma web moderna para missbytes.com.
---

# Directrices de Diseño, UX y Accesibilidad — MissBytes (`missbytes.com`)

Este archivo define las reglas base que **cualquier agente de IA o desarrollador** debe respetar siempre al modificar estilos, componentes, contenidos o añadir nuevas funcionalidades en este repositorio.

## 1. Arquitectura e Identidad Visual

- **Stack ligero y nativo:** Sitio estático en **Astro 5** bilingüe (`/` en español y `/en/` en inglés), estilado con CSS moderno nativo ([src/styles/global.css](src/styles/global.css)) y componentes Astro sin frameworks JS pesados en el cliente.
- **Identidad de marca en cabecera:** Mantener siempre juntos el emblema vectorial completo con la nube (`/brand/missbytes-logo.svg`), el wordmark `missbytes` (con acento aurora) y el subtítulo `Laura Morillo-Velarde` debajo.
- **Paridad bilingüe estricta (`es` / `en`):** Todo texto visible **y todo texto accesible** (`aria-label`, `alt`, mensajes de estado) debe vivir en [src/i18n/ui.ts](src/i18n/ui.ts) o en los datos localizados correspondientes. Nunca dejes cadenas hardcodeadas en un solo idioma.

## 2. Usabilidad (UX) y Diseño Mobile-First

- **Contenido primero y reducción de ruido visual:**
  - Cualquier barra persistente (`position: sticky` o `fixed`) debe ocupar **una única fila** y **menos del 12 % de la altura del viewport** en móvil (~52–60 px).
  - No añadas popups intrusivos, modales automáticos al cargar ni múltiples barras fijas apiladas.
- **Adaptación intrínseca en lugar de breakpoints rígidos:**
  - Prioriza medición real del contenido (`ResizeObserver` para colapsar navegación cuando la fila deje de caber), `@container` queries, `clamp()`, `min()` y layouts fluidos frente a puntos de corte arbitrarios en píxeles que puedan romperse al cambiar entre español e inglés o al ampliar el tamaño de fuente del navegador.
- **Controles táctiles y descubribilidad:**
  - Respeta un tamaño mínimo de área interactiva de **`24×24 px`** (WCAG 2.5.8 AA) y apunta a **`≥ 44×44 px`** en pantallas táctiles (`@media (pointer: coarse)`), con separación suficiente entre botones contiguos.
  - Acompaña los iconos de navegación crítica (como `☰ Menú`) con una etiqueta textual clara cuando mejore la comprensibilidad y el área de pulsación.
- **Legibilidad editorial:**
  - Mantén anchos de lectura cómodos (`60–75ch`) en textos largos, jerarquía visual clara y espaciado generoso sin provocar *Cumulative Layout Shift* (reserva siempre dimensiones `width`/`height` o `aspect-ratio` en imágenes).

## 3. Estándares Modernos de Plataforma Web

- **HTML y CSS nativos antes que JS a medida:**
  - Usa primitivas nativas del navegador: **Popover API** (`popover="auto"` + `popovertarget`) para menús desplegables, `<dialog>` con `.showModal()` para modales reales, `light-dark()` con `color-scheme: light dark` para temas, CSS Anchor Positioning con declaración previa de fallback, propiedades lógicas (`inline-size`, `block-size`, `margin-inline`, `padding-block`) y unidades de viewport dinámicas (`dvh`, `dvw`).
- **Progressive Enhancement y política de soporte:**
  - Las funcionalidades *Baseline Widely Available* se usan directamente.
  - Para funcionalidades *Baseline Newly Available* (como Popover, Anchor Positioning, `@starting-style`, `transition-behavior: allow-discrete` o Scroll-driven Animations), incluye siempre el fallback ligero recomendado o carga condicional de polyfill mediante *feature detection* (por ejemplo, `if (!Object.hasOwn(HTMLElement.prototype, 'popover')) import('@oddbird/popover-polyfill')`).
  - Declara `transition-behavior: allow-discrete` siempre como propiedad separada después de `transition` (nunca dentro del shorthand) y mantén `@starting-style` en el nivel raíz.
  - Si tienes disponible la skill **`modern-web-guidance`**, consúltala al inicio de cualquier tarea de HTML, CSS o JS de cliente.

## 4. Accesibilidad Obligatoria (WCAG 2.2 Nivel AA)

- **Estructura semántica, Landmarks y navegación rápida:**
  - Un único `<main>` por página y un enlace **«Saltar al contenido principal»** (*skip link*) visible al recibir foco al inicio del documento.
  - Mantén una jerarquía estricta de encabezados (`<h1>` único por página → `<h2>` → `<h3>`…) sin saltar niveles ni crear falsos encabezados con `<div>` o `<span>`.
  - En listas `<ul>` u `<ol>` fuera de `<nav>` que usen `list-style: none`, añade `role="list"` para preservar la semántica de lista en Safari / VoiceOver.
  - No incluyas el nombre del rol dentro de `aria-label` (usa `aria-label="Principal"` / `"Primary"` en `<nav>`, no `"Navegación principal"`).
- **Teclado y gestión del foco:**
  - Toda funcionalidad debe poder usarse solo con teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc` y flechas en widgets compuestos).
  - Usa siempre elementos interactivos nativos (`<button type="button">`, `<a href="...">`). Nunca uses `<div>`/`<span>` clicables ni valores positivos de `tabindex`.
  - El orden visual en pantalla debe coincidir con el orden del DOM / `Tab` (evita reordenar controles interactivos con `order` o `row-reverse`).
  - Garantiza un indicador `:focus-visible` nítido (`outline` con `outline-offset`, contraste `≥ 3:1`) en todos los enlaces y botones, y mantén `scroll-padding-block-start` en `:root` acorde a la altura de la cabecera fija para cumplir **WCAG 2.4.11 (Focus Not Obscured)**.
  - Si se usa un patrón ARIA compuesto (como `role="tablist"` / `role="tab"`), implementa su contrato completo de teclado (*roving tabindex* `0`/`-1` y navegación con flechas `←`/`→`, `Home`, `End`). Para barras simples de filtros independientes o excluyentes sin flechas, prefiere `<div role="group" aria-label="...">` con botones `aria-pressed="true|false"` y anuncia cambios dinámicos de resultados mediante una región `aria-live="polite"`.
- **Contraste, Color y Modos de Alto Contraste:**
  - Contraste mínimo **`4.5:1`** para texto normal/pequeño (verificando explícitamente `--text-muted` tanto sobre `--bg-surface` como sobre `--bg-elevated`, y el texto blanco sobre **todos los puntos** de cualquier degradado `linear-gradient`) y **`3:1`** para texto grande, iconos y bordes/estados de interfaz.
  - Nunca transmitas estado o selección únicamente mediante el color: acompáñalo de texto, iconografía, borde/forma y el atributo semántico correspondiente (`aria-current="page"`, `aria-pressed`, `aria-selected`).
  - Soporta **Modo de Colores Forzados (`@media (forced-colors: active)`)**: asegura que elementos con `background-clip: text; color: transparent` (como `.text-aurora`) y estados activos basados en degradados o `box-shadow` muestren texto legible y un borde/contorno sólido con colores del sistema.
- **Imágenes, SVG, Enlaces e Idioma de partes:**
  - Toda `<img>` informativa requiere un `alt` descriptivo del contenido/propósito. Usa `alt=""` únicamente en imágenes decorativas o miniaturas de tarjeta cuyo texto repetiría palabra por palabra el encabezado contiguo.
  - Todo `<svg>` decorativo debe llevar `aria-hidden="true"`. Nunca uses `title` como único mecanismo de nombre accesible.
  - Desambigua enlaces repetidos en una misma vista (como múltiples botones *«Ver vídeo»*, *«Slides PDF»* o *«Verificar credencial»*) añadiendo contexto al nombre accesible sin alterar el inicio del texto visible (WCAG 2.5.3 *Label in Name*).
  - Declara `lang="en"` o `lang="es"` en fragmentos o títulos relevantes cuyo idioma difiera del idioma principal de la página (WCAG 3.1.2 *Language of Parts*).
- **Movimiento y animaciones:**
  - Respeta siempre `@media (prefers-reduced-motion: reduce)` / `no-preference`, limitando las animaciones a propiedades componibles (`opacity`, `translate`, `transform`).

## 5. Checklist de Verificación antes de Entregar

1. Ejecuta `npm run build` y confirma que las rutas en español e inglés compilan sin errores.
2. Verifica el diseño en viewport móvil (~360–390 px) y escritorio, tanto en **modo claro** como en **modo oscuro**, comprobando que ninguna barra fija supere una línea ni invada el espacio de lectura.
3. Recorre los cambios con teclado (`Tab` / `Shift+Tab` / `Esc`) verificando foco visible, nombres accesibles y ausencia de trampas de foco.
