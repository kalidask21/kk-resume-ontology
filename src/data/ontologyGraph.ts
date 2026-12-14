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
    label: 'Root · Intro',
    dotClass: 'bg-[#B45309] dark:bg-[#F5B82E]',
    textAccentClass: 'text-[#B45309] dark:text-[#F5B82E]',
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

// 12 spacious celestial nodes arranged in a symmetric Milky Way constellation (1360x740)
export const ONTOLOGY_NODES: OntologyNode[] = [
  // CENTER ROOT NODE: INTRO & SUMMARY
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
      '16+ years across 11 organizations including Comcast, Nike, Walmart, VSP Insurance, Nationwide, and FIS Global.',
      'Core focus: Distributed systems, Web Experimentation, Microfrontends, Event-Driven Kafka pipelines, and AI-powered applications.',
      'Education: B.E. in Computer Science, Anna University (2005–2009).',
      'Certified: AWS Cloud Practitioner (2025–2026) · Adobe Experience Platform Expert (2025) · Certified Looker Developer (2022).',
    ],
    stack: ['Java / Spring Boot', 'React / Next.js', 'TypeScript', 'Apache Kafka', 'Spring AI / MCP', 'AWS & GCP'],
    x: 680,
    y: 370,
    radius: 68,
  },

  // TOP BEACON: ROLES, RESPONSIBILITIES & CERTIFICATIONS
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
    x: 680,
    y: 126,
    radius: 54,
  },

  // LEFT HEMISPHERE: EXPERIENCE HUB + 4 CAREER STARS
  {
    id: 'experience-hub',
    label: 'Employment History',
    circleTitle: 'Experience',
    circleSub: '11 Orgs · 16+ Yrs',
    type: 'Experience',
    subtitle: 'Comcast → Nike → Walmart → VSP → Nationwide → FIS',
    timeframe: 'Sept 2009 — Present',
    summary:
      'Sixteen years of engineering progression across telecom, global sportswear, retail data platforms, insurance modernization, and enterprise banking.',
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
    x: 425,
    y: 370,
    radius: 52,
  },
  {
    id: 'exp-comcast',
    label: 'Comcast Business',
    circleTitle: 'Comcast',
    circleSub: 'Jul 2026–Now',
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
    x: 195,
    y: 132,
    radius: 50,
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
    externalUrl: 'https://nike.com',
    externalLabel: 'nike.com',
    x: 145,
    y: 296,
    radius: 54,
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
    externalUrl: 'https://walmart.com',
    externalLabel: 'walmart.com',
    x: 150,
    y: 464,
    radius: 50,
  },
  {
    id: 'exp-earlier',
    label: 'Insurance & Enterprise Arc',
    circleTitle: 'VSP · FIS',
    circleSub: '2009 — 2019',
    type: 'Experience',
    subtitle: 'VSP · Nationwide · Cognizant · CSC · FIS · Inautix · IGate · Quscient',
    timeframe: 'Sept 2009 — Mar 2019',
    summary:
      'Ten years leading monolithic SOAP-to-microservices modernization in enterprise insurance and building large-scale financial and banking portals.',
    sectionLabel: 'Roles & Responsibilities (2009–2019)',
    details: [
      'VSP Insurance (2017–2019): Modernized legacy SOAP monoliths into Spring Boot microservices using Strangler Fig pattern and Domain-Driven Design (DDD).',
      'Nationwide Insurance (2017): Developed Spring Boot microservices, REST APIs, and React applications.',
      'Cognizant (2016–2017) & CSC Corp (2015–2016): Built Java/Spring/JPA-Hibernate services and AngularJS modules.',
      'FIS Global (2013–2015) & Inautix (2011–2013): Built Liferay enterprise portals, Spring/Hibernate/SOAP services, DOJO, Velocity, and sequence diagrams.',
      'IGate Patni (2011) & Quscient (2009–2011): Product search UIs, REST services, energy forecasting, and XML/CSV visualizations.',
    ],
    stack: ['Java', 'Spring Boot', 'Strangler Fig', 'DDD', 'JPA / Hibernate', 'React', 'AngularJS', 'Liferay', 'SQL / HQL'],
    x: 215,
    y: 620,
    radius: 47,
  },

  // RIGHT HEMISPHERE: SKILLS HUB + 4 SKILL CONSTELLATION STARS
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
    x: 935,
    y: 370,
    radius: 52,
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
    x: 1160,
    y: 132,
    radius: 50,
  },
  {
    id: 'skill-frontend',
    label: 'Frontend & Experimentation',
    circleTitle: 'Frontend',
    circleSub: 'React · Next · SSR',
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
    x: 1210,
    y: 296,
    radius: 50,
  },
  {
    id: 'skill-backend',
    label: 'Backend & Microservices',
    circleTitle: 'Backend',
    circleSub: 'Java · Node · SQL',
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
    x: 1205,
    y: 464,
    radius: 50,
  },
  {
    id: 'skill-cloud-events',
    label: 'Cloud, Kafka & BI',
    circleTitle: 'Cloud & Data',
    circleSub: 'AWS · GCP · Kafka',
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
    x: 1145,
    y: 620,
    radius: 50,
  },
];

// Clean directed edges connecting Intro -> Experience, Roles/Certs, and Skills
export const ONTOLOGY_EDGES: OntologyEdge[] = [
  // Root Intro connections
  { id: 'e-root-exp', source: 'kalidas', target: 'experience-hub', predicate: 'HAS_EXPERIENCE' },
  { id: 'e-root-roles', source: 'kalidas', target: 'roles-responsibilities', predicate: 'OWNS_ROLES' },
  { id: 'e-root-skills', source: 'kalidas', target: 'skills-hub', predicate: 'HAS_SKILLS' },

  // Experience links
  { id: 'e-exp-comcast', source: 'experience-hub', target: 'exp-comcast', predicate: 'CURRENT_ROLE' },
  { id: 'e-exp-nike', source: 'experience-hub', target: 'exp-nike', predicate: 'LEAD_AT' },
  { id: 'e-exp-walmart', source: 'experience-hub', target: 'exp-walmart', predicate: 'STAFF_AT' },
  { id: 'e-exp-earlier', source: 'experience-hub', target: 'exp-earlier', predicate: 'FOUNDATIONS' },

  // Roles & Responsibilities cross-links
  { id: 'e-roles-comcast', source: 'roles-responsibilities', target: 'exp-comcast', predicate: 'SSR_PORTAL' },
  { id: 'e-roles-ai', source: 'roles-responsibilities', target: 'skill-ai', predicate: 'AI_AGENTIC' },

  // Skills links
  { id: 'e-skills-ai', source: 'skills-hub', target: 'skill-ai', predicate: 'AI_RAG' },
  { id: 'e-skills-fe', source: 'skills-hub', target: 'skill-frontend', predicate: 'WEB_EXP' },
  { id: 'e-skills-be', source: 'skills-hub', target: 'skill-backend', predicate: 'SERVICES' },
  { id: 'e-skills-cloud', source: 'skills-hub', target: 'skill-cloud-events', predicate: 'CLOUD_KAFKA' },
];
