import type { Profile } from '@/types';

/**
 * Central configuration file for the portfolio.
 * All UI components read from this object — never hardcode personal data in components.
 * Update your info here and everything updates automatically.
 */
export const profile: Profile = {
  name: 'Nandhakumar G',
  role: 'Senior Full Stack Engineer',
  tagline: 'Building scalable distributed systems — Kafka · Redis · Node.js · React · AWS',
  bio: `I'm a Senior Full Stack Engineer with 5 years of experience building scalable, high-performance distributed systems. My work spans microservices, event-driven architectures, and cloud-native platforms across the full stack.

On the backend, I architect Node.js/TypeScript services with Kafka for event streaming, Redis for caching and pub-sub, PostgreSQL for relational data, and Docker/AWS for deployment. I've built EV charging infrastructure using OCPP/OCPI protocols, integrated Stripe Connect for marketplace payments, and delivered real-time systems with WebSockets at scale.

On the frontend, I build performant UIs with React.js and Next.js — owning features from database schema to polished user interface. I apply Domain-Driven Design and clean architecture principles so systems stay maintainable as they grow.

I care deeply about engineering quality: measurable performance, robust observability, and teams that ship confidently.`,
  // ─────────────────────────────────────────────────────────────────────────
  avatar: 'https://api.dicebear.com/9.x/lorelei/svg?seed=Nandhakumar&backgroundColor=6366f1&baseColor=f9c9b6&earringsProbability=0&glassesProbability=30',
  resumeUrl: '#',

  // ── Raw skill groups ───────────────────────────────────────────────────────
  skills: {
    frontend: [
      { name: 'React.js', level: 88 },
      { name: 'Next.js', level: 85 },
      { name: 'TypeScript', level: 92 },
      { name: 'Redux', level: 82 },
      { name: 'TailwindCSS', level: 84 },
    ],
    backend: [
      { name: 'Node.js', level: 94 },
      { name: 'NestJS', level: 88 },
      { name: 'Express.js', level: 92 },
      { name: 'Python / Django', level: 75 },
      { name: 'REST APIs', level: 95 },
      { name: 'GraphQL', level: 82 },
    ],
    database: [
      { name: 'PostgreSQL', level: 91 },
      { name: 'MongoDB', level: 86 },
      { name: 'MySQL', level: 82 },
      { name: 'Redis', level: 88 },
    ],
    messaging: [
      { name: 'Apache Kafka', level: 86 },
      { name: 'Redis Pub/Sub', level: 85 },
      { name: 'RabbitMQ', level: 78 },
      { name: 'WebSockets', level: 84 },
    ],
    cloud: [
      { name: 'AWS', level: 80 },
      { name: 'Docker', level: 85 },
      { name: 'GitHub Actions', level: 82 },
      { name: 'Jenkins', level: 76 },
    ],
    testing: [
      { name: 'Jest', level: 85 },
      { name: 'Supertest', level: 82 },
      { name: 'Cypress', level: 74 },
    ],
    architecture: [
      { name: 'Microservices', level: 88 },
      { name: 'Event-Driven Architecture', level: 86 },
      { name: 'Domain-Driven Design', level: 82 },
      { name: 'System Design', level: 87 },
    ],
    security: [
      { name: 'OAuth2 / JWT', level: 88 },
      { name: 'OCPP / OCPI', level: 80 },
      { name: 'Stripe Connect', level: 82 },
      { name: 'Firebase Auth', level: 78 },
    ],
  },

  // ── Skill categories — tabbed UI ──────────────────────────────────────────
  skillCategories: [
    {
      label: 'Backend',
      icon: '⚙️',
      items: [
        { name: 'Node.js', level: 94 },
        { name: 'NestJS', level: 88 },
        { name: 'Express.js', level: 92 },
        { name: 'TypeScript', level: 92 },
        { name: 'Python / Django', level: 75 },
        { name: 'REST APIs', level: 95 },
      ],
    },
    {
      label: 'Frontend',
      icon: '🎨',
      items: [
        { name: 'React.js', level: 88 },
        { name: 'Next.js', level: 85 },
        { name: 'TypeScript', level: 92 },
        { name: 'Redux', level: 82 },
        { name: 'TailwindCSS', level: 84 },
      ],
    },
    {
      label: 'Databases',
      icon: '🗄️',
      items: [
        { name: 'PostgreSQL', level: 91 },
        { name: 'MongoDB', level: 86 },
        { name: 'MySQL', level: 82 },
        { name: 'Redis', level: 88 },
      ],
    },
    {
      label: 'Messaging',
      icon: '📨',
      items: [
        { name: 'Apache Kafka', level: 86 },
        { name: 'Redis Pub/Sub', level: 85 },
        { name: 'RabbitMQ', level: 78 },
        { name: 'WebSockets', level: 84 },
      ],
    },
    {
      label: 'Cloud & DevOps',
      icon: '☁️',
      items: [
        { name: 'AWS', level: 80 },
        { name: 'Docker', level: 85 },
        { name: 'GitHub Actions', level: 82 },
        { name: 'Jenkins', level: 76 },
      ],
    },
    {
      label: 'Testing',
      icon: '🧪',
      items: [
        { name: 'Jest', level: 85 },
        { name: 'Supertest', level: 82 },
        { name: 'Cypress', level: 74 },
      ],
    },
    {
      label: 'Architecture',
      icon: '🏗️',
      items: [
        { name: 'Microservices', level: 88 },
        { name: 'Event-Driven Architecture', level: 86 },
        { name: 'Domain-Driven Design', level: 82 },
        { name: 'System Design', level: 87 },
      ],
    },
    {
      label: 'Security',
      icon: '🔐',
      items: [
        { name: 'OAuth2 / JWT', level: 88 },
        { name: 'OCPP / OCPI', level: 80 },
        { name: 'Stripe Connect', level: 82 },
        { name: 'Firebase Auth', level: 78 },
      ],
    },
  ],

  // ── Work experience ────────────────────────────────────────────────────────
  experience: [
    {
      company: 'EV Infrastructure Company',
      role: 'Senior Full Stack Engineer',
      duration: '2023 – Present',
      location: 'Chennai, India',
      highlights: [
        'Architected a multi-tenant EV Charging Platform supporting OCPP 1.6/2.0 and OCPI 2.2 protocols, serving 500+ charge points across 3 countries.',
        'Built Kafka-based event streaming pipeline handling 100K+ daily charging session events with guaranteed at-least-once delivery and dead-letter queues.',
        'Designed Redis-backed real-time availability broadcast using WebSockets, reducing charger status staleness from 30s to under 500ms.',
        'Integrated Stripe Connect for marketplace payments between CPOs and MSPs, supporting split transactions and automated payouts.',
        'Led migration from monolith to domain-driven microservices (NestJS), cutting deployment risk and enabling independent team delivery.',
        'Mentored 3 junior engineers and established TypeScript/testing standards that cut production incidents by 40%.',
      ],
      tech: ['Node.js', 'NestJS', 'TypeScript', 'Kafka', 'Redis', 'PostgreSQL', 'OCPP', 'Stripe Connect', 'AWS', 'Docker'],
    },
    {
      company: 'SaaS Product Company',
      role: 'Full Stack Engineer',
      duration: '2021 – 2023',
      location: 'Chennai, India',
      highlights: [
        'Built a Salon Management Platform end-to-end: NestJS microservices for bookings, inventory, staff scheduling, and Stripe payment flows.',
        'Delivered a React/Next.js booking portal with real-time slot availability via WebSocket updates and an admin dashboard for franchise managers.',
        'Designed multi-tenant PostgreSQL schema with row-level security; Redis caching layer cut average API response time by 55%.',
        'Implemented Twilio SMS/WhatsApp appointment reminders with delivery-status webhook processing.',
        'Built a Compliance Application for regulatory document management: versioned storage, approval workflows, audit logging, and RBAC with OAuth2/JWT.',
      ],
      tech: ['Node.js', 'NestJS', 'TypeScript', 'React.js', 'Next.js', 'PostgreSQL', 'Redis', 'Stripe', 'Twilio', 'Docker'],
    },
    {
      company: 'Digital Agency',
      role: 'Junior Software Engineer',
      duration: '2019 – 2021',
      location: 'Chennai, India',
      highlights: [
        'Shipped production full-stack features within the first month, rapidly becoming a core engineering contributor.',
        'Built RESTful Node.js APIs and React.js UIs for internal business tools and client projects.',
        'Integrated Firebase Auth, payment gateways, and third-party APIs; handled webhook lifecycle management.',
        'Optimised slow SQL queries using EXPLAIN ANALYZE, reducing average response time by 45%.',
      ],
      tech: ['Node.js', 'Express.js', 'JavaScript', 'React.js', 'MySQL', 'Firebase', 'MongoDB'],
    },
  ],

  // ── Projects ───────────────────────────────────────────────────────────────
  projects: [
    {
      name: 'EV Charging Platform',
      description:
        'Enterprise-grade EV charging infrastructure platform supporting OCPP 1.6/2.0 and OCPI 2.2 protocols. Features Kafka event streaming for session lifecycle, real-time charger availability via WebSockets, Stripe Connect marketplace payments, and a React dashboard for network operators. Handles 500+ charge points and 100K+ daily events.',
      tech: ['NestJS', 'TypeScript', 'Kafka', 'Redis', 'PostgreSQL', 'OCPP', 'Stripe Connect', 'AWS'],
      github: 'https://github.com/Nandhakumar36',
      featured: true,
    },
    {
      name: 'Salon Management Platform',
      description:
        'Multi-tenant SaaS platform for salon franchise management. NestJS microservices handle bookings, staff scheduling, inventory, and Stripe payments. Next.js customer portal with real-time slot availability, Twilio appointment reminders, and a franchise admin dashboard. Redis caching reduced API latency by 55%.',
      tech: ['NestJS', 'TypeScript', 'React.js', 'Next.js', 'PostgreSQL', 'Redis', 'Stripe', 'Twilio'],
      github: 'https://github.com/Nandhakumar36',
      demo: '#',
      featured: true,
    },
    {
      name: 'Compliance Management Application',
      description:
        'Regulatory compliance platform for document lifecycle management. Features versioned document storage, multi-step approval workflows, full audit trails, and role-based access control using OAuth2/JWT. Built for financial and healthcare sectors with strict data governance requirements.',
      tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'React.js', 'OAuth2', 'JWT', 'AWS S3', 'Docker'],
      github: 'https://github.com/Nandhakumar36',
      featured: true,
    },
    {
      name: 'Real-Time Notification Service',
      description:
        'Scalable WebSocket notification microservice with Redis Pub/Sub fan-out, delivery receipts, and a React.js dashboard for monitoring event pipelines. Supports 10K+ concurrent connections with horizontal scaling.',
      tech: ['Node.js', 'TypeScript', 'Redis', 'Socket.io', 'React.js', 'Docker'],
      github: 'https://github.com/Nandhakumar36',
      featured: false,
    },
    {
      name: 'Multi-Tenant API Platform',
      description:
        'Production-grade multi-tenant REST API with row-level PostgreSQL isolation, Redis caching, JWT auth, rate limiting, and auto-generated OpenAPI 3.0 spec. Handles 50K+ daily requests with p99 latency under 120ms.',
      tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
      github: 'https://github.com/Nandhakumar36',
      featured: false,
    },
    {
      name: 'IoT Sensor Data Platform',
      description:
        'Ingestion pipeline for industrial IoT sensor data with time-series storage, anomaly detection, and a React dashboard for real-time monitoring. Processes 500K+ data points per hour.',
      tech: ['Node.js', 'MQTT', 'InfluxDB', 'React.js', 'Docker'],
      github: 'https://github.com/Nandhakumar36',
      featured: false,
    },
  ],

  // ── Social links ───────────────────────────────────────────────────────────
  socials: {
    github: 'https://github.com/Nandhakumar36',
    linkedin: 'https://www.linkedin.com/in/nandhakumar-g-b37a60209/',
    email: 'ibnandha@gmail.com',
  },
};
