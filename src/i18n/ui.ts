export type Lang = 'es' | 'en';

export const ui = {
  es: {
    'nav.home': 'Inicio',
    'nav.blog': 'Blog',
    'nav.talks': 'Charlas & Comunidad',
    'nav.cv': 'Sobre mí / CV',
    'nav.langSwitch': 'Switch to English',
    'nav.langSwitchShort': 'EN',
    'theme.toDark': 'Cambiar a tema oscuro',
    'theme.toLight': 'Cambiar a tema claro',

    'home.greeting': 'Laura Morillo-Velarde',
    'home.heroTitlePre': 'Ingeniería Cloud,',
    'home.heroTitleHighlight': 'IA en acción',
    'home.heroTitlePost': 'y comunidad sin filtros.',
    'home.heroSubtitle':
      'Platform & Cloud Engineer desde 2007 y Google Developer Expert en Google Cloud. Actualmente en una etapa sabática creativa recorriendo comunidades con charlas, talleres gamificados y experimentos reales con IA.',
    'home.ctaTalks': 'Explorar charlas y talleres',
    'home.ctaBlog': 'Leer el blog',
    'home.ctaCv': 'Ver trayectoria / CV',
    'home.latestPosts': 'Últimos artículos',
    'home.viewAllPosts': 'Explorar archivo completo',
    'home.featuredTalks': 'En gira · Charlas y talleres recientes',
    'home.viewAllTalks': 'Ver las 78+ sesiones, vídeos y podcasts',
    'home.statsArticles': 'Artículos',
    'home.statsSessions': 'Charlas y talleres',
    'home.statsAttendees': 'Asistentes en vivo',
    'home.statsExperience': 'Años creando software',
    'home.tourLabel': 'Gira 2026 · Múnich · Andorra · Madrid · Barcelona · Málaga · Palma · Alicante · Burgos · Gran Canaria',

    'blog.title': 'Artículos & Experimentos',
    'blog.subtitle':
      'Arquitecturas en Google Cloud, Terraform, DevSecOps para agentes de IA, BigQuery, Vertex AI y crónicas de ingeniería y comunidad.',
    'blog.filterAll': 'Todos',
    'blog.featuredLabel': 'Artículo destacado',
    'blog.readMore': 'Leer artículo',
    'blog.minRead': 'min',
    'blog.originallyOnMedium': 'Publicado originalmente en Medium',
    'blog.originallyOnWordpress': 'Archivo MissBytes',
    'blog.backToBlog': '← Todos los artículos',

    'talks.title': 'Charlas, Talleres & Comunidad',
    'talks.subtitle':
      'Registro vivo de mis contribuciones como Google Developer Expert desde 2018: charlas internacionales, talleres prácticos gamificados, grabaciones en YouTube, podcasts y comunidades.',
    'talks.statTalks': 'Charlas',
    'talks.statWorkshops': 'Talleres prácticos',
    'talks.statAttendees': 'Asistentes en directo',
    'talks.statCountries': 'Países y 25+ ciudades',
    'talks.tabCatalog': 'Catálogo Agrupado',
    'talks.tabTimeline': 'Línea Temporal (2018–2026)',
    'talks.tabMedia': 'Vídeos, Mesas & Podcasts',
    'talks.tabCommunity': 'Comunidades',
    'talks.filterAll': 'Todo',
    'talks.filterTalks': 'Solo charlas',
    'talks.filterWorkshops': 'Solo talleres',
    'talks.filterVideo': 'Con vídeo YouTube',
    'talks.typeTalk': 'Charla',
    'talks.typeWorkshop': 'Taller práctico',
    'talks.editionsCount': '{count} ediciones',
    'talks.editionSingle': '1 edición',
    'talks.whereDelivered': 'Ediciones impartidas',
    'talks.slidesFirebase': 'Slides Web',
    'talks.slidesPdf': 'Slides PDF',
    'talks.slidesPptx': 'Deck PPTX',
    'talks.watchVideo': 'Ver charla en YouTube',
    'talks.workshopRepo': 'Código / Repo',
    'talks.editionVideo': 'Ver vídeo',
    'talks.editionEvent': 'Evento',
    'talks.attendeesUnit': 'asist.',
    'talks.mediaPanel': 'Mesa redonda',
    'talks.mediaPodcast': 'Podcast',
    'talks.mediaInterview': 'Entrevista / Directo',

    'cv.title': 'Trayectoria & CV',
    'cv.printBtn': 'Descargar / Imprimir PDF',
    'cv.experience': 'Trayectoria Profesional',
    'cv.sabbaticalBadge': 'Etapa actual',
    'cv.communities': 'Liderazgo en Comunidades',
    'cv.skills': 'Stack & Especialidades',
    'cv.education': 'Formación',
    'cv.languages': 'Idiomas',
    'cv.interests': 'Fuera de la pantalla',

    'footer.tagline': 'Cloud, código, IA aplicada y comunidad desde mi propio rincón de internet.',
    'footer.rss': 'RSS',
  },
  en: {
    'nav.home': 'Home',
    'nav.blog': 'Blog',
    'nav.talks': 'Talks & Community',
    'nav.cv': 'About / CV',
    'nav.langSwitch': 'Cambiar a Español',
    'nav.langSwitchShort': 'ES',
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',

    'home.greeting': 'Laura Morillo-Velarde',
    'home.heroTitlePre': 'Cloud engineering,',
    'home.heroTitleHighlight': 'AI in the wild',
    'home.heroTitlePost': '& community craft.',
    'home.heroSubtitle':
      'Platform & Cloud Engineer since 2007 and Google Developer Expert in Google Cloud. Currently on an intentional creative sabbatical touring tech communities with talks, gamified AI workshops, and open-source experiments.',
    'home.ctaTalks': 'Explore talks & workshops',
    'home.ctaBlog': 'Read the blog',
    'home.ctaCv': 'Career & CV',
    'home.latestPosts': 'Latest writing',
    'home.viewAllPosts': 'Browse full archive',
    'home.featuredTalks': 'On Tour · Recent talks & workshops',
    'home.viewAllTalks': 'Explore all 78+ sessions, videos & podcasts',
    'home.statsArticles': 'Articles',
    'home.statsSessions': 'Talks & workshops',
    'home.statsAttendees': 'Live attendees',
    'home.statsExperience': 'Years shipping code',
    'home.tourLabel': '2026 Tour · Munich · Andorra · Madrid · Barcelona · Málaga · Palma · Alicante · Burgos · Gran Canaria',

    'blog.title': 'Articles & Experiments',
    'blog.subtitle':
      'Hands-on engineering notes on Google Cloud, Terraform, DevSecOps for AI agents, BigQuery, Vertex AI, and software craftsmanship.',
    'blog.filterAll': 'All',
    'blog.featuredLabel': 'Featured article',
    'blog.readMore': 'Read article',
    'blog.minRead': 'min',
    'blog.originallyOnMedium': 'Originally published on Medium',
    'blog.originallyOnWordpress': 'MissBytes Archive',
    'blog.backToBlog': '← All articles',

    'talks.title': 'Talks, Workshops & Community',
    'talks.subtitle':
      'Living record of my contributions as a Google Developer Expert since 2018: international conference talks, gamified hands-on workshops, YouTube recordings, podcasts, and community leadership.',
    'talks.statTalks': 'Conference talks',
    'talks.statWorkshops': 'Hands-on workshops',
    'talks.statAttendees': 'Live attendees',
    'talks.statCountries': 'Countries & 25+ cities',
    'talks.tabCatalog': 'Consolidated Catalog',
    'talks.tabTimeline': 'Full Timeline (2018–2026)',
    'talks.tabMedia': 'Videos, Panels & Podcasts',
    'talks.tabCommunity': 'Communities',
    'talks.filterAll': 'All',
    'talks.filterTalks': 'Talks only',
    'talks.filterWorkshops': 'Workshops only',
    'talks.filterVideo': 'With YouTube video',
    'talks.typeTalk': 'Talk',
    'talks.typeWorkshop': 'Hands-on Workshop',
    'talks.editionsCount': '{count} editions',
    'talks.editionSingle': '1 edition',
    'talks.whereDelivered': 'Delivered at',
    'talks.slidesFirebase': 'Web Slides',
    'talks.slidesPdf': 'PDF Slides',
    'talks.slidesPptx': 'PPTX Deck',
    'talks.watchVideo': 'Watch talk on YouTube',
    'talks.workshopRepo': 'Code / Repo',
    'talks.editionVideo': 'Watch video',
    'talks.editionEvent': 'Event',
    'talks.attendeesUnit': 'att.',
    'talks.mediaPanel': 'Panel / Roundtable',
    'talks.mediaPodcast': 'Podcast',
    'talks.mediaInterview': 'Interview / Live',

    'cv.title': 'Journey & Resume',
    'cv.printBtn': 'Download / Print PDF',
    'cv.experience': 'Career Journey',
    'cv.sabbaticalBadge': 'Current chapter',
    'cv.communities': 'Community Leadership',
    'cv.skills': 'Stack & Expertise',
    'cv.education': 'Education',
    'cv.languages': 'Languages',
    'cv.interests': 'Beyond the screen',

    'footer.tagline': 'Cloud engineering, applied AI, and community — from my own corner of the web.',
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
