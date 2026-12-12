---
description: Directrices base obligatorias de diseño, UX, usabilidad móvil, accesibilidad (WCAG 2.2 AA), plataforma web moderna y publicación/sindicación automática del blog (Dev.to / Buffer) para missbytes.com.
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

## 5. Publicación de Artículos, Multimedia, Atribución GDE y Sindicación (Dev.to / Medium / Buffer)

- **Organización y frontmatter del blog (`src/content/blog/<YYYY>/<YYYY-MM-DD-clave>/{es.md, en.md}`):**
  - Cada artículo tiene su propia carpeta dentro de su año, con `es.md` y `en.md` vinculados mediante el mismo `translationKey`.
  - Define siempre el slug de la URL con **`urlSlug`** en el frontmatter. **Nunca** uses las claves reservadas `slug` ni `id` en archivos Markdown del blog (el `glob()` loader de Astro 5 sobrescribe `entry.id` y provoca colisiones cuando español e inglés comparten slug).
  - En `en.md`, coloca en las **4 primeras posiciones** de `tags` al menos 2–3 etiquetas de gran audiencia en Dev.to (por ejemplo `ai`, `postgres`, `database`, `security`, `devops`, `cloud`, `architecture`) combinadas con la tecnología específica, ya que Dev.to solo toma los 4 primeros tags del frontmatter.
  - En las traducciones o artículos en inglés (`en.md`), cuida que la prosa suene natural y escrita por la autora, manteniendo su voz en primera persona y criterio técnico real, y evitando muletillas típicas de IA (consulta la skill `humanizer` si está disponible).
  - Cuando incluyas un `<video>` en Markdown, escribe la etiqueta de apertura `<video ...>` en **una sola línea** dentro de `<figure class="prose-media">...</figure>` (CommonMark escapa `<video>` multilínea como párrafo) e incluye dentro un `<img src="...gif" alt="...">` de respaldo para navegadores y plataformas externas como Dev.to o Medium.
- **Atribución oficial GDE (parámetros UTM en enlaces a Google y hashtags en redes):**
  - **UTMs obligatorias en enlaces a sitios de Google:** Siempre que en un artículo (`es.md` y `en.md`), guía o `README` enlaces a cualquier sitio o documentación para desarrolladores de Google (`cloud.google.com`, `docs.cloud.google.com`, `console.cloud.google.com`, `developers.google.com`, `ai.google.dev`, `aistudio.google.com`, `firebase.google.com`, `web.dev`, `angular.dev`, `flutter.dev`, `developer.android.com`, `developer.chrome.com`, etc.), añade los parámetros UTM oficiales del programa GDE:
    - Si la URL no lleva parámetros: añade **`?utm_campaign=deveco_gdemembers&utm_source=deveco`**
    - Si la URL ya lleva parámetros (p. ej. `?hl=es-419`): añade **`&utm_campaign=deveco_gdemembers&utm_source=deveco`**
    - Si la URL tiene un fragmento `#seccion`, coloca siempre los parámetros UTM **antes** del `#seccion`.
    - *(No apliques estas UTMs si el artículo lleva `devtoPersonal: true` / `devto: false` por ser ajeno al ecosistema Google/GDE).*
  - **Hashtags oficiales GDE en redes sociales / Buffer:** Siempre que generes borradores o copys para compartir contenido del ámbito Google/GDE en redes sociales (LinkedIn, Bluesky, X/Twitter, Buffer), incluye los hashtags oficiales **`#GDE`** y **`#GoogleDeveloperExperts`** junto con los hashtags técnicos del artículo (dejando siempre los enlaces al blog en el *First Comment* en LinkedIn para no penalizar el alcance orgánico).
- **Sindicación automática a Dev.to (`https://dev.to/gde`) vía GitHub Actions:**
  - El workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) ejecuta `node scripts/syndicate.mjs --ci` ([scripts/syndicate.mjs](scripts/syndicate.mjs)) tras cada despliegue a `missbytes.com` usando el secret `DEVTO_API_KEY`:
    1. **Nuevo `en.md` añadido (`git add`, con `pubDate` ≤ 30 días):** se publica automáticamente en la organización **Google Developer Experts** (`https://dev.to/gde`, `organization_id: 11939`) con fecha/hora actual, `canonical_url` apuntando a `https://missbytes.com/en/blog/<urlSlug>/`, imagen de portada `1200×630` (`/og/en/<urlSlug>.jpg`), hasta 4 tags alfanuméricos normalizados y bloques `<video>` convertidos a GIF + enlace al vídeo HD.
    2. **Edición de cualquier `en.md` ya existente en Dev.to:** se localiza automáticamente por su `canonical_url` (`GET /api/articles/me/all`) y se actualiza in-place (`PUT /api/articles/{id}`) conservando su estado sin crear duplicados.
  - **Controles opcionales en el frontmatter de `en.md`** (esquema en [src/content.config.ts](src/content.config.ts)):
    - `devto: false` — **No publicar ni sincronizar en Dev.to.** Úsalo para artículos personales, anuncios breves o posts que no deban sindicarse en Dev.to.
    - `devtoPersonal: true` — **Publicar en el perfil personal (`https://dev.to/laura_morillo`)** en lugar de en la organización `Google Developer Experts` (`dev.to/gde`). Úsalo para artículos técnicos que no estén relacionados con el ámbito GDE / Google Cloud / IA / arquitectura.
    - **Regla para agentes de IA:** Al crear un nuevo artículo en `src/content/blog/`, ten presente que `en.md` se publicará automáticamente en `dev.to/gde` al hacer `push` a `main`. Si el artículo no es técnico o no encaja en `Google Developer Experts`, pregunta antes a la usuaria si desea añadir `devto: false` o `devtoPersonal: true` en `en.md`.
  - **Sincronización manual de artículos antiguos y kit para Buffer:**
    - Los artículos antiguos (`pubDate` > 30 días) que aún no estén en Dev.to no se autopublican en un `push` normal para evitar publicar archivo histórico por accidente; para publicar uno bajo demanda, usa **GitHub Actions → Deploy MissBytes to GitHub Pages → Run workflow** (`devto_post` + opcional `devto_draft`) o `npm run syndicate -- <carpeta> --publish` en local.
    - Para generar los enlaces ES/EN y el bloque *First Comment* de LinkedIn listos para programar en **Buffer**: ejecuta `npm run syndicate -- --latest --social --dry-run`.

## 6. Checklist de Verificación antes de Entregar

1. Ejecuta `npm run build` y confirma que las rutas en español e inglés compilan sin errores.
2. Verifica el diseño en viewport móvil (~360–390 px) y escritorio, tanto en **modo claro** como en **modo oscuro**, comprobando que ninguna barra fija supere una línea ni invada el espacio de lectura.
3. Recorre los cambios con teclado (`Tab` / `Shift+Tab` / `Esc`) verificando foco visible, nombres accesibles y ausencia de trampas de foco.
