export type ProjectCategory =
  | 'All'
  | 'Web Platforms'
  | 'AI-Native'
  | 'Distributed & API';

export interface PortfolioProject {
  id: string;
  index: string;
  tier: 'Principal work' | 'Foundation';
  domainTag: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  stack: string[];
  impactMetric: string;
  summary: string;
  architecture: string;
  challenge: string;
  outcome: string;
  externalUrl?: string;
  externalLabel?: string;
  image?: string;
  featured?: boolean;
  visualTone: string;
}

export interface CapabilityGroup {
  index: string;
  title: string;
  featured?: boolean;
  eyebrow?: string;
  description?: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  yearMarker: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  stack: string[];
  highlights: string[];
}

export interface SkillTrack {
  name: string;
  share: number;
  detail: string;
}

export interface CareerMilestone {
  year: string;
  company: string;
  role: string;
  scope: string;
  intensity: number;
}

export interface WrappedStats {
  edition: string;
  archetype: string;
  archetypeSummary: string;
  quote: string;
  yearsExperience: string;
  companiesServed: string;
  fortune500Count: string;
  educationShort: string;
  coreLanguage: string;
  headlineStatValue: string;
  headlineStatLabel: string;
  skillTracks: SkillTrack[];
  careerMilestones: CareerMilestone[];
}

export interface PortfolioProfile {
  name: string;
  shortBrand: string;
  role: string;
  organization: string;
  location: string;
  buildingSince: string;
  domains: string;
  education: string;
  email: string;
  websiteUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  heroKicker: string;
  heroHeadline: string;
  heroLead: string;
  pointOfViewTitle: string;
  pointOfViewQuote: string;
  pointOfViewBio: string;
  wrapped: WrappedStats;
  projects: PortfolioProject[];
  capabilities: CapabilityGroup[];
  experience: ExperienceItem[];
  principles: {
    index: string;
    title: string;
    detail: string;
  }[];
}

export interface UxAuditItem {
  id: string;
  index: string;
  title: string;
  wcagTag: string;
  diagnosis: string;
  wrappedUpgrade: string;
  userBenefit: string;
  beforeLabel: string;
  beforeExample: string[];
  afterLabel: string;
  afterExample: {
    kicker: string;
    headline: string;
    metric: string;
    detail: string;
  };
}

export const HERO_ARTWORK = '/src/assets/images/wrapped_hero_sculptural_1797230916618.jpg';

export const DEFAULT_PORTFOLIO_DATA: PortfolioProfile = {
  name: 'Kalidas Kanniappan',
  shortBrand: 'Kalidas K.',
  role: 'Lead Software Engineer',
  organization: 'Comcast · Ex-Nike & Walmart',
  location: '',
  buildingSince: '2009',
  domains: 'Retail · E-Commerce · Telecom · FinTech',
  education: 'B.E. Computer Science · Anna University',
  email: 'kalidas.k21@gmail.com',
  websiteUrl: '',
  linkedinUrl: '',
  githubUrl: '',
  heroKicker: 'Build Wrapped · 2026 Edition',
  heroHeadline: 'Scalable Distributed Systems & Modern Web Platforms.',
  heroLead:
    'Lead Software Engineer with 16+ years designing cloud-native platforms, enterprise experimentation, Kafka data systems, React/Next.js web portals, and AI-powered applications.',
  pointOfViewTitle: 'Complexity should become leverage.',
  pointOfViewQuote:
    '“Designing resilient distributed platforms, experimentation systems, and AI-native workflows that empower teams to move faster.”',
  pointOfViewBio:
    'Across Comcast Business, Nike, Walmart, VSP Insurance, and FIS Global, I specialize in Java Spring Boot, React, Next.js, Kafka, Microfrontends, and Spring AI / MCP engineering.',
  wrapped: {
    edition: '2026',
    archetype: 'Distributed Systems & AI Lead',
    archetypeSummary:
      'Bridges React/Next.js web portals, enterprise experimentation, Kafka event pipelines, and Spring AI / MCP conversational discovery at global scale.',
    quote:
      '16+ years driving technical modernization, experimentation, and AI-powered platforms across retail, telecom, and finance.',
    yearsExperience: '16+',
    companiesServed: '11',
    fortune500Count: '3',
    educationShort: 'B.E. CS',
    coreLanguage: 'Java & TypeScript',
    headlineStatValue: '16+ Years · 11 Organizations',
    headlineStatLabel:
      'Comcast Business, NIKE Inc., Walmart Inc., VSP Insurance, Nationwide & FIS Global · AWS, AEP & Looker Certified.',
    skillTracks: [
      {
        name: 'Frontend, SSR & Experimentation',
        share: 30,
        detail: 'React, React Router SSR, Next.js Server Actions, TypeScript, Microfrontends, AEP & Akamai Edge',
      },
      {
        name: 'Backend & Distributed Microservices',
        share: 27,
        detail: 'Java, Spring Boot, NodeJS / NestJS / Fastify, DDD, Strangler Fig & PostgreSQL / CloudSQL',
      },
      {
        name: 'AI Agentic, Spring AI & Search',
        share: 23,
        detail: 'Spring AI RAG, LangChain/LangGraph, Elasticsearch Vector Store, Tool Calling & MCP',
      },
      {
        name: 'Cloud, Apache Kafka & Looker BI',
        share: 20,
        detail: 'AWS & GCP, Docker/Kubernetes, Kafka Streams, BigQuery, Apache Druid, OpenTelemetry & LookML',
      },
    ],
    careerMilestones: [
      {
        year: '2009',
        company: 'Quscient',
        role: 'Application Developer',
        scope: 'Customer data & energy forecasting',
        intensity: 1,
      },
      {
        year: '2011',
        company: 'Inautix / IGate',
        role: 'Software Developer',
        scope: 'Liferay, Spring, Hibernate, SOAP & REST',
        intensity: 1,
      },
      {
        year: '2013',
        company: 'FIS Global',
        role: 'Senior App Developer',
        scope: 'Enterprise portal dashboards & offshore guidance',
        intensity: 2,
      },
      {
        year: '2015',
        company: 'CSC / Cognizant',
        role: 'Senior Engineer',
        scope: 'Java/Spring/JPA-Hibernate & AngularJS',
        intensity: 2,
      },
      {
        year: '2017',
        company: 'Nationwide',
        role: 'Senior Developer',
        scope: 'Spring Boot microservices & React apps',
        intensity: 3,
      },
      {
        year: '2017',
        company: 'VSP Insurance',
        role: 'Senior SWE',
        scope: 'Strangler Fig & DDD SOAP-to-microservices',
        intensity: 3,
      },
      {
        year: '2019',
        company: 'Walmart Inc.',
        role: 'Staff SWE',
        scope: 'Kafka Streams, BigQuery, Druid, React & LookML',
        intensity: 4,
      },
      {
        year: '2022',
        company: 'NIKE Inc.',
        role: 'Lead SWE',
        scope: 'Experimentation, Next.js Actions, Spring AI & MCP',
        intensity: 4,
      },
      {
        year: '2026',
        company: 'Comcast',
        role: 'Frontend Engineer',
        scope: 'Comcast Business React Router SSR & Spec-Driven AI',
        intensity: 4,
      },
    ],
  },
  projects: [
    {
      id: 'comcast-business-portal',
      index: '01',
      tier: 'Principal work',
      domainTag: 'Telecom · Current',
      title: 'Comcast Business Web Portal',
      subtitle: 'React Router SSR, TypeScript & Agentic AI Workflows',
      category: 'Web Platforms',
      year: 'Jul 2026 — Present',
      stack: ['React', 'React Router SSR', 'TypeScript', 'Telemetry', 'Figma', 'Spec-Driven AI'],
      impactMetric: 'Dynamic SSR business web portal',
      summary:
        'Designing and building the Comcast Business web portal with React, React Router Server-Side Rendering (SSR), structured frontend API service layers, auth/authorization, and telemetry.',
      architecture:
        'Reusable TypeScript component architecture with React Router SSR, separated service integration layer, security controls, and Figma design fidelity.',
      challenge:
        'Delivering dynamic server-rendered business workflows with clean backend separation, strict auth, and consistent telemetry.',
      outcome:
        'Shipping maintainable SSR portal features accelerated by specification-driven development and agentic AI coding workflows.',
      image: '/src/assets/images/project_mcp_protocol_1797230920042.jpg',
      featured: true,
      visualTone: 'from-[#11151b] to-[#0a0a0d]',
    },
    {
      id: 'nike-experimentation-platform',
      index: '02',
      tier: 'Principal work',
      domainTag: 'Global commerce',
      title: 'Nike Experimentation & Product Wall',
      subtitle: 'Client/Edge/Server Experimentation & Next.js Server Actions',
      category: 'Web Platforms',
      year: 'Oct 2022 — Jul 2026',
      stack: ['Next.js Server Actions', 'Microfrontends', 'Module Federation', 'Spring Boot', 'Fastify / NestJS', 'Akamai Edge', 'Kafka'],
      impactMetric: 'Product Wall, PDP, Cart & Checkout at scale',
      summary:
        'Architected Nike’s enterprise A/B & multivariate experimentation platform across Nike.com and mobile, built the stakeholder admin portal, and modernized Product Wall from GraphQL to Next.js Server Actions.',
      architecture:
        'Microfrontends, Server-Driven UI, Module Federation, Java/Spring Boot, Fastify, NestJS, Akamai Edge Functions, Kafka analytics, and New Relic observability.',
      challenge:
        'Supporting real-time audience decisions and experiments across web, edge, and mobile without slowing down product wall releases.',
      outcome:
        'Enabled cross-team experimentation and simplified Product Wall architecture while reducing technical debt.',
      externalUrl: 'https://nike.com',
      externalLabel: 'nike.com',
      image: '/src/assets/images/project_recorder_audio_1797230919587.jpg',
      visualTone: 'from-[#151519] to-[#0a0a0d]',
    },
    {
      id: 'nike-ai-product-discovery',
      index: '03',
      tier: 'Principal work',
      domainTag: 'AI & Conversational Search',
      title: 'AI-Powered Product Discovery & RAG',
      subtitle: 'Spring AI, Elasticsearch Vector Store, Tool Calling & MCP',
      category: 'AI-Native',
      year: '2024 — 2026',
      stack: ['Spring AI', 'LLMs', 'RAG', 'Elasticsearch Vector Store', 'Tool Calling', 'MCP'],
      impactMetric: 'Natural-language semantic product retrieval',
      summary:
        'Led development of an AI product discovery MVP translating natural-language queries into structured product attributes and conversational semantic retrieval using Spring AI RAG and MCP.',
      architecture:
        'Spring AI structured outputs, Elasticsearch Vector Store embeddings, Tool Calling, and Model Context Protocol (MCP) bridges to Nike services.',
      challenge:
        'Translating ambiguous shopper language into accurate catalog filters and grounded product recommendations.',
      outcome:
        'Delivered conversational semantic retrieval seamlessly integrated with existing enterprise commerce APIs.',
      image: '/src/assets/images/project_rag_architecture_1797230919923.jpg',
      visualTone: 'from-[#1a1510] to-[#0c0c10]',
    },
    {
      id: 'walmart-kafka-analytics',
      index: '04',
      tier: 'Principal work',
      domainTag: 'Streaming Data & BI',
      title: 'Walmart Data Lake & Supplier Analytics',
      subtitle: 'Kafka Streams, BigQuery, Druid, React & Looker BI',
      category: 'Distributed & API',
      year: 'Mar 2019 — Oct 2022',
      stack: ['Java', 'Spring Boot', 'Kafka Streams', 'React', 'TypeScript', 'BigQuery', 'Apache Druid', 'LookML'],
      impactMetric: 'Distribution centers to supplier BI at scale',
      summary:
        'Built fault-tolerant Kafka & Kafka Streams pipelines from distributed MySQL distribution centers into Walmart’s data lake, plus supplier-facing Report Builder and Shopper Behavior React apps.',
      architecture:
        'Spring Boot + Kafka Streams with retry & dead-letter recovery, Prometheus/Grafana/JMX monitoring, REST APIs over BigQuery/Druid, and LookML semantic models.',
      challenge:
        'Streaming high-volume operational store data reliably while empowering suppliers with fast self-service analytics.',
      outcome:
        'Improved delivery resilience and powered supplier channel, shopper behavior, and inventory insights.',
      externalUrl: 'https://walmart.com',
      externalLabel: 'walmart.com',
      image: '/src/assets/images/project_locallm_compute_1797230921492.jpg',
      visualTone: 'from-[#171310] to-[#0a0a0d]',
    },
  ],
  capabilities: [
    {
      index: '01',
      title: 'AI Agentic & Search',
      featured: true,
      eyebrow: 'Current frontier · 01 / 04',
      description:
        'Production Spring AI, RAG, LangChain/LangGraph, Elasticsearch Vector Store, Tool Calling, MCP, and specification-driven agentic coding workflows.',
      skills: ['Spring AI', 'AI Agentic Engineering', 'LangChain / LangGraph', 'Vector Embedding & RAG', 'MCP', 'Elasticsearch'],
    },
    {
      index: '02',
      title: 'Frontend & Experimentation',
      skills: ['ReactJS', 'Next.js', 'React Router SSR', 'TypeScript', 'TailwindCSS', 'Microfrontend', 'Web Experimentation', 'AEP Developer'],
    },
    {
      index: '03',
      title: 'Backend & Microservices',
      skills: ['Java', 'JavaScript', 'Spring Boot', 'NodeJS / NestJS / Fastify', 'Microservices', 'PostgreSQL / CloudSQL'],
    },
    {
      index: '04',
      title: 'Cloud, Streaming & BI',
      skills: ['AWS & GCP Cloud', 'Docker & Kubernetes', 'Apache Kafka & Streams', 'Event-Driven Systems', 'OpenTelemetry', 'Looker BI'],
    },
  ],
  experience: [],
  principles: [
    {
      index: '01.',
      title: 'AWS Cloud Practitioner',
      detail: 'Certified Feb 2025 — Feb 2026 · Cloud-native architecture across AWS & GCP.',
    },
    {
      index: '02.',
      title: 'Adobe Experience Platform Expert',
      detail: 'Certified Jan 2025 · Enterprise web & edge experimentation and personalization.',
    },
    {
      index: '03.',
      title: 'Certified Looker Developer',
      detail: 'Certified Jun 2022 · LookML semantic modeling and self-service BI analytics.',
    },
  ],
};

export const UX_AUDIT_ITEMS: UxAuditItem[] = [];
