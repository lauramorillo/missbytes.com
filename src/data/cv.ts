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
    headline: 'Software & Cloud Platform Engineer · Google Developer Expert',
    badge: 'Google Developer Expert · Google Cloud',
    statusPill: 'Periodo sabático · Contribuciones a la comunidad & Cloud',
    location: 'España',
    avatar: '/images/profile.jpg',
    bio: [
      'Ingeniera de software y plataformas cloud desde 2007. A lo largo de casi dos décadas he diseñado, desarrollado y operado servicios backend e infraestructuras cloud a gran escala, trabajando con distintos lenguajes y arquitecturas según las necesidades de cada etapa. Tras diez años en Seedtag, desde junio de 2026 disfruto de un periodo sabático dedicado a fomentar mis contribuciones a la comunidad tecnológica, construir proyectos propios y compartir aprendizajes prácticos.',
      'Como Google Developer Expert en Google Cloud desde 2018 he impartido más de 70 charlas y talleres prácticos ante más de 5.500 asistentes en 5 países y 25+ ciudades, además de colaborar en la organización de comunidades y mentoría para impulsar la diversidad en el sector.',
    ],
    specialtiesLabel: 'Especialidades',
    specialties: [
      'Desarrollo de Software & Backend',
      'Plataformas Cloud & Kubernetes (GKE)',
      'Arquitecturas Serverless & Terraform',
      'Testing, Agile & Comunidad',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Periodo Sabático · Contribuciones a la Comunidad & Divulgación Cloud',
        company: 'Independiente · Google Developer Expert',
        period: 'Jun 2026 – Actualidad',
        current: true,
        sabbatical: true,
        summary: [
          'Etapa sabática tras diez años desarrollando servicios y plataformas en producción, enfocada en aportar a la comunidad tecnológica, diseñar charlas y talleres prácticos sobre Google Cloud y desarrollo de software, y experimentar con proyectos open source.',
        ],
        highlights: [
          'Ponente y formadora en conferencias y comunidades europeas (DevFest Múnich, DevFest Andorra, BiznagaFest Málaga, DevFest Madrid, Mallorca, Alicante, Burgos, Mobile World Capital Barcelona, Gran Canaria Experience…).',
          'Diseño de talleres prácticos de despliegue cloud (de VMs a Cloud Run) y proyectos open source alrededor de Google Cloud, Terraform y DevSecOps.',
          'Colaboración activa con comunidades GDG y Women Techmakers, mentoría y publicación de artículos técnicos.',
        ],
        tags: ['Google Cloud', 'Cloud Architecture', 'Serverless', 'Terraform', 'DevSecOps', 'Community'],
      },
      {
        role: 'Platform & Software Engineer',
        company: 'Seedtag',
        period: '2016 – Jun 2026',
        summary: [
          'Seedtag es la empresa líder en publicidad contextual en Europa. Durante diez años formé parte del equipo de ingeniería acompañando el crecimiento de la plataforma desde microservicios core en Node.js, MongoDB y Docker hasta una infraestructura cloud-native capaz de procesar terabytes diarios de eventos.',
          'Trabajo centrado en desarrollo backend e ingeniería de plataforma sobre Google Cloud, clústeres de Kubernetes (GKE multirregión), infraestructura como código con Terraform, observabilidad con Prometheus y automatización CI/CD.',
        ],
        tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'Node.js', 'Prometheus', 'Docker', 'MongoDB'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: '2015 – 2016',
        summary: [
          'Plataforma de movilidad urbana orientada a crear una alternativa de transporte segura y eficiente en ciudades. Rol centrado principalmente en el desarrollo backend y APIs, con incursiones en el ecosistema móvil Android.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'APIs REST', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: '2012 – 2015',
        summary: [
          'Desarrollo y operación de una plataforma de publicidad programática Real-Time Bidding (RTB): aplicación Ruby on Rails orientada a clientes y equipo interno (CRM, campañas, creatividades y módulos avanzados de reporting) e implantación de integración continua con Bamboo y herramientas Atlassian.',
        ],
        tags: ['Ruby on Rails', 'CI/CD', 'Bamboo', 'Jira', 'CRM & Reporting'],
      },
      {
        role: 'Developer',
        company: 'ASPgems',
        period: '2012',
        summary: [
          'Participación en un producto interno de gestión legal y administrativa para agencias y en una solución de escritorio remoto web para el área inmobiliaria de BBVA integrando backend en Rails con frontend en ExtJS.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst',
        company: 'Wiseri',
        period: '2011 – 2012',
        summary: [
          'Desarrollo de extremo a extremo de wiseri.com, un portal de empleo basado en crowdsourcing, aplicando prácticas de eXtreme Programming (XP), TDD, programación en parejas e integración continua con Jenkins.',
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
          'Test-Driven Development (TDD) como técnica central de diseño y pruebas.',
          'Pruebas unitarias y de persistencia con JUnit, DbUnit, Mockito y EasyMock.',
          'Behaviour-Driven Development (BDD) con Cucumber y Maven, y pruebas E2E con Selenium.',
        ],
        tags: ['Java / JEE', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'JUnit', 'Scrum'],
      },
    ],
    communitiesIntro:
      'Además de mi trabajo técnico, disfruto ayudando a organizar comunidades, mentorizando nuevas voces y colaborando con iniciativas centradas en dar visibilidad y reducir la brecha de mujeres en tecnología.',
    communities: [
      {
        name: 'Google Developer Expert (GDE) · Google Cloud',
        role: 'Cloud GDE desde 2018 · 71 charlas y talleres',
        url: 'https://developers.google.com/community/experts',
        description:
          'Reconocida por Google en tecnologías Cloud. Más de 5.500 asistentes en conferencias, universidades y talleres prácticos sobre arquitectura cloud, Kubernetes (GKE), microservicios, serverless, observabilidad y datos en España, Alemania, Reino Unido, Italia y Andorra.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'Organizadora GDG & Women Techmakers Lead',
        url: 'https://www.meetup.com/es-es/gdgmadrid/',
        description:
          'Grupo sin ánimo de lucro para aprender y compartir experiencias sobre desarrollo y tecnologías cloud mediante actividades mensuales, DevFests y Study Jams con foco especial en la diversidad de asistentes y ponentes.',
      },
      {
        name: 'Mentoría de Ponentes y Talento Femenino en Tech',
        role: 'Mentora en Women Developer Academy, Road to GDE & Commit Conf',
        description:
          'Acompañamiento 1:1 a desarrolladoras y nuevos ponentes para preparar sus primeras charlas técnicas, ganar visibilidad en comunidades y postular al programa Google Developer Experts.',
      },
      {
        name: 'AgileGirls & Tech&Ladies',
        role: 'Fundadora de AgileGirls (2010) & Colaboradora en Tech&Ladies',
        description:
          'Comunidades impulsadas para aumentar la presencia y visibilidad de mujeres en eventos técnicos mediante talleres prácticos (TDD, Ruby, Python, Historias de Usuario, Arduino…), encuentros y red de referentes.',
      },
    ],
    skillGroups: [
      {
        category: 'Plataforma Cloud & Infraestructura',
        items: ['Google Cloud (GCP)', 'Kubernetes / GKE', 'Cloud Run & Cloud Functions', 'Terraform / HCL', 'Docker', 'Prometheus & Observabilidad', 'CI/CD'],
      },
      {
        category: 'Desarrollo de Software & Backend',
        items: ['Node.js / JavaScript / TypeScript', 'Python', 'Ruby & Ruby on Rails', 'Java', 'Microservicios & APIs REST', 'HTML5 & CSS'],
      },
      {
        category: 'Datos & Servicios Gestionados',
        items: ['BigQuery', 'Firestore / Cloud Datastore', 'MongoDB', 'MySQL', 'Vertex AI & Cloud APIs'],
      },
      {
        category: 'Calidad, Seguridad & Metodologías',
        items: ['TDD & BDD', 'Testing Automatizado', 'DevSecOps', 'eXtreme Programming (XP)', 'Scrum & Agile'],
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
    headline: 'Software & Cloud Platform Engineer · Google Developer Expert',
    badge: 'Google Developer Expert · Google Cloud',
    statusPill: 'Sabbatical period · Community contributions & Cloud',
    location: 'Spain',
    avatar: '/images/profile.jpg',
    bio: [
      'Software and cloud platform engineer since 2007. Across nearly two decades I have designed, built, and operated high-throughput backend applications and cloud infrastructures across multiple languages and paradigms. After ten years at Seedtag, since June 2026 I am on a sabbatical period focused on fostering my contributions to the tech community, building open-source side projects, and sharing practical engineering lessons.',
      'As a Google Developer Expert in Google Cloud since 2018, I have delivered over 70 conference talks and hands-on workshops reaching 5,500+ attendees across 5 countries and 25+ cities, alongside organizing communities and mentoring to support diversity in tech.',
    ],
    specialtiesLabel: 'Core Focus',
    specialties: [
      'Software & Backend Engineering',
      'Cloud Platforms & Kubernetes (GKE)',
      'Serverless Architectures & Terraform',
      'Testing, Agile & Community',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Career Sabbatical · Community Contributions & Cloud Advocacy',
        company: 'Independent · Google Developer Expert',
        period: 'Jun 2026 – Present',
        current: true,
        sabbatical: true,
        summary: [
          'Sabbatical chapter after ten years building and scaling production platforms—focused on giving back to the developer community, delivering practical talks and workshops on Google Cloud and software engineering, and building open-source projects.',
        ],
        highlights: [
          'Speaker and workshop facilitator across European conferences (DevFest Munich, DevFest Andorra, BiznagaFest Málaga, DevFest Madrid, Mallorca, Alicante, Burgos, Mobile World Capital Barcelona, Gran Canaria Experience…).',
          'Designing hands-on cloud deployment workshops (from VMs to Cloud Run) and open-source tooling around Google Cloud, Terraform, and DevSecOps.',
          'Active collaboration with GDG and Women Techmakers communities, speaker mentoring, and technical writing.',
        ],
        tags: ['Google Cloud', 'Cloud Architecture', 'Serverless', 'Terraform', 'DevSecOps', 'Community'],
      },
      {
        role: 'Platform & Software Engineer',
        company: 'Seedtag',
        period: '2016 – Jun 2026',
        summary: [
          'Seedtag is Europe’s leading contextual advertising company. Over ten years on the engineering team I helped evolve the platform from core Node.js, MongoDB, and Docker microservices into a cloud-native architecture processing terabytes of daily events.',
          'Focused on backend development and cloud platform engineering on Google Cloud, multi-region Kubernetes (GKE), Infrastructure as Code with Terraform, Prometheus observability, and CI/CD automation.',
        ],
        tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'Node.js', 'Prometheus', 'Docker', 'MongoDB'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: '2015 – 2016',
        summary: [
          'Urban mobility platform creating a safe and efficient city transportation marketplace. Focused primarily on server-side engineering and REST APIs, while also collaborating with the Android ecosystem.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'REST APIs', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: '2012 – 2015',
        summary: [
          'Developed and operated an online Real-Time Bidding (RTB) advertising platform (CRM, campaign/creative management, and extensive reporting) and helped establish continuous integration with Bamboo and the Atlassian suite.',
        ],
        tags: ['Ruby on Rails', 'CI/CD', 'Bamboo', 'Jira', 'CRM & Reporting'],
      },
      {
        role: 'Developer',
        company: 'ASPgems',
        period: '2012',
        summary: [
          'Contributed to an internal legal/administrative agency product and built a web-based remote desktop platform for BBVA’s real-estate division integrating a Rails backend with an ExtJS frontend.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst',
        company: 'Wiseri',
        period: '2011 – 2012',
        summary: [
          'End-to-end engineering for wiseri.com, a crowdsourced job portal, practicing eXtreme Programming (XP), TDD, pair programming, and continuous integration with Jenkins.',
        ],
        tags: ['Groovy & Grails', 'Spring', 'Hibernate', 'MySQL', 'XP', 'TDD', 'Jenkins'],
      },
      {
        role: 'Program Analyst',
        company: 'IPSA',
        period: '2007 – 2011',
        summary: [
          'Designed and developed enterprise web applications and document-management systems on JSE and JEE technologies (Stripes MVC, Ajax, jQuery, GWT/SmartGWT) across Tomcat, GlassFish, and Jetty.',
        ],
        highlights: [
          'Test-Driven Development (TDD) as a core development and testing discipline.',
          'Unit and database testing with JUnit, DbUnit, Mockito, and EasyMock.',
          'Behaviour-Driven Development (BDD) with Cucumber & Maven, plus automated browser E2E testing with Selenium.',
        ],
        tags: ['Java / JEE', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'JUnit', 'Scrum'],
      },
    ],
    communitiesIntro:
      'Alongside my engineering work, I enjoy organizing developer communities, mentoring new voices, and collaborating with initiatives dedicated to increasing visibility and representation of women in tech.',
    communities: [
      {
        name: 'Google Developer Expert (GDE) · Google Cloud',
        role: 'Cloud GDE since 2018 · 71 talks & workshops',
        url: 'https://developers.google.com/community/experts',
        description:
          'Recognized by Google for Cloud expertise. Reached 5,500+ attendees across conferences, universities, and hands-on workshops on cloud architecture, Kubernetes (GKE), microservices, serverless, observability, and data in Spain, Germany, the UK, Italy, and Andorra.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'GDG Organizer & Women Techmakers Lead',
        url: 'https://www.meetup.com/es-es/gdgmadrid/',
        description:
          'Non-profit developer group organizing monthly tech meetups, DevFests, and Study Jams with a dedicated focus on speaker and attendee diversity.',
      },
      {
        name: 'Speaker & Women-in-Tech Mentorship',
        role: 'Mentor at Women Developer Academy, Road to GDE & Commit Conf',
        description:
          '1:1 mentoring supporting women in technology and first-time conference speakers in preparing technical talks, growing community impact, and applying to the Google Developer Experts program.',
      },
      {
        name: 'AgileGirls & Tech&Ladies',
        role: 'AgileGirls Founder (2010) & Tech&Ladies Organizer',
        description:
          'Communities built to expand the presence and visibility of women at technical events through hands-on workshops (TDD, Ruby, Python, User Stories, Arduino…), meetups, and peer networks.',
      },
    ],
    skillGroups: [
      {
        category: 'Cloud Platform & Infrastructure',
        items: ['Google Cloud (GCP)', 'Kubernetes / GKE', 'Cloud Run & Cloud Functions', 'Terraform / HCL', 'Docker', 'Prometheus & Observability', 'CI/CD'],
      },
      {
        category: 'Software & Backend Engineering',
        items: ['Node.js / JavaScript / TypeScript', 'Python', 'Ruby & Ruby on Rails', 'Java', 'Microservices & REST APIs', 'HTML5 & CSS'],
      },
      {
        category: 'Data & Managed Cloud Services',
        items: ['BigQuery', 'Firestore / Cloud Datastore', 'MongoDB', 'MySQL', 'Vertex AI & Cloud APIs'],
      },
      {
        category: 'Quality, Security & Practices',
        items: ['TDD & BDD', 'Automated Testing', 'DevSecOps', 'eXtreme Programming (XP)', 'Scrum & Agile'],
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
