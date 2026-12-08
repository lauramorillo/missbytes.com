export interface SubRoleItem {
  role: string;
  period: string;
  location?: string;
  summary: string[];
  highlights?: string[];
  tags?: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  current?: boolean;
  sabbatical?: boolean;
  summary: string[];
  highlights?: string[];
  subRoles?: SubRoleItem[];
  tags: string[];
}

export interface CommunityItem {
  name: string;
  role: string;
  period?: string;
  url?: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  period: string;
  credentialUrl?: string;
  note?: string;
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
  certifications: CertificationItem[];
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
    headline: 'Software & Cloud Platform Engineer · Tech Lead · Google Developer Expert',
    badge: 'Google Developer Expert · Google Cloud',
    statusPill: 'Periodo sabático · Contribuciones a la comunidad & Cloud',
    location: 'Zaragoza, España · Remoto',
    avatar: '/images/profile.jpg',
    bio: [
      'Ingeniera de software y plataformas cloud desde 2007 y Google Cloud Certified Professional Cloud Architect. A lo largo de casi dos décadas he diseñado, desarrollado y operado servicios backend de alta concurrencia e infraestructuras cloud-native a gran escala, combinando la ingeniería práctica con más de cinco años de liderazgo técnico de equipos, selección y onboarding.',
      'Tras diez años en Seedtag evolucionando desde Backend Developer hasta Tech Lead y Platform Engineer, desde junio de 2026 disfruto de un periodo sabático centrado en fomentar mis contribuciones a la comunidad tecnológica, crear proyectos propios y diseñar formación técnica práctica. Como Google Developer Expert en Google Cloud desde 2018 he impartido más de 70 charlas y talleres ante más de 5.500 asistentes en 5 países y 25+ ciudades.',
    ],
    specialtiesLabel: 'Especialidades',
    specialties: [
      'Desarrollo de Software & Backend',
      'Plataformas Cloud & Kubernetes (GKE)',
      'Liderazgo Técnico & Mentoría',
      'Divulgación Técnica & Comunidad',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Periodo Sabático · Contribuciones a la Comunidad & Divulgación Cloud',
        company: 'Independiente · Google Developer Expert',
        period: 'Jun 2026 – Actualidad',
        location: 'Zaragoza, España',
        current: true,
        sabbatical: true,
        summary: [
          'Etapa sabática tras diez años desarrollando servicios y plataformas en producción, enfocada en aportar a la comunidad tecnológica, diseñar charlas y talleres prácticos sobre Google Cloud y desarrollo de software, profundizar en ciberseguridad/DevSecOps y construir proyectos open source.',
        ],
        highlights: [
          'Ponente y formadora en conferencias y comunidades europeas (DevFest Múnich, DevFest Andorra, BiznagaFest Málaga, DevFest Madrid, Mallorca, Alicante, Burgos, Mobile World Capital Barcelona, Gran Canaria Experience…).',
          'Diseño de talleres prácticos de despliegue cloud (de VMs a Cloud Run), experiencias formativas interactivas y herramientas open source alrededor de Google Cloud, Terraform y DevSecOps.',
          'Co-organización de GDG Zaragoza (DevFest Zaragoza), mentoría de ponentes y publicación de artículos técnicos.',
        ],
        tags: ['Google Cloud', 'Cloud Architecture', 'Serverless', 'Terraform', 'DevSecOps', 'Technical Training'],
      },
      {
        role: 'Platform Engineer · Tech Lead · Backend Developer',
        company: 'Seedtag',
        period: 'Jun 2016 – Jun 2026 · 10 años',
        location: 'Madrid / Zaragoza · Remoto',
        summary: [
          'Seedtag es la plataforma líder en publicidad contextual en Europa y Latinoamérica. Durante una década acompañé el crecimiento técnico de la compañía desde sus primeros microservicios hasta una arquitectura cloud-native capaz de procesar terabytes diarios de eventos en tiempo real.',
        ],
        subRoles: [
          {
            role: 'Platform Engineer',
            period: 'Oct 2022 – Jun 2026 · 3 años 9 meses',
            location: 'Zaragoza · En remoto',
            summary: [
              'Ingeniería de plataforma sobre Google Cloud y clústeres de Kubernetes (GKE multirregión) dando soporte a servicios críticos de baja latencia y alto volumen de tráfico.',
              'Automatización y gobierno de infraestructura como código con Terraform, evolución de pipelines de CI/CD, observabilidad y monitorización con Prometheus, buenas prácticas de seguridad y herramientas internas para mejorar la productividad y autonomía de los equipos de desarrollo.',
            ],
            tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'CI/CD', 'Prometheus', 'Docker'],
          },
          {
            role: 'Tech Lead',
            period: 'Oct 2017 – Oct 2022 · 5 años 1 mes',
            location: 'Zaragoza',
            summary: [
              'Responsable técnica del equipo encargado del diseño, desarrollo y evolución de la Supply Side Platform (SSP) de Seedtag para conectar el inventario con múltiples fuentes de demanda programática a gran escala.',
              'Toma de decisiones de arquitectura y desarrollo práctico con Node.js, TypeScript, MongoDB, BigQuery, Apache Spark y Scala sobre Google Kubernetes Engine.',
            ],
            highlights: [
              'Acompañamiento y mentoría técnica continua a los integrantes del equipo para impulsar su crecimiento profesional y la calidad del producto.',
              'Participación activa en los procesos de selección técnica de nuevos miembros del equipo y diseño y ejecución de su proceso de onboarding posterior.',
            ],
            tags: ['Tech Leadership', 'Node.js', 'TypeScript', 'BigQuery', 'Apache Spark', 'Scala', 'MongoDB', 'Hiring & Onboarding'],
          },
          {
            role: 'Backend Developer',
            period: 'Jun 2016 – Oct 2017 · 1 año 5 meses',
            location: 'Madrid',
            summary: [
              'Desarrollo de servicios backend de alta concurrencia con Node.js, JavaScript, TypeScript, Scala y Apache Spark, participando en la transición desde una arquitectura monolítica hacia un ecosistema de microservicios desplegado sobre Docker y Google Kubernetes Engine (GKE).',
            ],
            tags: ['Node.js', 'TypeScript', 'Scala', 'Apache Spark', 'Microservices', 'GKE'],
          },
        ],
        tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'Node.js', 'TypeScript', 'BigQuery', 'Apache Spark', 'Scala', 'Prometheus', 'MongoDB'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: 'Mar 2015 – May 2016',
        location: 'Madrid',
        summary: [
          'Desarrollo de servicios backend y APIs REST en una plataforma de movilidad urbana de alto crecimiento, trabajando principalmente con Ruby, Ruby on Rails, CouchDB y Backbone.js, además de colaboraciones puntuales con el ecosistema Android.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'APIs REST', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: 'Nov 2012 – Mar 2015',
        location: 'Madrid',
        summary: [
          'Desarrollo y operación de una plataforma internacional de publicidad programática Real-Time Bidding (RTB): aplicación Ruby on Rails orientada a clientes y equipo interno (CRM, gestión de campañas y creatividades, y módulos avanzados de reporting), además de implantar integración continua con Bamboo y el ecosistema Atlassian (Jira, Confluence, Fisheye, Crucible).',
        ],
        tags: ['Ruby on Rails', 'RTB / AdTech', 'CI/CD', 'Bamboo', 'Atlassian Suite', 'CRM & Reporting'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'ASPgems',
        period: 'Abr 2012 – Oct 2012',
        location: 'Madrid',
        summary: [
          'Desarrollo en Ruby on Rails para un producto interno de gestión legal y administrativa de agencias y para una solución web de escritorio remoto destinada al área inmobiliaria de BBVA integrando backend en Rails con frontend en ExtJS.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst / Agile Developer',
        company: 'Wiseri',
        period: 'Feb 2011 – Abr 2012',
        location: 'Madrid',
        summary: [
          'Desarrollo integral de wiseri.com, un portal de selección tecnológica basado en crowdsourcing, colaborando de extremo a extremo desde la definición de producto hasta la operación en producción aplicando eXtreme Programming (XP), TDD, programación en parejas e integración continua con Jenkins sobre Groovy & Grails, Spring, Hibernate y MySQL.',
        ],
        tags: ['Groovy & Grails', 'Spring', 'Hibernate', 'MySQL', 'XP', 'TDD', 'Pair Programming', 'Jenkins'],
      },
      {
        role: 'Program Analyst / Java Developer',
        company: 'IPSA',
        period: 'Feb 2007 – Feb 2011',
        location: 'Madrid',
        summary: [
          'Diseño y desarrollo de aplicaciones web corporativas, servicios web SOAP/REST (JAX-WS, JAX-RS/Jersey) y herramientas de digitalización y gestión documental para banca sobre tecnologías JSE/JEE (Stripes MVC, Ajax, GWT/SmartGWT, NetBeans RCP) en Tomcat, GlassFish y Jetty.',
        ],
        highlights: [
          'Trabajo en equipo ágil con Scrum y prácticas de eXtreme Programming: Test-Driven Development (TDD) con JUnit, DbUnit, Mockito y EasyMock.',
          'Behaviour-Driven Development (BDD) integrando Cucumber con Maven, pruebas E2E con Selenium, integración continua con Hudson y calidad de código con Sonar.',
        ],
        tags: ['Java / JEE', 'REST & SOAP', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'Maven', 'Sonar', 'Scrum'],
      },
    ],
    communitiesIntro:
      'Además de mi trabajo de ingeniería, disfruto organizando comunidades técnicas, mentorizando nuevas voces y colaborando con iniciativas centradas en dar visibilidad y reducir la brecha de género en tecnología.',
    communities: [
      {
        name: 'Google Developer Expert (GDE) · Google Cloud',
        role: 'Cloud GDE desde 2018 · 71 charlas y talleres',
        url: 'https://developers.google.com/community/experts',
        description:
          'Reconocida por Google por experiencia técnica y divulgación en Google Cloud. Más de 5.500 asistentes en conferencias, universidades y talleres prácticos sobre arquitectura cloud, Kubernetes (GKE), serverless, datos y DevSecOps en España, Alemania, Reino Unido, Italia y Andorra.',
      },
      {
        name: 'GDG Zaragoza',
        role: 'Co-organizadora',
        url: 'https://gdg.community.dev/gdg-zaragoza/',
        description:
          'Co-organización de encuentros técnicos locales y del festival anual DevFest Zaragoza (incluyendo iniciativas de conciliación familiar como DevFest Kids) para acercar la tecnología y crear red local en Aragón.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'Organizadora GDG & Women Techmakers Lead',
        url: 'https://www.meetup.com/es-es/gdgmadrid/',
        description:
          'Impulso de actividades mensuales, DevFests y Study Jams sin ánimo de lucro en Madrid con foco especial en la diversidad de asistentes y ponentes técnicos.',
      },
      {
        name: 'Mentoría de Ponentes y Talento Femenino en Tech',
        role: 'Mentora en Women Developer Academy, Road to GDE & Commit Conf',
        description:
          'Acompañamiento 1:1 a desarrolladoras y nuevos ponentes para preparar sus primeras charlas técnicas, ganar visibilidad en comunidades y postular al programa Google Developer Experts.',
      },
      {
        name: 'AgileGirls & Tech&Ladies',
        role: 'Fundadora de AgileGirls & Colaboradora en Tech&Ladies',
        description:
          'Comunidades creadas para aumentar la presencia y visibilidad de mujeres en eventos técnicos mediante talleres prácticos (TDD, Ruby, Python, Historias de Usuario, Arduino…), encuentros y red de referentes.',
      },
    ],
    certifications: [
      {
        name: 'Google Cloud Certified – Professional Cloud Architect',
        issuer: 'Google Cloud',
        period: 'Dic 2023 – Sep 2027',
        credentialUrl: 'https://www.credly.com/badges/fe89dc36-3ed7-49ff-8abe-bff764f898b5',
      },
      {
        name: 'Google Cybersecurity Specialization (4 módulos)',
        issuer: 'Google · Coursera',
        period: '2026',
        note: 'Foundations of Cybersecurity · Manage Security Risks · Networks & Network Security · Linux & SQL',
      },
    ],
    skillGroups: [
      {
        category: 'Plataforma Cloud & Infraestructura',
        items: ['Google Cloud (GCP)', 'Kubernetes / GKE', 'Cloud Run & Serverless', 'Terraform / IaC', 'Docker', 'Prometheus & Observabilidad', 'CI/CD', 'DevSecOps'],
      },
      {
        category: 'Desarrollo de Software & Backend',
        items: ['Node.js', 'TypeScript & JavaScript', 'Python', 'Scala', 'Ruby & Ruby on Rails', 'Java', 'Microservicios & APIs REST'],
      },
      {
        category: 'Datos & Procesamiento a Escala',
        items: ['BigQuery', 'Apache Spark', 'MongoDB', 'Firestore / Datastore', 'SQL / AlloyDB / MySQL', 'Vertex AI & Cloud APIs'],
      },
      {
        category: 'Liderazgo, Calidad & Comunidad',
        items: ['Tech Leadership', 'Hiring & Onboarding', 'TDD & BDD', 'eXtreme Programming (XP)', 'Formación Técnica & Talleres', 'Public Speaking / DevRel'],
      },
    ],
    education: [
      {
        degree: 'Ingeniería Técnica en Informática de Sistemas',
        institution: 'Universidad Rey Juan Carlos (URJC)',
        period: '2006 – 2007',
      },
      {
        degree: 'Ingeniería Técnica en Informática de Sistemas',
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
    headline: 'Software & Cloud Platform Engineer · Tech Lead · Google Developer Expert',
    badge: 'Google Developer Expert · Google Cloud',
    statusPill: 'Sabbatical period · Community contributions & Cloud',
    location: 'Zaragoza, Spain · Remote',
    avatar: '/images/profile.jpg',
    bio: [
      'Software and cloud platform engineer since 2007 and Google Cloud Certified Professional Cloud Architect. Across nearly two decades I have designed, built, and operated high-concurrency backend systems and large-scale cloud-native infrastructures—combining hands-on engineering with 5+ years of technical team leadership, technical hiring, and engineer onboarding.',
      'After ten years at Seedtag growing from Backend Developer to Tech Lead and Platform Engineer, since June 2026 I am on a sabbatical period focused on fostering my contributions to the tech community, building open-source tools, and delivering practical technical training. As a Google Developer Expert in Google Cloud since 2018, I have delivered 70+ talks and hands-on workshops to 5,500+ attendees across 5 countries and 25+ cities.',
    ],
    specialtiesLabel: 'Core Focus',
    specialties: [
      'Software & Backend Engineering',
      'Cloud Platforms & Kubernetes (GKE)',
      'Technical Leadership & Mentoring',
      'Technical Advocacy & Training',
    ],
    links: sharedLinks,
    experiences: [
      {
        role: 'Career Sabbatical · Community Contributions & Cloud Advocacy',
        company: 'Independent · Google Developer Expert',
        period: 'Jun 2026 – Present',
        location: 'Zaragoza, Spain',
        current: true,
        sabbatical: true,
        summary: [
          'Sabbatical chapter after ten years building and operating production platforms—focused on giving back to the developer community, designing practical talks and hands-on workshops on Google Cloud and software engineering, deepening cybersecurity/DevSecOps skills, and building open-source tooling.',
        ],
        highlights: [
          'Speaker and workshop trainer across European tech conferences (DevFest Munich, DevFest Andorra, BiznagaFest Málaga, DevFest Madrid, Mallorca, Alicante, Burgos, Mobile World Capital Barcelona, Gran Canaria Experience…).',
          'Created hands-on cloud deployment workshops (from VMs to Cloud Run), interactive learning labs, and open-source tools around Google Cloud, Terraform, and DevSecOps.',
          'Co-organizing GDG Zaragoza (DevFest Zaragoza), mentoring speakers, and publishing technical engineering articles.',
        ],
        tags: ['Google Cloud', 'Cloud Architecture', 'Serverless', 'Terraform', 'DevSecOps', 'Technical Training'],
      },
      {
        role: 'Platform Engineer · Tech Lead · Backend Developer',
        company: 'Seedtag',
        period: 'Jun 2016 – Jun 2026 · 10 yrs',
        location: 'Madrid / Zaragoza · Remote',
        summary: [
          'Seedtag is the leading contextual advertising company across Europe and Latin America. Over a decade on the engineering team, I helped evolve the platform from its earliest microservices into a cloud-native architecture processing terabytes of daily real-time events.',
        ],
        subRoles: [
          {
            role: 'Platform Engineer',
            period: 'Oct 2022 – Jun 2026 · 3 yrs 9 mos',
            location: 'Zaragoza · Remote',
            summary: [
              'Cloud platform engineering on Google Cloud and multi-region Kubernetes (GKE) clusters powering high-throughput, low-latency production workloads.',
              'Automated and governed Infrastructure as Code with Terraform, evolved CI/CD pipelines, built Prometheus observability and monitoring, strengthened cloud security practices, and delivered internal developer tooling to boost engineering velocity and team autonomy.',
            ],
            tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'CI/CD', 'Prometheus', 'Docker'],
          },
          {
            role: 'Tech Lead',
            period: 'Oct 2017 – Oct 2022 · 5 yrs 1 mo',
            location: 'Zaragoza, Spain',
            summary: [
              'Technical Lead for the team designing, building, and scaling Seedtag’s Supply Side Platform (SSP) to connect publisher inventory with multiple programmatic demand sources at high throughput.',
              'Drove architectural decisions alongside hands-on engineering with Node.js, TypeScript, MongoDB, BigQuery, Apache Spark, and Scala running on Google Kubernetes Engine.',
            ],
            highlights: [
              'Mentored engineers continuously to grow their technical judgment, engineering practices, and product impact.',
              'Actively participated in technical hiring and candidate evaluations, and designed and led the onboarding process for new team members.',
            ],
            tags: ['Tech Leadership', 'Node.js', 'TypeScript', 'BigQuery', 'Apache Spark', 'Scala', 'MongoDB', 'Hiring & Onboarding'],
          },
          {
            role: 'Backend Developer',
            period: 'Jun 2016 – Oct 2017 · 1 yr 5 mos',
            location: 'Madrid, Spain',
            summary: [
              'Developed high-concurrency backend services with Node.js, JavaScript, TypeScript, Scala, and Apache Spark, helping transition the early monolithic platform into a microservices architecture running on Docker and Google Kubernetes Engine (GKE).',
            ],
            tags: ['Node.js', 'TypeScript', 'Scala', 'Apache Spark', 'Microservices', 'GKE'],
          },
        ],
        tags: ['Google Cloud', 'GKE / Kubernetes', 'Terraform', 'Node.js', 'TypeScript', 'BigQuery', 'Apache Spark', 'Scala', 'Prometheus', 'MongoDB'],
      },
      {
        role: 'Software Developer',
        company: 'Cabify',
        period: 'Mar 2015 – May 2016',
        location: 'Madrid, Spain',
        summary: [
          'Built server-side services and REST APIs for a high-growth urban mobility marketplace using Ruby, Ruby on Rails, CouchDB, and Backbone.js, alongside cross-functional work with the Android ecosystem.',
        ],
        tags: ['Ruby', 'Ruby on Rails', 'REST APIs', 'CouchDB', 'Backbone.js', 'Android'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'Platform161',
        period: 'Nov 2012 – Mar 2015',
        location: 'Madrid, Spain',
        summary: [
          'Developed and operated an online Real-Time Bidding (RTB) programmatic advertising platform—building the customer- and staff-facing Ruby on Rails application (CRM, campaign and creative management, and extensive analytics reporting) and setting up continuous integration with Bamboo and the Atlassian suite (Jira, Confluence, Fisheye, Crucible).',
        ],
        tags: ['Ruby on Rails', 'RTB / AdTech', 'CI/CD', 'Bamboo', 'Atlassian Suite', 'CRM & Reporting'],
      },
      {
        role: 'Ruby on Rails Developer',
        company: 'ASPgems',
        period: 'Apr 2012 – Oct 2012',
        location: 'Madrid, Spain',
        summary: [
          'Developed Ruby on Rails applications including an internal legal/administrative management product for agencies and a web-based remote desktop platform for BBVA’s real-estate division integrating a Rails backend with an ExtJS frontend.',
        ],
        tags: ['Ruby on Rails', 'ExtJS', 'Web Apps'],
      },
      {
        role: 'Program Analyst / Agile Developer',
        company: 'Wiseri',
        period: 'Feb 2011 – Apr 2012',
        location: 'Madrid, Spain',
        summary: [
          'End-to-end product engineering for wiseri.com, a crowdsourced tech recruiting portal—owning features from inception to production while practicing eXtreme Programming (XP), TDD, pair programming, and continuous integration with Jenkins on Groovy & Grails, Spring, Hibernate, and MySQL.',
        ],
        tags: ['Groovy & Grails', 'Spring', 'Hibernate', 'MySQL', 'XP', 'TDD', 'Pair Programming', 'Jenkins'],
      },
      {
        role: 'Program Analyst / Java Developer',
        company: 'IPSA',
        period: 'Feb 2007 – Feb 2011',
        location: 'Madrid, Spain',
        summary: [
          'Designed and developed enterprise web applications, SOAP/REST web services (JAX-WS, JAX-RS/Jersey), and banking document digitization systems using JSE/JEE technologies (Stripes MVC, Ajax, GWT/SmartGWT, NetBeans RCP) across Tomcat, GlassFish, and Jetty.',
        ],
        highlights: [
          'Worked in an agile Scrum team practicing eXtreme Programming: Test-Driven Development (TDD) with JUnit, DbUnit, Mockito, and EasyMock.',
          'Implemented Behaviour-Driven Development (BDD) integrating Cucumber with Maven, browser E2E testing with Selenium, CI with Hudson, and code quality analysis with Sonar.',
        ],
        tags: ['Java / JEE', 'REST & SOAP', 'TDD', 'BDD', 'Cucumber', 'Selenium', 'Maven', 'Sonar', 'Scrum'],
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
          'Recognized by Google for technical expertise and advocacy in Google Cloud. Reached 5,500+ attendees across conferences, universities, and hands-on workshops on cloud architecture, Kubernetes (GKE), serverless, data, and DevSecOps across Spain, Germany, the UK, Italy, and Andorra.',
      },
      {
        name: 'GDG Zaragoza',
        role: 'Co-organizer',
        url: 'https://gdg.community.dev/gdg-zaragoza/',
        description:
          'Co-organizing local developer meetups and the annual DevFest Zaragoza conference (including family-friendly spaces such as DevFest Kids) to strengthen the local engineering community in Aragón.',
      },
      {
        name: 'GDG Madrid & Women Techmakers',
        role: 'GDG Organizer & Women Techmakers Lead',
        url: 'https://www.meetup.com/es-es/gdgmadrid/',
        description:
          'Organized monthly tech meetups, DevFests, and Study Jams in Madrid with a dedicated focus on speaker and attendee diversity.',
      },
      {
        name: 'Speaker & Women-in-Tech Mentorship',
        role: 'Mentor at Women Developer Academy, Road to GDE & Commit Conf',
        description:
          '1:1 mentoring supporting women in technology and first-time conference speakers in preparing technical talks, growing community visibility, and applying to the Google Developer Experts program.',
      },
      {
        name: 'AgileGirls & Tech&Ladies',
        role: 'AgileGirls Founder & Tech&Ladies Collaborator',
        description:
          'Communities built to expand the presence and visibility of women at technical events through hands-on workshops (TDD, Ruby, Python, User Stories, Arduino…), meetups, and peer networks.',
      },
    ],
    certifications: [
      {
        name: 'Google Cloud Certified – Professional Cloud Architect',
        issuer: 'Google Cloud',
        period: 'Dec 2023 – Sep 2027',
        credentialUrl: 'https://www.credly.com/badges/fe89dc36-3ed7-49ff-8abe-bff764f898b5',
      },
      {
        name: 'Google Cybersecurity Specialization (4 courses)',
        issuer: 'Google · Coursera',
        period: '2026',
        note: 'Foundations of Cybersecurity · Manage Security Risks · Networks & Network Security · Linux & SQL',
      },
    ],
    skillGroups: [
      {
        category: 'Cloud Platform & Infrastructure',
        items: ['Google Cloud (GCP)', 'Kubernetes / GKE', 'Cloud Run & Serverless', 'Terraform / IaC', 'Docker', 'Prometheus & Observability', 'CI/CD', 'DevSecOps'],
      },
      {
        category: 'Software & Backend Engineering',
        items: ['Node.js', 'TypeScript & JavaScript', 'Python', 'Scala', 'Ruby & Ruby on Rails', 'Java', 'Microservices & REST APIs'],
      },
      {
        category: 'Data & High-Scale Processing',
        items: ['BigQuery', 'Apache Spark', 'MongoDB', 'Firestore / Datastore', 'SQL / AlloyDB / MySQL', 'Vertex AI & Cloud APIs'],
      },
      {
        category: 'Leadership, Quality & Advocacy',
        items: ['Tech Leadership', 'Hiring & Onboarding', 'TDD & BDD', 'eXtreme Programming (XP)', 'Technical Workshops & Training', 'Public Speaking / DevRel'],
      },
    ],
    education: [
      {
        degree: 'B.Eng. in Computer Systems Engineering (Ingeniería Técnica)',
        institution: 'Rey Juan Carlos University (URJC)',
        period: '2006 – 2007',
      },
      {
        degree: 'B.Eng. in Computer Systems Engineering (Ingeniería Técnica)',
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
