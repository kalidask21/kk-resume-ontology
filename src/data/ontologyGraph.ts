export type OntologyEntityType =
  | 'Intro'
  | 'Experience'
  | 'Responsibility'
  | 'Skill';

export interface OntologyNode {
  id: string;
  label: string;
  circleTitle: string;
  circleSub: string;
  type: OntologyEntityType;
  subtitle: string;
  timeframe: string;
  summary: string;
  sectionLabel: string;
  details: string[];
  stack: string[];
  externalUrl?: string;
  externalLabel?: string;
  x: number;
  y: number;
  radius: number;
}

export interface OntologyEdge {
  id: string;
  source: string;
  target: string;
  predicate: string;
}

export const ONTOLOGY_TYPE_META: Record<
  OntologyEntityType,
  {
    label: string;
    dotClass: string;
    textAccentClass: string;
  }
> = {
  Intro: {
    label: 'Root · Earth',
    dotClass: 'bg-sky-600 dark:bg-sky-400',
    textAccentClass: 'text-sky-700 dark:text-sky-300',
  },
  Experience: {
    label: 'Experience',
    dotClass: 'bg-emerald-700 dark:bg-emerald-400',
    textAccentClass: 'text-emerald-800 dark:text-emerald-300',
  },
  Responsibility: {
    label: 'Roles & Certs',
    dotClass: 'bg-amber-700 dark:bg-amber-300',
    textAccentClass: 'text-amber-800 dark:text-amber-300',
  },
  Skill: {
    label: 'Skills',
    dotClass: 'bg-blue-700 dark:bg-sky-400',
    textAccentClass: 'text-blue-800 dark:text-sky-300',
  },
};

// 19 spacious planetary nodes in a Milky Way solar layout (1520x900)
export const ONTOLOGY_NODES: OntologyNode[] = [
  // CENTER ROOT PLANET: EARTH (INTRO & SUMMARY)
  {
    id: 'kalidas',
    label: 'Kalidas Kanniappan',
    circleTitle: 'Kalidas K.',
    circleSub: '16+ Years',
    type: 'Intro',
    subtitle: 'Lead Software Engineer',
    timeframe: 'Building since 2009',
    summary:
      'Lead Software Engineer with 16+ years of experience designing scalable distributed systems, cloud-native applications, and enterprise platforms across retail, e-commerce, telecommunications, and financial services.',
    sectionLabel: 'Profile Overview',
    details: [
      '16+ years across 11 organizations including Comcast, Nike, Walmart, VSP Insurance, Nationwide, Cognizant, CSC, FIS Global, Inautix, IGate Patni, and Quscient.',
      'Core focus: Distributed systems, Web Experimentation, Microfrontends, Event-Driven Kafka pipelines, and AI-powered applications.',
      'Education: B.E. in Computer Science, Anna University (2005–2009).',
      'Certified: AWS Cloud Practitioner (2025–2026) · Adobe Experience Platform Expert (2025) · Certified Looker Developer (2022).',
    ],
    stack: ['Java / Spring Boot', 'React / Next.js', 'TypeScript', 'Apache Kafka', 'Spring AI / MCP', 'AWS & GCP'],
    x: 815,
    y: 460,
    radius: 66,
  },

  // TOP BEACON: SATURN (ROLES, RESPONSIBILITIES & CERTIFICATIONS)
  {
    id: 'roles-responsibilities',
    label: 'Roles, Leadership & Certs',
    circleTitle: 'Roles & Certs',
    circleSub: 'Lead Architect',
    type: 'Responsibility',
    subtitle: 'Technical Modernization · Team Leadership · Credentials',
    timeframe: '16+ Years Scope',
    summary:
      'Leading engineering teams, driving large-scale platform modernization, and architecting experimentation, personalization, and agentic AI workflows.',
    sectionLabel: 'Core Responsibilities & Certifications',
    details: [
      'Architecture & Modernization: Strangler Fig migrations, DDD decomposition, GraphQL-to-Next.js Server Actions modernization, and React Router SSR portals.',
      'Experimentation & Personalization: Enterprise A/B & multivariate platforms across client, Akamai Edge Functions, and server runtimes.',
      'AI-Native & Spec-Driven Engineering: Spring AI RAG, MCP tool calling, Elasticsearch Vector Store, and agentic AI coding workflows.',
      'Observability & Quality: OpenTelemetry, New Relic, Prometheus, Grafana, GitHub Actions CI/CD, and peer architecture reviews.',
      'Certifications: AWS Cloud Practitioner (Feb 2025–Feb 2026) · Adobe Experience Platform Expert (Jan 2025) · Certified Looker Developer (Jun 2022).',
    ],
    stack: ['Team Leadership', 'Spec-Driven Dev', 'OpenTelemetry', 'New Relic', 'AWS Certified', 'AEP Expert', 'Looker Certified'],
    x: 815,
    y: 152,
    radius: 52,
  },

  // LEFT HEMISPHERE: EXPERIENCE HUB (JUPITER) + ALL 11 INDIVIDUAL EXPERIENCE PLANETS
  {
    id: 'experience-hub',
    label: 'Employment History',
    circleTitle: 'Experience',
    circleSub: '11 Orgs · 16+y',
    type: 'Experience',
    subtitle: 'Complete 2009–Present Engineering Journey',
    timeframe: 'Sept 2009 — Present',
    summary:
      'Sixteen years of engineering progression across telecom, global e-commerce, retail data platforms, insurance modernization, and enterprise financial portals.',
    sectionLabel: 'Complete Career Timeline',
    details: [
      'Jul 2026–Present · Frontend Engineer — Comcast',
      'Oct 2022–Jul 2026 · Lead Software Engineer — NIKE Inc.',
      'Mar 2019–Oct 2022 · Staff Software Engineer — Walmart Inc.',
      'Nov 2017–Mar 2019 · Senior Software Engineer — VSP Insurance',
      'Jun 2017–Nov 2017 · Senior Developer — Nationwide Insurance',
      '2009–2017 · Cognizant · CSC Corp · FIS Global · Inautix · IGate Patni · Quscient',
    ],
    stack: ['Telecom', 'Global E-Commerce', 'Retail Data Platforms', 'Insurance', 'Financial Services'],
    x: 475,
    y: 460,
    radius: 50,
  },

  // INNER EXPERIENCE ARC (2017 — PRESENT)
  {
    id: 'exp-comcast',
    label: 'Comcast Business',
    circleTitle: 'Comcast',
    circleSub: '2026 — Now',
    type: 'Experience',
    subtitle: 'Frontend Engineer · Comcast Business Portal',
    timeframe: 'Jul 2026 — Present',
    summary:
      'Designing and developing the Comcast Business web portal with React, React Router SSR, TypeScript, structured API layers, and agentic AI workflows.',
    sectionLabel: 'Roles & Responsibilities at Comcast',
    details: [
      'Design and develop the Comcast Business web portal using React, React Router, and TypeScript with reusable component architecture.',
      'Implement React Router Server-Side Rendering (SSR) and server-side integration for dynamic page delivery.',
      'Architect frontend API integration patterns, structured service layers, and secure authentication/authorization flows.',
      'Integrate client-side telemetry, monitoring, and analytics for performance tracking and runtime error visibility.',
      'Apply specification-driven development, agentic AI coding workflows, Figma UX collaboration, and peer code reviews.',
    ],
    stack: ['React', 'React Router SSR', 'TypeScript', 'Auth & Security', 'Telemetry', 'Figma', 'Spec-Driven AI'],
    x: 573,
    y: 241,
    radius: 46,
  },
  {
    id: 'exp-nike',
    label: 'NIKE Inc.',
    circleTitle: 'NIKE Inc.',
    circleSub: '2022 — 2026',
    type: 'Experience',
    subtitle: 'Lead Software Engineer · Experimentation & AI',
    timeframe: 'Oct 2022 — Jul 2026',
    summary:
      'Led Nike’s enterprise experimentation platform, Product Wall Next.js modernization, and AI-powered conversational product discovery across Nike.com and mobile.',
    sectionLabel: 'Roles & Responsibilities at Nike',
    details: [
      'Architected A/B testing, multivariate testing, targeted campaigns, and personalized experiences across Product Wall, PDP, Cart, and Checkout.',
      'Built client, edge (Akamai Edge Functions), and server experimentation with Microfrontends, Server-Driven UI, Module Federation, Spring Boot, Fastify, NestJS, and Kafka analytics.',
      'Created an experimentation admin portal for configuring campaigns, audiences, traffic allocation, and content settings.',
      'Led AI product discovery MVP & conversational search using Spring AI, LLMs, RAG, Elasticsearch Vector Store, Tool Calling, and MCP.',
      'Modernized Nike’s Product Wall by migrating GraphQL-dependent logic to Next.js Server Actions; managed CI/CD & observability with GitHub Actions and New Relic.',
    ],
    stack: ['Next.js Server Actions', 'Microfrontends', 'Module Federation', 'Spring Boot', 'Spring AI / MCP', 'Fastify / NestJS', 'Akamai Edge', 'Kafka', 'Elasticsearch'],
    x: 463,
    y: 124,
    radius: 50,
  },
  {
    id: 'exp-walmart',
    label: 'Walmart Inc.',
    circleTitle: 'Walmart',
    circleSub: '2019 — 2022',
    type: 'Experience',
    subtitle: 'Staff Software Engineer · Data Lake & Analytics',
    timeframe: 'Mar 2019 — Oct 2022',
    summary:
      'Engineered fault-tolerant Kafka data pipelines streaming distribution center data into Walmart’s data lake and built supplier analytics platforms.',
    sectionLabel: 'Roles & Responsibilities at Walmart',
    details: [
      'Built event-driven data integration with Java, Spring Boot, and Apache Kafka streaming distributed MySQL distribution center data into a centralized data lake.',
      'Implemented Kafka Streams pipelines with retries, dead-letter topics, and Prometheus, Grafana, and JMX monitoring.',
      'Built React, TypeScript, Java, and Spring Boot supplier analytics apps including Report Builder and Shopper Behavior.',
      'Developed scalable REST APIs over BigQuery and Apache Druid; partnered on LookML semantic models and self-service Looker BI dashboards.',
    ],
    stack: ['Java', 'Spring Boot', 'Apache Kafka & Streams', 'React', 'TypeScript', 'BigQuery', 'Apache Druid', 'Looker / LookML', 'Prometheus & Grafana'],
    x: 365,
    y: 235,
    radius: 47,
  },
  {
    id: 'exp-vsp',
    label: 'VSP Insurance',
    circleTitle: 'VSP',
    circleSub: '2017 — 2019',
    type: 'Experience',
    subtitle: 'Senior Software Engineer · Microservices Modernization',
    timeframe: 'Nov 2017 — Mar 2019',
    summary:
      'Modernized legacy monolithic SOAP-based insurance platforms into modular, domain-aligned Java Spring Boot microservices.',
    sectionLabel: 'Roles & Responsibilities at VSP Insurance',
    details: [
      'Designed and developed Java Spring Boot microservices to modernize legacy monolithic SOAP-based services, improving modularity and maintainability.',
      'Applied the Strangler Fig pattern to incrementally migrate legacy functionality into independently deployable microservices while preserving compatibility.',
      'Leveraged Domain-Driven Design (DDD) principles to decompose monolithic services into domain-aligned components with clear boundaries.',
      'Designed RESTful APIs using Spring Boot to modernize service interfaces and support integration with existing SOAP-based applications.',
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'Strangler Fig', 'Domain-Driven Design', 'REST & SOAP'],
    x: 196,
    y: 217,
    radius: 44,
  },

  // OUTER EXPERIENCE ARC: ALL 7 EARLIER ROLES AFTER VSP (2009 — 2017)
  {
    id: 'exp-nationwide',
    label: 'Nationwide Insurance',
    circleTitle: 'Nationwide',
    circleSub: 'Jun–Nov 2017',
    type: 'Experience',
    subtitle: 'Senior Developer · Microservices & React',
    timeframe: 'Jun 2017 — Nov 2017',
    summary:
      'Built Spring Boot microservices, REST APIs, and modern React web applications within an Agile CI/CD delivery cadence.',
    sectionLabel: 'Roles & Responsibilities at Nationwide',
    details: [
      'Developed Java Spring Boot microservices, REST APIs, and interactive React frontend applications.',
      'Contributed across Agile delivery cycles including unit testing, CI/CD deployments, and QA defect resolution.',
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'React', 'CI/CD', 'Agile'],
    x: 243,
    y: 380,
    radius: 40,
  },
  {
    id: 'exp-cognizant',
    label: 'Cognizant Technologies',
    circleTitle: 'Cognizant',
    circleSub: '2016 — 2017',
    type: 'Experience',
    subtitle: 'Senior Associate · Java & AngularJS',
    timeframe: 'Jun 2016 — May 2017',
    summary:
      'Delivered enterprise Java/Spring/JPA-Hibernate services and AngularJS UI components with cross-team delivery coordination.',
    sectionLabel: 'Roles & Responsibilities at Cognizant',
    details: [
      'Developed Java, Spring, and JPA-Hibernate backend services paired with modular AngularJS frontend components.',
      'Supported requirement reviews, peer code reviews, team delivery coordination, and technical documentation.',
    ],
    stack: ['Java', 'Spring', 'JPA / Hibernate', 'AngularJS', 'Code Reviews'],
    x: 90,
    y: 480,
    radius: 40,
  },
  {
    id: 'exp-csc',
    label: 'CSC Corporation',
    circleTitle: 'CSC Corp',
    circleSub: '2015 — 2016',
    type: 'Experience',
    subtitle: 'Senior Software Engineer · Enterprise Web Apps',
    timeframe: 'Jan 2015 — May 2016',
    summary:
      'Engineered full-stack Java/Spring/JPA-Hibernate application features and AngularJS modules while supporting solution design and QA.',
    sectionLabel: 'Roles & Responsibilities at CSC Corporation',
    details: [
      'Built Java, Spring, and JPA-Hibernate application features alongside reusable AngularJS frontend modules.',
      'Supported solution design, task coordination, peer code reviews, and end-to-end QA stabilization.',
    ],
    stack: ['Java', 'Spring', 'JPA / Hibernate', 'AngularJS', 'Solution Design'],
    x: 248,
    y: 566,
    radius: 40,
  },
  {
    id: 'exp-fis',
    label: 'FIS Global',
    circleTitle: 'FIS Global',
    circleSub: '2013 — 2015',
    type: 'Experience',
    subtitle: 'Senior Application Developer · Enterprise Portals',
    timeframe: 'Jun 2013 — Jan 2015',
    summary:
      'Built enterprise financial Liferay portal dashboards and Java/Spring/SOAP integrations while mentoring and reviewing distributed teams.',
    sectionLabel: 'Roles & Responsibilities at FIS Global',
    details: [
      'Built Liferay enterprise portal dashboards and backend integrations using Java, Spring, SOAP, Hibernate, and DOJO.',
      'Provided technical guidance, architectural direction, and code reviews for distributed development teams.',
    ],
    stack: ['Java', 'Spring', 'Liferay Portal', 'Hibernate', 'SOAP', 'DOJO'],
    x: 227,
    y: 735,
    radius: 40,
  },
  {
    id: 'exp-inautix',
    label: 'Inautix Technology',
    circleTitle: 'Inautix',
    circleSub: '2011 — 2013',
    type: 'Experience',
    subtitle: 'Software Developer · Portals & Dashboards',
    timeframe: 'Nov 2011 — Jun 2013',
    summary:
      'Designed and built enterprise dashboard applications using Liferay, Java, Spring, Hibernate, SOAP web services, DOJO, and Velocity.',
    sectionLabel: 'Roles & Responsibilities at Inautix',
    details: [
      'Designed and developed enterprise portal and dashboard applications using Liferay, Java, Spring, Hibernate, and SOAP web services.',
      'Built reusable application components with DOJO, Velocity templates, Java, and SQL/HQL.',
      'Translated business requirements into technical designs, sequence diagrams, and actionable implementation tasks.',
    ],
    stack: ['Liferay', 'Java', 'Spring', 'Hibernate', 'DOJO', 'Velocity', 'SQL / HQL'],
    x: 394,
    y: 696,
    radius: 40,
  },
  {
    id: 'exp-igate',
    label: 'IGate Patni Solutions',
    circleTitle: 'IGate Patni',
    circleSub: 'Feb–Oct 2011',
    type: 'Experience',
    subtitle: 'Software Developer · Product Search & REST',
    timeframe: 'Feb 2011 — Oct 2011',
    summary:
      'Built customer-facing product search and inquiry user interfaces cleanly integrated with RESTful backend services.',
    sectionLabel: 'Roles & Responsibilities at IGate Patni',
    details: [
      'Developed product search and inquiry user interfaces integrated with RESTful services.',
      'Focused on responsive query flows, clean UI interactions, and reliable service integration.',
    ],
    stack: ['Java', 'REST Services', 'Product Search UI', 'Web Integration'],
    x: 499,
    y: 809,
    radius: 40,
  },
  {
    id: 'exp-quscient',
    label: 'Quscient Technologies',
    circleTitle: 'Quscient',
    circleSub: '2009 — 2011',
    type: 'Experience',
    subtitle: 'Application Developer · Career Origin',
    timeframe: 'Sept 2009 — Feb 2011',
    summary:
      'Launched software engineering career building customer data platforms, energy forecasting modules, and XML/CSV reporting visualizations.',
    sectionLabel: 'Roles & Responsibilities at Quscient',
    details: [
      'Developed customer data management and energy forecasting application features.',
      'Built XML/CSV data exchange pipelines, reporting visualizations, and core application refactorings.',
    ],
    stack: ['Java', 'Energy Forecasting', 'XML / CSV Exchange', 'Reporting Visualizations'],
    x: 590,
    y: 676,
    radius: 40,
  },

  // RIGHT HEMISPHERE: SKILLS HUB (NEPTUNE) + 4 SKILL CONSTELLATION PLANETS
  {
    id: 'skills-hub',
    label: 'Technical Skills',
    circleTitle: 'Skills',
    circleSub: '20 Core Skills',
    type: 'Skill',
    subtitle: 'Full-Stack · Distributed Systems · AI Agentic Engineering',
    timeframe: '2026 Skill Matrix',
    summary:
      'End-to-end engineering breadth spanning modern React/Next.js frontends, Java & Node microservices, Kafka event streams, cloud infrastructure, and Spring AI / LangGraph systems.',
    sectionLabel: 'Core Skill Matrix',
    details: [
      'AI & Search: Spring AI, AI Agentic Engineering, LangChain/LangGraph, Vector Embedding, RAG, MCP, Elasticsearch.',
      'Frontend & Experimentation: ReactJS, Next.js, React Router SSR, TypeScript, TailwindCSS, Microfrontends, Web Experimentation, AEP.',
      'Backend & APIs: Java, JavaScript, Spring Boot, NodeJS / NestJS / Fastify, Microservices, PostgreSQL / CloudSQL.',
      'Cloud, Streaming & BI: AWS & GCP Cloud, Docker, Kubernetes, Apache Kafka & Streams, Event-Driven Systems, OpenTelemetry, Looker BI.',
    ],
    stack: ['Java', 'TypeScript', 'React / Next.js', 'Spring Boot & AI', 'Kafka', 'AWS & GCP', 'LangGraph', 'Looker BI'],
    x: 1055,
    y: 460,
    radius: 50,
  },
  {
    id: 'skill-ai',
    label: 'AI Agentic & RAG Systems',
    circleTitle: 'AI & Agentic',
    circleSub: 'Spring AI · MCP',
    type: 'Skill',
    subtitle: 'Spring AI · LangChain / LangGraph · RAG · MCP',
    timeframe: 'Active Frontier',
    summary:
      'Building production AI-powered product discovery, semantic retrieval, tool-calling agents, and specification-driven agentic coding workflows.',
    sectionLabel: 'AI Engineering Capabilities',
    details: [
      'Spring AI RAG & LLMs with structured outputs translating natural-language queries into domain filters.',
      'Elasticsearch Vector Store, Vector Embeddings, Tool Calling, and Model Context Protocol (MCP) service integrations.',
      'LangChain / LangGraph orchestration and specification-driven agentic AI development workflows.',
    ],
    stack: ['Spring AI', 'AI Agentic Engineering', 'LangChain / LangGraph', 'Vector Embedding', 'RAG', 'MCP', 'Elasticsearch'],
    x: 1320,
    y: 175,
    radius: 48,
  },
  {
    id: 'skill-frontend',
    label: 'Frontend & Experimentation',
    circleTitle: 'Frontend',
    circleSub: 'React · Next',
    type: 'Skill',
    subtitle: 'ReactJS · Next.js · Microfrontends · AEP',
    timeframe: 'Core Mastery',
    summary:
      'Architecting SSR web portals, Next.js Server Actions, Microfrontends, Server-Driven UI, and enterprise Adobe Experience Platform experimentation.',
    sectionLabel: 'Frontend & Web Capabilities',
    details: [
      'ReactJS, React Router SSR, Next.js (App Router & Server Actions), TypeScript, JavaScript, and TailwindCSS.',
      'Microfrontends, Module Federation, Server-Driven UI, and reusable Figma-aligned design systems.',
      'Web Experimentation & Certified Adobe Experience Platform (AEP) Developer across web and edge.',
    ],
    stack: ['ReactJS', 'Next.js', 'React Router SSR', 'TypeScript', 'TailwindCSS', 'Microfrontend', 'Web Experimentation', 'AEP Developer'],
    x: 1390,
    y: 365,
    radius: 48,
  },
  {
    id: 'skill-backend',
    label: 'Backend & Microservices',
    circleTitle: 'Backend',
    circleSub: 'Java · Node',
    type: 'Skill',
    subtitle: 'Spring Boot · NodeJS / NestJS / Fastify · Databases',
    timeframe: 'Core Mastery',
    summary:
      'High-throughput distributed microservices across Java and Node.js runtimes, edge decision APIs, and domain-driven legacy modernization.',
    sectionLabel: 'Backend & Data Capabilities',
    details: [
      'Java, Spring Boot, NodeJS, NestJS, and Fastify APIs for low-latency experimentation and analytics.',
      'Akamai Edge Functions, Domain-Driven Design (DDD), and Strangler Fig microservices migrations.',
      'PostgreSQL, CloudSQL, MySQL, Elasticsearch, BigQuery, and Apache Druid data integrations.',
    ],
    stack: ['Java', 'Spring Boot', 'NodeJS / NestJS / Fastify', 'Microservices', 'PostgreSQL / CloudSQL', 'Elasticsearch'],
    x: 1390,
    y: 555,
    radius: 48,
  },
  {
    id: 'skill-cloud-events',
    label: 'Cloud, Kafka & BI',
    circleTitle: 'Cloud & Data',
    circleSub: 'AWS · Kafka',
    type: 'Skill',
    subtitle: 'Event-Driven Systems · Observability · Looker BI',
    timeframe: 'Core Mastery',
    summary:
      'Cloud-native deployments on AWS and GCP paired with fault-tolerant Kafka Streams pipelines, OpenTelemetry observability, and Looker BI analytics.',
    sectionLabel: 'Cloud, Streaming & Analytics Capabilities',
    details: [
      'AWS & GCP Cloud (AWS Cloud Practitioner Certified), Docker, Kubernetes, and GitHub Actions CI/CD.',
      'Apache Kafka, Kafka Streams, dead-letter fault tolerance, and real-time Event-Driven Systems.',
      'OpenTelemetry, Prometheus, Grafana, New Relic, and Certified Looker BI / LookML development.',
    ],
    stack: ['AWS & GCP Cloud', 'Docker & Kubernetes', 'Apache Kafka & Streams', 'Event-Driven Systems', 'OpenTelemetry', 'Looker BI'],
    x: 1320,
    y: 745,
    radius: 48,
  },
];

// Clean directed edges connecting Earth -> Experience (all 11 orgs), Roles/Certs, and Skills
export const ONTOLOGY_EDGES: OntologyEdge[] = [
  // Root Earth connections
  { id: 'e-root-exp', source: 'kalidas', target: 'experience-hub', predicate: 'HAS_EXPERIENCE' },
  { id: 'e-root-roles', source: 'kalidas', target: 'roles-responsibilities', predicate: 'OWNS_ROLES' },
  { id: 'e-root-skills', source: 'kalidas', target: 'skills-hub', predicate: 'HAS_SKILLS' },

  // All 11 Company Planets connected directly to Experience Hub
  { id: 'e-exp-comcast', source: 'experience-hub', target: 'exp-comcast', predicate: 'CURRENT_ROLE' },
  { id: 'e-exp-nike', source: 'experience-hub', target: 'exp-nike', predicate: 'LEAD_AT' },
  { id: 'e-exp-walmart', source: 'experience-hub', target: 'exp-walmart', predicate: 'STAFF_AT' },
  { id: 'e-exp-vsp', source: 'experience-hub', target: 'exp-vsp', predicate: 'SENIOR_AT' },
  { id: 'e-exp-nationwide', source: 'experience-hub', target: 'exp-nationwide', predicate: 'SENIOR_AT' },
  { id: 'e-exp-cognizant', source: 'experience-hub', target: 'exp-cognizant', predicate: 'ASSOCIATE_AT' },
  { id: 'e-exp-csc', source: 'experience-hub', target: 'exp-csc', predicate: 'SENIOR_AT' },
  { id: 'e-exp-fis', source: 'experience-hub', target: 'exp-fis', predicate: 'SENIOR_AT' },
  { id: 'e-exp-inautix', source: 'experience-hub', target: 'exp-inautix', predicate: 'DEV_AT' },
  { id: 'e-exp-igate', source: 'experience-hub', target: 'exp-igate', predicate: 'DEV_AT' },
  { id: 'e-exp-quscient', source: 'experience-hub', target: 'exp-quscient', predicate: 'ORIGIN_2009' },

  // Roles & Responsibilities cross-links
  { id: 'e-roles-comcast', source: 'roles-responsibilities', target: 'exp-comcast', predicate: 'SSR_PORTAL' },
  { id: 'e-roles-ai', source: 'roles-responsibilities', target: 'skill-ai', predicate: 'AI_AGENTIC' },

  // Skills links
  { id: 'e-skills-ai', source: 'skills-hub', target: 'skill-ai', predicate: 'AI_RAG' },
  { id: 'e-skills-fe', source: 'skills-hub', target: 'skill-frontend', predicate: 'WEB_EXP' },
  { id: 'e-skills-be', source: 'skills-hub', target: 'skill-backend', predicate: 'SERVICES' },
  { id: 'e-skills-cloud', source: 'skills-hub', target: 'skill-cloud-events', predicate: 'CLOUD_KAFKA' },
];

// Portrait-first mobile constellation layout (620x1260) so planets stay large, readable, and touch-friendly on phones
export const PORTRAIT_VIEW_WIDTH = 620;
export const PORTRAIT_VIEW_HEIGHT = 1260;

export const MOBILE_NODE_LAYOUT: Record<string, { x: number; y: number; radius: number }> = {
  // Center Root: Earth
  kalidas: { x: 310, y: 560, radius: 62 },

  // Right-of-Earth Beacon: Saturn (Roles & Certs)
  'roles-responsibilities': { x: 505, y: 515, radius: 46 },

  // Upper Hemisphere: Skills Constellation
  'skills-hub': { x: 310, y: 325, radius: 46 },
  'skill-ai': { x: 115, y: 250, radius: 42 },
  'skill-frontend': { x: 232, y: 148, radius: 42 },
  'skill-backend': { x: 388, y: 148, radius: 42 },
  'skill-cloud-events': { x: 505, y: 250, radius: 42 },

  // Lower Hemisphere: Experience Hub + All 11 Company Planets in a clean non-crossing starburst
  'experience-hub': { x: 310, y: 920, radius: 48 },
  'exp-comcast': { x: 434, y: 783, radius: 42 },
  'exp-nike': { x: 535, y: 838, radius: 44 },
  'exp-walmart': { x: 483, y: 944, radius: 42 },
  'exp-vsp': { x: 506, y: 1062, radius: 40 },
  'exp-nationwide': { x: 389, y: 1076, radius: 38 },
  'exp-cognizant': { x: 310, y: 1168, radius: 38 },
  'exp-csc': { x: 231, y: 1076, radius: 38 },
  'exp-fis': { x: 114, y: 1062, radius: 38 },
  'exp-inautix': { x: 137, y: 944, radius: 38 },
  'exp-igate': { x: 85, y: 838, radius: 38 },
  'exp-quscient': { x: 186, y: 783, radius: 38 },
};

export type MobileClusterId = 'earth' | 'skills' | 'roles' | 'experience';

export const MOBILE_CLUSTER_CAMERAS: Record<
  MobileClusterId,
  { label: string; x: number; y: number; zoom: number }
> = {
  earth: { label: 'Earth', x: 310, y: 560, zoom: 1.25 },
  experience: { label: 'Experience', x: 310, y: 965, zoom: 1.05 },
  skills: { label: 'Skills', x: 310, y: 255, zoom: 1.1 },
  roles: { label: 'Roles', x: 420, y: 530, zoom: 1.45 },
};

