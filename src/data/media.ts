export interface MediaAppearance {
  title: { es: string; en: string };
  event: string;
  date: string;
  kind: 'panel' | 'podcast' | 'interview';
  url?: string;
  youtubeId?: string;
}

export const mediaAppearances: MediaAppearance[] = [
  {
    title: {
      es: 'Mesa Redonda de Comunidades Google en España (GDG, WTM & GDE)',
      en: 'Google Developer Communities Roundtable in Spain (GDG, WTM & GDE)',
    },
    event: 'Gran Canaria Experience 2026',
    date: '2026-10-02',
    kind: 'panel',
    url: 'https://www.youtube.com/watch?v=LaONueeSHCw',
    youtubeId: 'LaONueeSHCw',
  },
  {
    title: {
      es: 'Mesa Redonda en el Escenario Pro · Gran Canaria Experience',
      en: 'Expert Panel on the Pro Stage · Gran Canaria Experience',
    },
    event: 'Gran Canaria Experience 2026',
    date: '2026-09-14',
    kind: 'panel',
    url: 'https://www.youtube.com/watch?v=LRsHQGp5zZ8',
    youtubeId: 'LRsHQGp5zZ8',
  },
  {
    title: {
      es: 'Comentando Google I/O Connect Berlin 2026 desde el Creator’s Studio',
      en: 'Google I/O Connect Berlin 2026 Recap from Google Berlin Creator’s Studio',
    },
    event: 'Google Berlin · Creator’s Studio',
    date: '2026-07-10',
    kind: 'interview',
    url: 'https://www.youtube.com/watch?v=5XBA_8ikfkE',
    youtubeId: '5XBA_8ikfkE',
  },
  {
    title: {
      es: '#LivewithAI #BuildwithAI Roadtrip 2026 · GDG Zaragoza',
      en: '#LivewithAI #BuildwithAI Roadtrip 2026 · GDG Zaragoza',
    },
    event: 'GDG Spain Roadtrip · Zaragoza',
    date: '2026-04-29',
    kind: 'interview',
    url: 'https://www.youtube.com/watch?v=TC3F73-j2cY&t=27s',
    youtubeId: 'TC3F73-j2cY',
  },
  {
    title: {
      es: 'GDG Spain Streaming: Entrevista sobre herramientas en el día a día',
      en: 'GDG Spain Live Stream: Developer Tooling in Engineering & Daily Work',
    },
    event: 'GDG Spain Live Stream',
    date: '2025-09-29',
    kind: 'interview',
    url: 'https://www.youtube.com/watch?v=GDBqsJ0Vkbs',
    youtubeId: 'GDBqsJ0Vkbs',
  },
  {
    title: {
      es: 'EntreDevYOps Podcast: Google Developer Experts',
      en: 'EntreDevYOps Podcast: Inside Google Developer Experts',
    },
    event: 'EntreDevYOps (Spotify)',
    date: '2023-06-24',
    kind: 'podcast',
    url: 'https://open.spotify.com/episode/2wbGKMWlrBgGyC9TBgHLLa',
  },
  {
    title: {
      es: 'Mesa redonda sobre sesgos de género en tecnología e IA',
      en: 'Roundtable on Gender Bias in Technology & AI',
    },
    event: 'DevFest Tenerife 2022 · La Laguna',
    date: '2022-11-03',
    kind: 'panel',
  },
  {
    title: {
      es: 'Las Crónicas del Código (GDG Spain Podcast): Aprendiendo Arduino',
      en: 'Las Crónicas del Código (GDG Spain Podcast): Learning Arduino',
    },
    event: 'GDG Spain Podcast',
    date: '2022-02-03',
    kind: 'podcast',
    url: 'https://www.youtube.com/watch?v=Bf1Gi16lWAY&t=20s',
    youtubeId: 'Bf1Gi16lWAY',
  },
  {
    title: {
      es: '#TheGDEShow Episodio 4: Entrevista a Laura Morillo, GDE Cloud',
      en: '#TheGDEShow Episode 4: Interview with Laura Morillo, Cloud GDE',
    },
    event: 'Google Developers · The GDE Show',
    date: '2021-04-28',
    kind: 'interview',
    url: 'https://www.youtube.com/watch?v=LqAZdsuVJos',
    youtubeId: 'LqAZdsuVJos',
  },
  {
    title: {
      es: 'Tech&Ladies Podcast 01x01: Programas de excelencia técnica',
      en: 'Tech&Ladies Podcast 01x01: Technical Excellence Programs',
    },
    event: 'Tech&Ladies Podcast',
    date: '2020-12-15',
    kind: 'podcast',
    url: 'https://creators.spotify.com/pod/profile/techladies/episodes/TechAndLadies---Podcast-01x01---Programas-de-excelencia-tcnica-enne2k/a-a44hgqb',
  },
  {
    title: {
      es: 'Podcast Cloud Español T1-01',
      en: 'Cloud Español Podcast S1-E01',
    },
    event: 'Cloud Español',
    date: '2020-07-09',
    kind: 'podcast',
    url: 'https://www.youtube.com/watch?v=N5Sfs0wZ5h4&t=8s',
    youtubeId: 'N5Sfs0wZ5h4',
  },
  {
    title: {
      es: 'Entrevista como ponente en Commit Conf',
      en: 'Commit Conf Speaker Interview',
    },
    event: 'Commit Conf',
    date: '2020-04-28',
    kind: 'interview',
    url: 'https://www.youtube.com/watch?v=9NjJ736fdsE',
    youtubeId: '9NjJ736fdsE',
  },
  {
    title: {
      es: 'Microservicios 7 – Monolito 1 (Episodio 42)',
      en: 'Microservices 7 – Monolith 1 (Episode 42)',
    },
    event: 'Podcast iVoox',
    date: '2019-02-21',
    kind: 'podcast',
    url: 'https://www.ivoox.com/episodio-42-microservicios-7-monolito-1-audios-mp3_rf_32719972_1.html',
  },
];
