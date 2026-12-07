export type Lang = 'es' | 'en';

export const ui = {
  es: {
    'nav.home': 'Inicio',
    'nav.blog': 'Blog',
    'nav.talks': 'Charlas y Talleres',
    'nav.cv': 'Sobre mí / CV',
    'nav.langSwitch': 'English',
    'nav.langSwitchShort': 'EN',
    'theme.toDark': 'Cambiar a tema oscuro',
    'theme.toLight': 'Cambiar a tema claro',

    'home.greeting': 'Hola, soy Laura Morillo-Velarde',
    'home.heroTitle': 'Cloud, ingeniería de software, IA práctica y comunidad.',
    'home.heroSubtitle':
      'Ingeniera de software desde 2007 y Google Developer Expert en Google Cloud. Aquí comparto artículos técnicos en español e inglés, el material de mis charlas y talleres, y mis proyectos.',
    'home.ctaBlog': 'Leer artículos',
    'home.ctaTalks': 'Ver charlas y slides',
    'home.ctaCv': 'Ver CV completo',
    'home.latestPosts': 'Últimos artículos',
    'home.viewAllPosts': 'Ver todos los artículos →',
    'home.featuredTalks': 'Charlas y talleres recientes',
    'home.viewAllTalks': 'Ver catálogo e historial completo →',
    'home.statsArticles': 'Artículos bilingües',
    'home.statsSessions': 'Sesiones impartidas (Sep–Dic)',
    'home.statsExperience': 'Años creando software',

    'blog.title': 'Blog',
    'blog.subtitle':
      'Artículos sobre Google Cloud, Terraform, DevSecOps, BigQuery, Vertex AI y aprendizajes reales construyendo software — todos disponibles en español e inglés.',
    'blog.filterAll': 'Todos',
    'blog.readMore': 'Leer artículo',
    'blog.minRead': 'min de lectura',
    'blog.translatedBadge': 'Traducción automática',
    'blog.originalBadge': 'Original',
    'blog.translatedNotice':
      'Este artículo fue escrito originalmente en {origLang} y traducido automáticamente para ofrecer toda la web en ambos idiomas.',
    'blog.readInOriginal': 'Leer versión original en {origLang} →',
    'blog.originallyOnMedium': 'Publicado originalmente en Medium',
    'blog.originallyOnWordpress': 'Migrado desde WordPress',
    'blog.backToBlog': '← Volver al blog',

    'talks.title': 'Charlas, Talleres y Comunidad',
    'talks.subtitle':
      'Un mismo taller o charla suele viajar por varias ciudades y comunidades. Aquí tienes tanto el catálogo agrupado con sus slides, repositorios y vídeos principales, como la línea temporal completa de cada edición.',
    'talks.tabCatalog': 'Catálogo de Charlas y Talleres',
    'talks.tabTimeline': 'Historial de Eventos',
    'talks.tabCommunity': 'Comunidades',
    'talks.typeTalk': 'Charla',
    'talks.typeWorkshop': 'Taller práctico',
    'talks.editionsCount': '{count} ediciones',
    'talks.editionSingle': '1 edición',
    'talks.whereDelivered': 'Dónde se ha impartido',
    'talks.slidesFirebase': 'Slides interactivas (Web)',
    'talks.slidesPdf': 'Slides (PDF)',
    'talks.slidesPptx': 'Presentación (PPTX)',
    'talks.watchVideo': 'Ver grabación (YouTube)',
    'talks.workshopRepo': 'Repositorio / Código',
    'talks.editionVideo': 'Vídeo',
    'talks.editionSlides': 'Slides',
    'talks.upcoming': 'Próximamente',
    'talks.editHint':
      'Nota: Las fichas de charlas viven en src/content/talks/ para que añadir una nueva fecha, PDF, vídeo de YouTube o presentación de Firebase lleve solo 3 líneas de YAML.',

    'cv.title': 'Sobre mí y CV',
    'cv.printBtn': 'Imprimir / Guardar PDF',
    'cv.experience': 'Experiencia Profesional',
    'cv.communities': 'Comunidades y Divulgación',
    'cv.skills': 'Tecnologías y Especialidades',
    'cv.education': 'Formación',
    'cv.languages': 'Idiomas',
    'cv.interests': 'Intereses',

    'footer.tagline': 'Ingeniería Cloud, IA práctica y comunidad — desde tu propio dominio y sin muros de pago.',
    'footer.rss': 'RSS',
  },
  en: {
    'nav.home': 'Home',
    'nav.blog': 'Blog',
    'nav.talks': 'Talks & Workshops',
    'nav.cv': 'About / CV',
    'nav.langSwitch': 'Español',
    'nav.langSwitchShort': 'ES',
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',

    'home.greeting': "Hi, I'm Laura Morillo-Velarde",
    'home.heroTitle': 'Cloud engineering, practical AI, software craft & community.',
    'home.heroSubtitle':
      'Software engineer since 2007 and Google Developer Expert in Google Cloud. Here I share bilingual technical articles, slides and repos from my talks and workshops, and side projects.',
    'home.ctaBlog': 'Read articles',
    'home.ctaTalks': 'Explore talks & slides',
    'home.ctaCv': 'View full CV',
    'home.latestPosts': 'Latest articles',
    'home.viewAllPosts': 'View all articles →',
    'home.featuredTalks': 'Recent talks & workshops',
    'home.viewAllTalks': 'Explore full catalog & event timeline →',
    'home.statsArticles': 'Bilingual articles',
    'home.statsSessions': 'Sessions delivered (Sep–Dec)',
    'home.statsExperience': 'Years building software',

    'blog.title': 'Blog',
    'blog.subtitle':
      'Practical engineering write-ups on Google Cloud, Terraform, DevSecOps, BigQuery, Vertex AI, and lessons learned building software — all available in both English and Spanish.',
    'blog.filterAll': 'All',
    'blog.readMore': 'Read article',
    'blog.minRead': 'min read',
    'blog.translatedBadge': 'Auto-translated',
    'blog.originalBadge': 'Original',
    'blog.translatedNotice':
      'This article was originally written in {origLang} and automatically translated so every post is available in both languages.',
    'blog.readInOriginal': 'Read original version in {origLang} →',
    'blog.originallyOnMedium': 'Originally published on Medium',
    'blog.originallyOnWordpress': 'Migrated from WordPress',
    'blog.backToBlog': '← Back to blog',

    'talks.title': 'Talks, Workshops & Community',
    'talks.subtitle':
      'Since I often deliver the same talk or hands-on workshop across multiple conferences and meetups, you can browse either the consolidated catalog (with canonical slides, repos, and recordings) or the full chronological event timeline.',
    'talks.tabCatalog': 'Talks & Workshops Catalog',
    'talks.tabTimeline': 'Event Timeline',
    'talks.tabCommunity': 'Communities',
    'talks.typeTalk': 'Talk',
    'talks.typeWorkshop': 'Hands-on Workshop',
    'talks.editionsCount': '{count} editions',
    'talks.editionSingle': '1 edition',
    'talks.whereDelivered': 'Where I delivered it',
    'talks.slidesFirebase': 'Interactive Slides (Web)',
    'talks.slidesPdf': 'Slides (PDF)',
    'talks.slidesPptx': 'Deck (PPTX)',
    'talks.watchVideo': 'Watch recording (YouTube)',
    'talks.workshopRepo': 'Workshop Repo / Code',
    'talks.editionVideo': 'Video',
    'talks.editionSlides': 'Slides',
    'talks.upcoming': 'Upcoming',
    'talks.editHint':
      'Note: Talk definitions live in src/content/talks/ so adding a new venue, PDF, YouTube recording, or Firebase deck takes just 3 lines of YAML.',

    'cv.title': 'About & Resume',
    'cv.printBtn': 'Print / Save as PDF',
    'cv.experience': 'Professional Experience',
    'cv.communities': 'Communities & Advocacy',
    'cv.skills': 'Skills & Stack',
    'cv.education': 'Education',
    'cv.languages': 'Languages',
    'cv.interests': 'Interests',

    'footer.tagline': 'Cloud engineering, practical AI, and community — self-hosted and paywall-free.',
    'footer.rss': 'RSS',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['es'], vars?: Record<string, string | number>): string {
  let str: string = ui[lang][key] ?? ui.es[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, String(v));
    }
  }
  return str;
}

export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'es') return clean;
  return clean === '/' ? '/en/' : `/en${clean}`;
}
