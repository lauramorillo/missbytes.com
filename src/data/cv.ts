export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  sabbatical?: boolean;
  summary: string[];
  highlights?: string[];
  tags: string[];
}

export interface CommunityItem {
  name: string;
  role: string;
  period?: string;
  url?: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CvData {
  name: string;
  headline: string;
  badge: string;
  statusPill: string;
  location: string;
  avatar: string;
  bio: string[];
  specialtiesLabel: string;
  specialties: string[];
  links: {
    github: string;
    linkedin: string;
    twitter: string;
    medium: string;
  };
  experiences: ExperienceItem[];
  communitiesIntro: string;
  communities: CommunityItem[];
  skillGroups: SkillGroup[];
  education: {
    degree: string;
    institution: string;
    period: string;
  }[];
  languages: {
    name: string;
    level: string;
  }[];
  interests: string[];
}

const sharedLinks = {
  github: 'https://github.com/lauramorillo',
  linkedin: 'https://www.linkedin.com/in/lauramorillovelarderodriguez',
  twitter: 'https://twitter.com/laura_morillo',
  medium: 'https://medium.com/@laura.morillovelarde',
};

export const cvByLang: Record<'es' | 'en', CvData> = {
  es: {
    name: 'Laura Morillo-Velarde',
    headline: 'Platform & Cloud Engineer · Google Developer Expert · Divulgadora Tech',
    badge: 'Google Developer Expert · Google Cloud',
    statusPill: 'Sabático creativo · Impulsando comunidad, charlas e IA',
    location: 'España',
    avatar: '/images/profile.jpg',
    bio: [
      'Ingeniera de software y plataformas desde 2007. A lo largo de casi dos décadas he diseñado y operado sistemas backend e infraestructuras cloud a gran escala, adaptándome a cada ola tecnológica con curiosidad constante. Tras diez años en Seedtag, desde junio de 2026 disfruto de una etapa sabática intencional volcada en la comunidad tecnológica, la experimentación con IA generativa y la divulgación práctica.',
      'Como Google Developer Expert en Google Cloud he impartido más de 78 charlas y talleres prácticos ante más de 5.800 personas en 5 países y 25+ ciudades, además de impulsar iniciativas para visibilizar y apoyar el talento femenino en tecnología.',
    ],
    specialtiesLabel: 'Especialidades',
    specialties: [
      'Google Cloud & Kubernetes (GKE)',
      'Platform Engineering & DevSecOps',
      'IA Aplicada, Gemini & Agentes',
      'Comunidad, Charlas & Talleres',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Sabático Profesional · Divulgación Técnica, IA & Comunidad',
        company: 'Independiente · Google Developer Expert',
        period: 'Jun 2026 – Actualidad',
        current: true,
        sabbatical: true,
        summary: [
          'Etapa sabática intencional tras una década construyendo plataformas a gran escala, dedicada a devolver conocimiento a la comunidad, explorar en profundidad el ecosistema de IA generativa y agentes, y crear herramientas open source.',
        ],
        highlights: [
          'Gira europea de charlas y talleres interactivos (DevFest Múnich, DevFest Andorra, BiznagaFest Málaga, DevFest Madrid, Mallorca, Alicante, Burgos, Mobile World Capital Barcelona, Gran Canaria Experience…).',
          'Creación de laboratorios gamificados en vivo con Gemini y Cloud Run (como Escuela de HechicerIA) y pruebas de concepto open source de DevSecOps para agentes de IA (Sentinel Hook).',
          'Mentoría de ponentes, colaboración con comunidades GDG / Women Techmakers y divulgación técnica abierta.',
        ],
        tags: ['Community Advocacy', 'Gemini & AI Agents', 'Google Cloud', 'Open Source', 'Public Speaking'],
      },
      {
        role: 'Platform & Software Engineer',
        company: 'Seedtag',
        period: '2016 – Jun 2026',
        summary: [
          'Seedtag es la compañía líder en publicidad contextual en Europa. Durante diez años acompañé el crecimiento técnico del equipo construyendo y escalando servicios backend de alto tráfico, pipelines de eventos del orden de terabytes diarios y plataformas cloud-native.',
          'Evolución desde el desarrollo de servicios core en Node.js, MongoDB y Docker hacia ingeniería de plataforma sobre Google Cloud, Kubernetes (GKE multirregión), Terraform, observabilidad con Prometheus y flujos GitOps.',
        ],
        tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'Node.js', 'Prometheus', 'Platform Engineering', 'Docker'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: '2015 – 2016',
        summary: [
          'Plataforma líder de movilidad urbana. Desarrollo centrado en servicios backend y diseño de APIs de alta disponibilidad, colaborando también con el ecosistema móvil Android.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'APIs REST', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: '2012 – 2015',
        summary: [
          'Desarrollo y operación de una plataforma internacional de publicidad programática Real-Time Bidding (RTB): aplicaciones orientadas a clientes y operaciones (CRM, campañas, creatividades y reporting avanzado) e implantación de integración continua con Bamboo y herramientas Atlassian.',
        ],
        tags: ['Ruby on Rails', 'CI/CD', 'Bamboo', 'Jira', 'CRM & Reporting'],
      },
      {
        role: 'Developer',
        company: 'ASPgems',
        period: '2012',
        summary: [
          'Desarrollo de un producto interno de gestión legal y administrativa para agencias y de una plataforma de escritorio remoto web para el área inmobiliaria de BBVA integrando Ruby on Rails con ExtJS.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst',
        company: 'Wiseri',
        period: '2011 – 2012',
        summary: [
          'Construcción de extremo a extremo de wiseri.com, un portal de selección tecnológica basado en crowdsourcing, trabajando con eXtreme Programming (XP), TDD, pair programming y despliegue continuo.',
        ],
        tags: ['Groovy & Grails', 'Spring', 'Hibernate', 'MySQL', 'XP', 'TDD', 'Jenkins'],
      },
      {
        role: 'Program Analyst',
        company: 'IPSA',
        period: '2007 – 2011',
        summary: [
          'Diseño y desarrollo de aplicaciones web corporativas y gestores documentales sobre tecnologías JSE y JEE (MVC Stripes, Ajax, jQuery, GWT/SmartGWT) en Tomcat, GlassFish y Jetty.',
        ],
        highlights: [
          'Test-Driven Development (TDD) como disciplina central de diseño y calidad.',
          'Pruebas unitarias y de datos con JUnit, DbUnit, Mockito y EasyMock.',
          'Behaviour-Driven Development (BDD) con Cucumber y Maven, y tests E2E con Selenium.',
        ],
        tags: ['Java / JEE', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'JUnit', 'Scrum'],
      },
    ],
    communitiesIntro:
      'Compartir lo que aprendo y abrir puertas a otras personas forma parte esencial de cómo entiendo la tecnología. Organizo comunidades, mentorizo nuevas voces y trabajo para reducir la brecha de género en nuestro sector.',
    communities: [
      {
        name: 'Google Developer Expert (GDE) · Google Cloud',
        role: 'Expert desde 2018 · 78+ charlas y talleres',
        url: 'https://developers.google.com/community/experts',
        description:
          'Reconocida por Google en el área de Cloud. Más de 5.800 asistentes en conferencias, universidades y talleres prácticos sobre Kubernetes, arquitecturas serverless, BigQuery, Vertex AI, Gemini y DevSecOps en España, Alemania, Reino Unido, Italia y Andorra.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'Co-organizadora GDG & Women Techmakers Ambassador',
        url: 'https://www.meetup.com/es-ES/GDGMadrid/',
        description:
          'Impulsando encuentros técnicos mensuales, DevFests, Cloud Study Jams y acciones específicas para aumentar la diversidad tanto en el escenario como entre asistentes.',
      },
      {
        name: 'AgileGirls',
        role: 'Fundadora (desde 2010)',
        description:
          'Comunidad nacida en 2010 para crear un espacio cercano y práctico de aprendizaje entre mujeres en tecnología a través de talleres de TDD, Ruby, Python, Historias de Usuario o Arduino.',
      },
      {
        name: 'Tech&Ladies',
        role: 'Colaboradora & Mentora',
        description:
          'Iniciativa centrada en dar visibilidad a las mujeres que trabajan en tecnología mediante eventos, podcast y red de referentes profesionales.',
      },
    ],
    skillGroups: [
      {
        category: 'Cloud, Kubernetes & Plataforma',
        items: ['Google Cloud (GCP)', 'GKE / Kubernetes', 'Cloud Run & Cloud Functions', 'Terraform / HCL', 'Docker', 'Backstage & ArgoCD', 'Prometheus'],
      },
      {
        category: 'IA Generativa & Datos',
        items: ['Gemini & Prompt Engineering', 'Vertex AI', 'BigQuery', 'Agentes de IA & Hooks (Antigravity)', 'Firestore', 'Kubeflow'],
      },
      {
        category: 'Lenguajes & Backend',
        items: ['Node.js / TypeScript / JavaScript', 'Python', 'Ruby & Ruby on Rails', 'Java', 'HTML & CSS moderno'],
      },
      {
        category: 'Cultura & Calidad',
        items: ['DevSecOps', 'TDD & BDD', 'eXtreme Programming (XP)', 'Mentoría & Public Speaking', 'Diseño de Talleres Técnicos'],
      },
    ],
    education: [
      {
        degree: 'Ingeniería en Informática',
        institution: 'Universidad de Córdoba',
        period: '2004 – 2007',
      },
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Profesional completo' },
    ],
    interests: ['Patinaje sobre ruedas', 'Viajar', 'Natación', 'Comunidades tecnológicas'],
  },

  en: {
    name: 'Laura Morillo-Velarde',
    headline: 'Platform & Cloud Engineer · Google Developer Expert · Tech Speaker',
    badge: 'Google Developer Expert · Google Cloud',
    statusPill: 'Creative Sabbatical · Community, Speaking & AI Exploration',
    location: 'Spain',
    avatar: '/images/profile.jpg',
    bio: [
      'Software and platform engineer building production systems since 2007. Across nearly two decades I have architected high-throughput backend services and cloud-native platforms while continuously embracing new paradigms. After ten years at Seedtag, since June 2026 I am on an intentional career sabbatical dedicated to developer communities, hands-on AI experimentation, and technical advocacy.',
      'As a Google Developer Expert in Google Cloud since 2018, I have delivered 78+ conference talks and hands-on workshops reaching over 5,800 attendees across 5 countries and 25+ cities, alongside mentoring and advocating for women in tech.',
    ],
    specialtiesLabel: 'Core Focus',
    specialties: [
      'Google Cloud & Kubernetes (GKE)',
      'Platform Engineering & DevSecOps',
      'Applied AI, Gemini & Agents',
      'Community, Speaking & Workshops',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Career Sabbatical · Technical Advocacy, AI & Community',
        company: 'Independent · Google Developer Expert',
        period: 'Jun 2026 – Present',
        current: true,
        sabbatical: true,
        summary: [
          'Intentional career sabbatical after a decade scaling cloud platforms—focused on giving back to the developer ecosystem, deep-diving into generative AI and agentic workflows, and crafting open-source tooling and interactive workshops.',
        ],
        highlights: [
          'European speaking & workshop tour (DevFest Munich, DevFest Andorra, BiznagaFest Málaga, DevFest Madrid, Mallorca, Alicante, Burgos, Mobile World Capital Barcelona, Gran Canaria Experience…).',
          'Built live gamified AI hackathon platforms on Gemini & Cloud Run (School of Witchcraft & WizAIry) and open-source DevSecOps guardrails for AI coding agents (Sentinel Hook).',
          'Mentoring new speakers, organizing GDG / Women Techmakers initiatives, and publishing open technical articles.',
        ],
        tags: ['Community Advocacy', 'Gemini & AI Agents', 'Google Cloud', 'Open Source', 'Public Speaking'],
      },
      {
        role: 'Platform & Software Engineer',
        company: 'Seedtag',
        period: '2016 – Jun 2026',
        summary: [
          'Seedtag is Europe’s leading contextual advertising company. Over ten years I helped scale its engineering architecture from core Node.js/MongoDB/Docker microservices to terabyte-scale daily cloud event pipelines and multi-region Kubernetes platforms.',
          'Worked extensively with Google Cloud, multi-cluster GKE, Terraform, Prometheus observability, Backstage/ArgoCD developer platforms, and CI/CD automation.',
        ],
        tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'Node.js', 'Prometheus', 'Platform Engineering', 'Docker'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: '2015 – 2016',
        summary: [
          'Urban mobility marketplace transforming city transportation. Focused primarily on backend services and REST APIs, while also collaborating with the Android engineering ecosystem.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'REST APIs', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: '2012 – 2015',
        summary: [
          'Developed and operated an online Real-Time Bidding (RTB) programmatic advertising platform (CRM, campaign/creative workflows, and large-scale reporting) and helped establish continuous integration with Bamboo and the Atlassian suite.',
        ],
        tags: ['Ruby on Rails', 'CI/CD', 'Bamboo', 'Jira', 'CRM & Reporting'],
      },
      {
        role: 'Developer',
        company: 'ASPgems',
        period: '2012',
        summary: [
          'Built internal legal/administrative agency software and a web-based remote desktop platform for BBVA’s real-estate division integrating a Rails backend with an ExtJS frontend.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst',
        company: 'Wiseri',
        period: '2011 – 2012',
        summary: [
          'End-to-end product engineering for wiseri.com, a crowdsourced technical hiring portal, practicing eXtreme Programming (XP), TDD, pair programming, and continuous delivery.',
        ],
        tags: ['Groovy & Grails', 'Spring', 'Hibernate', 'MySQL', 'XP', 'TDD', 'Jenkins'],
      },
      {
        role: 'Program Analyst',
        company: 'IPSA',
        period: '2007 – 2011',
        summary: [
          'Designed and built enterprise web applications and document-management systems on JSE/JEE technologies (Stripes MVC, Ajax, jQuery, GWT/SmartGWT) across Tomcat, GlassFish, and Jetty.',
        ],
        highlights: [
          'Test-Driven Development (TDD) as a foundational engineering practice.',
          'Unit and persistence testing with JUnit, DbUnit, Mockito, and EasyMock.',
          'Behaviour-Driven Development (BDD) with Cucumber & Maven, plus browser E2E testing with Selenium.',
        ],
        tags: ['Java / JEE', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'JUnit', 'Scrum'],
      },
    ],
    communitiesIntro:
      'Sharing practical lessons and opening doors for others is central to how I experience engineering—organizing communities, mentoring new voices, and advocating for diversity in tech.',
    communities: [
      {
        name: 'Google Developer Expert (GDE) · Google Cloud',
        role: 'Cloud GDE since 2018 · 78+ talks & workshops',
        url: 'https://developers.google.com/community/experts',
        description:
          'Recognized by Google for Cloud expertise. Reached 5,800+ live attendees across conferences, universities, and hands-on workshops on Kubernetes, serverless architectures, BigQuery, Vertex AI, Gemini, and DevSecOps in Spain, Germany, the UK, Italy, and Andorra.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'GDG Organizer & Women Techmakers Ambassador',
        url: 'https://www.meetup.com/es-ES/GDGMadrid/',
        description:
          'Organizing monthly developer meetups, DevFests, and Cloud Study Jams with a dedicated focus on speaker and attendee diversity.',
      },
      {
        name: 'AgileGirls',
        role: 'Founder (since 2010)',
        description:
          'Community founded in 2010 to create a welcoming hands-on space for women in technology through practical workshops on TDD, Ruby, Python, User Stories, and Arduino.',
      },
      {
        name: 'Tech&Ladies',
        role: 'Organizer & Mentor',
        description:
          'Initiative dedicated to increasing visibility and mentorship for women working in technology through events, podcasts, and community networks.',
      },
    ],
    skillGroups: [
      {
        category: 'Cloud, Kubernetes & Platform',
        items: ['Google Cloud (GCP)', 'GKE / Kubernetes', 'Cloud Run & Cloud Functions', 'Terraform / HCL', 'Docker', 'Backstage & ArgoCD', 'Prometheus'],
      },
      {
        category: 'Generative AI & Data',
        items: ['Gemini & Prompt Engineering', 'Vertex AI', 'BigQuery', 'AI Agents & Lifecycle Hooks (Antigravity)', 'Firestore', 'Kubeflow'],
      },
      {
        category: 'Languages & Backend',
        items: ['Node.js / TypeScript / JavaScript', 'Python', 'Ruby & Ruby on Rails', 'Java', 'Modern HTML & CSS'],
      },
      {
        category: 'Culture & Craft',
        items: ['DevSecOps', 'TDD & BDD', 'eXtreme Programming (XP)', 'Mentorship & Public Speaking', 'Hands-on Workshop Design'],
      },
    ],
    education: [
      {
        degree: 'Computer Science',
        institution: 'University of Córdoba',
        period: '2004 – 2007',
      },
    ],
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Full Professional' },
    ],
    interests: ['Roller skating', 'Travelling', 'Swimming', 'Developer communities'],
  },
};
