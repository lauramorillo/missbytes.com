# MissBytes (`missbytes.com`)

Sitio web personal, CV interactivo, catálogo de charlas/talleres y blog técnico bilingüe (**Español / Inglés**) de **Laura Morillo-Velarde**, construido con [Astro 5](https://astro.build/).

## ✨ Qué incluye

- **100 % bilingüe (`ES` y `EN`)**:
  - Rutas en español en la raíz (`/`, `/blog/`, `/talks/`, `/cv/`) y en inglés bajo `/en/` (`/en/`, `/en/blog/`, `/en/talks/`, `/en/cv/`).
  - Selector de idioma inteligente en la cabecera que cambia directamente a la traducción exacta del artículo que estás leyendo (`translationKey`).
- **Todo el contenido migrado y traducido (56 entradas = 28 en ES + 28 en EN)**:
  - **4 artículos de Medium** + **16 imágenes descargadas en local**.
  - **24 artículos únicos de WordPress** + **58 imágenes rescatadas en local**.
- **Charlas, Talleres y Comunidad (`src/content/talks/`)**:
  - Modelo de dos niveles (**Charla/Taller → Ediciones**) ideal cuando impartes la misma charla o taller en múltiples eventos.
  - Tres vistas interactivas automáticas: **Catálogo agrupado** (con enlaces a slides en Firebase/Web, PDF, PPTX, YouTube y repositorio GitHub), **Historial cronológico de eventos** y **Comunidades**.
- **CV moderno e imprimible (`/cv` y `/en/cv`)**:
  - Incluye botón **Imprimir / Guardar PDF** con hoja de estilos `@media print` optimizada.
- **Modo claro / oscuro nativo** sin parpadeos (FOUC-free con `color-scheme` y `light-dark()`), transiciones nativas entre páginas (`@view-transition`), **RSS** (`/rss.xml` y `/en/rss.xml`) y **Sitemap**.

---

## 🚀 Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:4321` en tu navegador. Para compilar la versión estática de producción:

```bash
npm run build
npm run preview
```

---

## ✍️ Cómo añadir contenido nuevo

### 1. Añadir una nueva edición a una charla o crear una charla/taller
Edita o crea un archivo `.md` dentro de `src/content/talks/`:

```yaml
---
id: "mi-nueva-charla"
type: "talk" # "talk" | "workshop"
featured: true
order: 1
title:
  es: "Título en español"
  en: "Title in English"
summary:
  es: "Resumen de la charla..."
  en: "Talk abstract..."
tags: ["Google Cloud", "IA"]
languages: ["es", "en"]
slidesWebUrl: "https://tu-deck.web.app"      # Firebase / Slidev / Reveal.js
slidesPdfUrl: "/slides/mi-charla.pdf"        # PDF dentro de public/slides/
slidesPptxUrl: "https://github.com/..."      # Enlace a GitHub Releases para PPTX pesados
videoUrl: "https://youtube.com/watch?v=..."  # Mejor grabación principal
repoUrl: "https://github.com/lauramorillo/..."
events:
  - name: "DevFest Zaragoza"
    date: 2026-11-28
    location: "Zaragoza, ES"
    lang: "es"
    videoUrl: "https://youtube.com/watch?v=..." # Opcional si esa edición tuvo vídeo propio
---
```

### 2. Escribir un nuevo artículo en el blog
Crea una carpeta por artículo dentro de su año en `src/content/blog/<YYYY>/<YYYY-MM-DD-tema>/` con sus dos versiones `es.md` y `en.md`, indicando `urlSlug` en el frontmatter para definir el slug exacto de cada idioma (`/blog/<urlSlug>/` y `/en/blog/<urlSlug>/`):

```yaml
---
title: "Título del artículo"
description: "Resumen corto para tarjetas y SEO."
urlSlug: "mi-post-en-espanol"
pubDate: 2026-12-08
lang: "es"
translationKey: "mi-nuevo-articulo"
originalLang: "es"
isTranslated: false
source: "missbytes"
heroImage: "/images/blog/mi-post/portada.png"
tags: ["google-cloud", "ai"]
# Opcionales (en en.md) para controlar la sindicación automática a Dev.to:
# devto: false          # Excluye este artículo de Dev.to (por defecto: true en posts nuevos)
# devtoPersonal: true   # Publica en dev.to/laura_morillo en vez de en dev.to/gde (por defecto: false)
---
```

### 3. Sindicación automática a Dev.to (`dev.to/gde`) y Buffer

- **Automático en GitHub Actions (`.github/workflows/deploy.yml`):**
  Con el secret `DEVTO_API_KEY` configurado en **GitHub → Settings → Secrets and variables → Actions**, después de cada despliegue a `missbytes.com`:
  - **Nuevo artículo (`en.md` añadido, `pubDate` ≤ 30 días):** se publica automáticamente en **Google Developer Experts** (`https://dev.to/gde`, `organization_id: 11939`) con la fecha/hora actual, `canonical_url` y portada `1200×630`.
  - **Edición de un artículo (`en.md` modificado):** si su `canonical_url` ya existe en Dev.to, actualiza el artículo existente (`PUT /api/articles/{id}`) sin duplicarlo.
- **Controles opcionales (frontmatter de `en.md` y ejecución manual):**

  | Qué quieres hacer | Cómo activarlo |
  | :--- | :--- |
  | Publicar en `dev.to/gde` y actualizar al editar | **Por defecto** (no hay que añadir nada) |
  | **No** publicar un artículo concreto en Dev.to | Añadir `devto: false` en el frontmatter de `en.md` |
  | Publicar en tu perfil personal (`dev.to/laura_morillo`) y **no** en `dev.to/gde` | Añadir `devtoPersonal: true` en el frontmatter de `en.md` |
  | Publicar en Dev.to un artículo antiguo (> 30 días) bajo demanda | En GitHub: **Actions → Deploy MissBytes to GitHub Pages → Run workflow** → rellenar `devto_post` (y marcar `devto_draft` si lo quieres como borrador) |
  | Sacar enlaces ES/EN y *First Comment* para **Buffer** | `npm run syndicate -- --latest --social --dry-run` |

---

## 🌐 Despliegue en GitHub Pages + Dominio `missbytes.com`

El proyecto ya incluye `.github/workflows/deploy.yml` y `public/CNAME` (`missbytes.com`):

1. En el repositorio de GitHub ve a **Settings → Pages**.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. En **Custom domain**, escribe `missbytes.com` y marca **Enforce HTTPS**.
4. En tu proveedor de DNS para `missbytes.com`:
   - Registros `A` para `@` (`missbytes.com`) apuntando a las IPs de GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
   - Registro `CNAME` para `www` apuntando a `<tu-usuario>.github.io`.
   - Para `blog.missbytes.com`: configura una redirección HTTP `301` en tu registrador de dominio (o Cloudflare) hacia `https://missbytes.com/blog/`.
