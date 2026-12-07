export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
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
    headline: 'Ingeniera de Software · Cloud, Backend & IA Aplicada',
    badge: 'Google Developer Expert (Cloud) & Community Builder',
    location: 'España',
    avatar: '/images/profile.jpg',
    bio: [
      'Desarrollo aplicaciones y sistemas de software desde 2007. A lo largo de estos años he trabajado con múltiples lenguajes, arquitecturas y plataformas cloud, adaptándome a cada etapa tecnológica con curiosidad constante. El aprendizaje continuo y compartir conocimiento con la comunidad son dos de los pilares que más valoro de mi profesión.',
      'Además de mi trabajo técnico, participo activamente impartiendo charlas y talleres prácticos sobre Google Cloud, DevSecOps e IA generativa, así como organizando comunidades tecnológicas y promoviendo la diversidad en el sector.',
    ],
    specialtiesLabel: 'Especialidades',
    specialties: [
      'Arquitectura Cloud & Serverless (GCP)',
      'Desarrollo Backend & Web',
      'Testing, TDD & Metodologías Ágiles',
      'DevSecOps & Agentes de IA',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Software Developer',
        company: 'Seedtag',
        period: '2016 – Actualidad',
        current: true,
        summary: [
          'Seedtag es la empresa líder en publicidad contextual e In-Image en Europa, ayudando a medios y anunciantes a extraer el máximo valor del contenido visual y contextual.',
          'Como parte del equipo de ingeniería, participo en el diseño, desarrollo y evolución de servicios de alto rendimiento y plataformas en la nube.',
        ],
        tags: ['Node.js', 'Google Cloud', 'Terraform', 'Docker', 'MongoDB', 'Microservicios'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: '2015 – 2016',
        summary: [
          'Cabify transforma la movilidad urbana conectando usuarios y flotas mediante una plataforma de transporte segura y eficiente.',
          'Centrada principalmente en el desarrollo backend y diseño de APIs, además de colaborar puntualmente con el ecosistema móvil Android.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'APIs REST', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: '2012 – 2015',
        summary: [
          'Desarrollo y operación de una plataforma de publicidad online Real-Time Bidding (RTB) para inventario gestionado y programático.',
          'Implementación de la aplicación Ruby on Rails orientada a clientes y operaciones internas (CRM, gestión de campañas, creatividades y módulos avanzados de reporting) e implantación de integración continua con Bamboo y el ecosistema Atlassian.',
        ],
        tags: ['Ruby on Rails', 'CI/CD', 'Bamboo', 'Jira', 'CRM & Reporting'],
      },
      {
        role: 'Developer',
        company: 'ASPgems',
        period: '2012',
        summary: [
          'Participación en un producto interno de gestión legal y administrativa para agencias y en una solución de escritorio remoto para el área inmobiliaria de BBVA integrando backend en Rails con frontend en ExtJS.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst',
        company: 'Wiseri',
        period: '2011 – 2012',
        summary: [
          'Creación de wiseri.com, un portal de empleo basado en crowdsourcing orientado a humanizar los procesos de selección aportando valor tanto a empresas como a candidaturas.',
          'Trabajo de extremo a extremo desde la definición de producto hasta producción aplicando prácticas de eXtreme Programming (XP), TDD, programación en parejas e integración continua.',
        ],
        tags: ['Groovy & Grails', 'Spring', 'Hibernate', 'MySQL', 'XP', 'TDD', 'Jenkins'],
      },
      {
        role: 'Program Analyst',
        company: 'IPSA',
        period: '2007 – 2011',
        summary: [
          'Diseño y desarrollo de aplicaciones web corporativas y gestores documentales sobre tecnologías JSE y JEE (MVC Stripes, Ajax, jQuery, GWT/SmartGWT) desplegadas en Tomcat, GlassFish y Jetty.',
        ],
        highlights: [
          'Test-Driven Development (TDD) como práctica central de diseño y calidad.',
          'Pruebas unitarias y de integración con JUnit, DbUnit, Mockito y EasyMock.',
          'Behaviour-Driven Development (BDD) definiendo criterios de aceptación con Cucumber y Maven.',
          'Pruebas end-to-end automatizadas en navegador con Selenium e integración continua con Hudson.',
        ],
        tags: ['Java / JEE', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'JUnit', 'Scrum'],
      },
    ],
    communitiesIntro:
      'Más allá de mi día a día técnico, disfruto organizando comunidades, compartiendo aprendizaje práctico y trabajando activamente para reducir la brecha de género y dar visibilidad a las mujeres en tecnología.',
    communities: [
      {
        name: 'Google Developer Expert (GDE) · Google Cloud',
        role: 'Ponente, mentora y creadora de contenido técnico',
        description:
          'Reconocida dentro del programa Google Developer Experts en tecnologías Cloud, impartiendo charlas, talleres prácticos y artículos sobre arquitecturas serverless, BigQuery, Vertex AI, Terraform y flujos seguros con agentes de IA.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'Organizadora GDG & Women Techmakers Lead',
        url: 'https://www.meetup.com/es-ES/GDGMadrid/',
        description:
          'Grupo sin ánimo de lucro de desarrolladores centrado en aprender e intercambiar experiencias alrededor de tecnologías Google. Impulsando actividades mensuales con foco especial en la diversidad de asistentes y ponentes.',
      },
      {
        name: 'AgileGirls',
        role: 'Fundadora (desde 2010)',
        description:
          'Comunidad que inicié en 2010 al constatar la escasa presencia de mujeres en eventos técnicos. Organizamos talleres prácticos (TDD, Ruby, Historias de Usuario, Python, Arduino…) y encuentros cercanos para mujeres que trabajan o disfrutan con la tecnología.',
      },
      {
        name: 'Tech&Ladies',
        role: 'Colaboradora y conectora en Madrid',
        description:
          'Iniciativa enfocada en visibilizar a las mujeres que trabajan en tecnología en España mediante eventos, red de apoyo y mapa de referentes profesionales.',
      },
    ],
    skillGroups: [
      {
        category: 'Cloud, Infraestructura & DevSecOps',
        items: ['Google Cloud (GCP)', 'Terraform / HCL', 'Cloud Functions & Cloud Run', 'Firestore', 'Docker', 'CI/CD', 'IAM & Políticas de Seguridad'],
      },
      {
        category: 'IA Aplicada & Datos',
        items: ['Vertex AI', 'BigQuery', 'Agentes de IA & Hooks (Antigravity)', 'Gemini / PaLM APIs', 'Automatización SDLC'],
      },
      {
        category: 'Lenguajes & Desarrollo',
        items: ['Node.js / JavaScript / TypeScript', 'Python', 'Ruby & Ruby on Rails', 'Java', 'HTML5 & CSS moderno'],
      },
      {
        category: 'Calidad & Metodologías',
        items: ['TDD & BDD', 'Testing automatizado', 'eXtreme Programming (XP)', 'Scrum & Agile', 'Arquitectura orientada a servicios'],
      },
    ],
    education: [
      {
        degree: 'Ingeniería en Informática (Computer Science)',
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
    headline: 'Software Engineer · Cloud, Backend & Applied AI',
    badge: 'Google Developer Expert (Cloud) & Community Builder',
    location: 'Spain',
    avatar: '/images/profile.jpg',
    bio: [
      'I have been designing and building software applications since 2007. Across nearly two decades I have worked with multiple programming languages, architectures, and cloud platforms — continuously adapting to new challenges. Lifelong learning and sharing practical knowledge are among the aspects I value most in engineering.',
      'Alongside my engineering work, I regularly deliver conference talks and hands-on workshops on Google Cloud, DevSecOps, and generative AI, while organizing developer communities and advocating for diversity in tech.',
    ],
    specialtiesLabel: 'Specialties',
    specialties: [
      'Cloud & Serverless Architecture (GCP)',
      'Backend & Web Engineering',
      'Testing, TDD & Agile Methodologies',
      'DevSecOps & AI Agent Workflows',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Software Developer',
        company: 'Seedtag',
        period: '2016 – Present',
        current: true,
        summary: [
          'Seedtag is the leading contextual and In-Image advertising company in Europe, enabling publishers and advertisers to unlock maximum value from visual and contextual content.',
          'As part of the engineering team, I build and evolve scalable backend services and cloud infrastructure.',
        ],
        tags: ['Node.js', 'Google Cloud', 'Terraform', 'Docker', 'MongoDB', 'Microservices'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: '2015 – 2016',
        summary: [
          'Cabify transforms urban mobility by creating a reliable marketplace for safe, convenient, and efficient city transportation.',
          'Focused primarily on server-side engineering and API design, while also gaining hands-on experience with the Android ecosystem.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'REST APIs', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: '2012 – 2015',
        summary: [
          'Developed and operated an online Real-Time Bidding (RTB) advertising platform across managed and exchange inventory.',
          'Built customer- and staff-facing Ruby on Rails applications (CRM, campaign and creative management, and extensive reporting modules) and helped establish continuous integration with Bamboo and the Atlassian suite.',
        ],
        tags: ['Ruby on Rails', 'CI/CD', 'Bamboo', 'Jira', 'CRM & Reporting'],
      },
      {
        role: 'Developer',
        company: 'ASPgems',
        period: '2012',
        summary: [
          'Contributed to an internal legal and administrative management product for agencies and built a remote desktop web solution for BBVA’s real-estate division integrating a Rails backend with an ExtJS frontend.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst',
        company: 'Wiseri',
        period: '2011 – 2012',
        summary: [
          'Helped create wiseri.com, a crowdsourced job portal focused on bringing a more humane, value-driven approach to technical hiring for both companies and candidates.',
          'Owned features end-to-end from ideation to production following eXtreme Programming (XP), TDD, pair programming, and continuous delivery.',
        ],
        tags: ['Groovy & Grails', 'Spring', 'Hibernate', 'MySQL', 'XP', 'TDD', 'Jenkins'],
      },
      {
        role: 'Program Analyst',
        company: 'IPSA',
        period: '2007 – 2011',
        summary: [
          'Designed and developed enterprise web applications and document-management tools on JSE and JEE technologies (Stripes MVC, Ajax, jQuery, GWT/SmartGWT) across Tomcat, GlassFish, and Jetty.',
        ],
        highlights: [
          'Test-Driven Development (TDD) as a core development and design discipline.',
          'Unit and database testing with JUnit, DbUnit, Mockito, and EasyMock.',
          'Behaviour-Driven Development (BDD) for acceptance criteria using Cucumber with Maven.',
          'Automated browser end-to-end testing with Selenium and continuous integration with Hudson.',
        ],
        tags: ['Java / JEE', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'JUnit', 'Scrum'],
      },
    ],
    communitiesIntro:
      'Beyond my day-to-day engineering work, I enjoy organizing developer communities, running hands-on workshops, and actively working to improve visibility and representation of women in technology.',
    communities: [
      {
        name: 'Google Developer Expert (GDE) · Google Cloud',
        role: 'Speaker, Mentor & Technical Content Creator',
        description:
          'Recognized in the Google Developer Experts program for Cloud technologies, delivering talks, workshops, and practical articles on serverless architectures, BigQuery, Vertex AI, Terraform, and secure AI agent workflows.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'GDG Organizer & Women Techmakers Lead',
        url: 'https://www.meetup.com/es-ES/GDGMadrid/',
        description:
          'Non-profit developer community sharing knowledge and hands-on experiences around Google technologies through monthly events, with a dedicated focus on speaker and attendee diversity.',
      },
      {
        name: 'AgileGirls',
        role: 'Founder (since 2010)',
        description:
          'Founded in 2010 in response to the low representation of women at technical events. Organized hands-on workshops (TDD, Ruby, User Stories, Python, Arduino…) and welcoming community meetups.',
      },
      {
        name: 'Tech&Ladies',
        role: 'Community Organizer & Connector in Madrid',
        description:
          'Initiative dedicated to increasing the visibility of women working in technology through events, community networking, and a nationwide directory of women in tech.',
      },
    ],
    skillGroups: [
      {
        category: 'Cloud, Infrastructure & DevSecOps',
        items: ['Google Cloud (GCP)', 'Terraform / HCL', 'Cloud Functions & Cloud Run', 'Firestore', 'Docker', 'CI/CD', 'IAM & Security Policies'],
      },
      {
        category: 'Applied AI & Data',
        items: ['Vertex AI', 'BigQuery', 'AI Agents & Lifecycle Hooks (Antigravity)', 'Gemini / PaLM APIs', 'SDLC Automation'],
      },
      {
        category: 'Languages & Engineering',
        items: ['Node.js / JavaScript / TypeScript', 'Python', 'Ruby & Ruby on Rails', 'Java', 'Modern HTML5 & CSS'],
      },
      {
        category: 'Quality & Practices',
        items: ['TDD & BDD', 'Automated Testing', 'eXtreme Programming (XP)', 'Scrum & Agile', 'Service-Oriented Architecture'],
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
