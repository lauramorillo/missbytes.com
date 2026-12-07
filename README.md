# MissBytes (`missbytes.com`)

Sitio web personal, CV interactivo, catálogo de charlas/talleres y blog técnico bilingüe (**Español / Inglés**) de **Laura Morillo-Velarde**, construido con [Astro 5](https://astro.build/).

## ✨ Qué incluye

- **100 % bilingüe (`ES` y `EN`)**:
  - Rutas en español en la raíz (`/`, `/blog/`, `/talks/`, `/cv/`) y en inglés bajo `/en/` (`/en/`, `/en/blog/`, `/en/talks/`, `/en/cv/`).
  - Selector de idioma inteligente en la cabecera que cambia directamente a la traducción exacta del artículo que estás leyendo (`translationKey`).
- **Todo el contenido migrado y traducido (56 entradas = 28 en ES + 28 en EN)**:
  - **4 artículos de Medium** + **16 imágenes descargadas en local**.
  - **24 artículos únicos de WordPress** (36 entradas originales consolidadas + las 12 traducciones que faltaban para que todo esté en ambos idiomas) + **50 imágenes rescatadas en local**.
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
Crea el archivo en `src/content/blog/es/mi-post.md` y su pareja en `src/content/blog/en/my-post.md` compartiendo la misma clave `translationKey`:

```yaml
---
title: "Título del artículo"
description: "Resumen corto para tarjetas y SEO."
pubDate: 2026-12-08
lang: "es"
translationKey: "mi-nuevo-articulo"
originalLang: "es"
isTranslated: false
source: "missbytes"
heroImage: "/images/blog/mi-post/portada.png"
tags: ["google-cloud", "ai"]
---
```

### 3. Nota sobre 13 imágenes antiguas de `blog.missbytes.com/wp-content/uploads/` (2016–2018)
Durante la migración, las 50 imágenes alojadas en `files.wordpress.com` y las 16 de Medium se descargaron en local, pero `blog.missbytes.com` devolvía `502 Bad Gateway` para 13 fotos subidas entre 2016 y 2018. Se han dejado documentadas como comentario HTML (`<!-- Imagen original pendiente de recuperar... -->`) en sus respectivos posts para que no aparezcan iconos rotos; si recuperas la carpeta `wp-content/uploads/` por FTP/SSH, basta con copiar esos 13 archivos a `public/images/blog/wp/` y descomentar la etiqueta `![...](/images/blog/wp/...)`.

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
