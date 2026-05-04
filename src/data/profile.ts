import type { Profile } from '@/types';

/**
 * Central configuration file for the portfolio.
 * All UI components read from this object — never hardcode personal data in components.
 * Update your info here and everything updates automatically.
 */
export const profile: Profile = {
  name: 'Nandhakumar G',
  role: 'Senior Software Engineer',
  tagline: 'Backend-strong full-stack engineer — from APIs to polished UIs',
  bio: `I'm a Senior Software Engineer with 5 years of experience, specialising in
building scalable applications and modern software development.

My core strength is backend — designing scalable REST and GraphQL APIs, data modelling
across PostgreSQL and MongoDB, and building reliable server-side systems. I pair that
with hands-on experience in React.js and Next.js, so I can own features end-to-end:
from the database schema all the way to the finished UI.

Across 15+ projects I've worn multiple hats — backend architect, API designer, and
frontend collaborator — always focused on clean code, great performance, and shipping
things that matter.`,
  // ────────────────────────────────────────────────────────────────────────────
  avatar: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Nandhakumar&backgroundColor=6366f1',
  resumeUrl: '#',

  // ── Raw skill groups ──────────────────────────────────────────────────────
  skills: {
    backend: [
      { name: 'Node.js', level: 93 },
      { name: 'TypeScript', level: 92 },
      { name: 'REST APIs', level: 94 },
      { name: 'GraphQL', level: 84 },
      { name: 'Microservices', level: 86 },
    ],
    frontend: [
      { name: 'React.js', level: 87 },
      { name: 'Next.js', level: 84 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 82 },
    ],
    database: [
      { name: 'PostgreSQL', level: 90 },
      { name: 'MongoDB', level: 88 },
      { name: 'Redis', level: 82 },
      { name: 'MySQL', level: 84 },
    ],
    devops: [
      { name: 'Docker', level: 83 },
      { name: 'CI/CD', level: 80 },
      { name: 'AWS', level: 76 },
      { name: 'Git', level: 95 },
    ],
    other: [
      { name: 'System Design', level: 85 },
      { name: 'API Design', level: 90 },
      { name: 'Agile / Scrum', level: 88 },
      { name: 'Code Review', level: 88 },
    ],
  },

  // ── Skill categories — backend-dominant, frontend present ─────────────────
  skillCategories: [
    {
      label: 'Backend',
      icon: '⚙️',
      items: [
        { name: 'Node.js', level: 93 },
        { name: 'TypeScript', level: 92 },
        { name: 'REST APIs', level: 94 },
        { name: 'GraphQL', level: 84 },
        { name: 'Microservices', level: 86 },
      ],
    },
    {
      label: 'Frontend',
      icon: '🎨',
      items: [
        { name: 'React.js', level: 87 },
        { name: 'Next.js', level: 84 },
        { name: 'TypeScript', level: 88 },
        { name: 'Tailwind CSS', level: 82 },
      ],
    },
    {
      label: 'Database',
      icon: '🗄️',
      items: [
        { name: 'PostgreSQL', level: 90 },
        { name: 'MongoDB', level: 88 },
        { name: 'Redis', level: 82 },
        { name: 'MySQL', level: 84 },
      ],
    },
    {
      label: 'DevOps',
      icon: '🚀',
      items: [
        { name: 'Docker', level: 83 },
        { name: 'CI/CD', level: 80 },
        { name: 'AWS', level: 76 },
        { name: 'Git', level: 95 },
      ],
    },
    {
      label: 'Design & Process',
      icon: '💡',
      items: [
        { name: 'System Design', level: 85 },
        { name: 'API Design', level: 90 },
        { name: 'Agile / Scrum', level: 88 },
        { name: 'Code Review', level: 88 },
      ],
    },
  ],

  // ── Work experience ───────────────────────────────────────────────────────
  experience: [
    {
      company: 'Current Organization',
      role: 'Senior Software Engineer',
      duration: '2022 – Present',
      location: 'India',
      highlights: [
        'Architected scalable REST & GraphQL API services (Node.js + TypeScript) handling 50K+ daily requests.',
        'Designed multi-tenant PostgreSQL schema with efficient indexing; built Redis caching layer cutting DB load by 60%.',
        'Led end-to-end development of Next.js-powered web apps — owning backend APIs and the React.js UI layer.',
        'Drove migration from a monolith to microservices, improving independent deployability across teams.',
        'Mentored junior engineers, led code reviews, and established engineering standards across the team.',
      ],
      tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'React.js', 'Next.js', 'Docker'],
    },
    {
      company: 'Previous Organization',
      role: 'Software Engineer',
      duration: '2021 – 2022',
      location: 'India',
      highlights: [
        'Built full-stack e-commerce features: Node.js APIs for products, cart, orders, and Stripe payments.',
        'Developed the React.js storefront and Next.js admin dashboard on top of the APIs.',
        'Optimised slow SQL queries using EXPLAIN ANALYZE, reducing average response time by 45%.',
        'Implemented JWT auth with refresh tokens and role-based access control across all services.',
      ],
      tech: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'React.js', 'Next.js'],
    },
    {
      company: 'First Company',
      role: 'Junior Software Engineer',
      duration: '2019 – 2021',
      location: 'India',
      highlights: [
        'Shipped production full-stack features within the first month, rapidly growing into a core engineering contributor.',
        'Built RESTful APIs in Node.js and the accompanying React.js UIs for internal business tools.',
        'Integrated external services (email, SMS, payment gateways) and handled webhook lifecycles.',
      ],
      tech: ['Node.js', 'JavaScript', 'MySQL', 'React.js'],
    },
  ],

  // ── Projects — backend-centric with React/Next on the frontend side ────────
  projects: [
    {
      name: 'Multi-Tenant API Platform',
      description:
        'Production-grade multi-tenant REST API with row-level PostgreSQL isolation, Redis caching, JWT auth, rate limiting, and an auto-generated OpenAPI 3.0 spec.',
      tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
      github: 'https://github.com',
      featured: true,
    },
    {
      name: 'E-commerce Backend + Next.js Storefront',
      description:
        'Full-stack e-commerce system: Node.js/GraphQL API for products, orders, and Stripe payments, paired with a server-rendered Next.js storefront for SEO performance.',
      tech: ['Node.js', 'GraphQL', 'PostgreSQL', 'Next.js', 'Stripe'],
      github: 'https://github.com',
      demo: '#',
      featured: true,
    },
    {
      name: 'Real-Time Notification Service',
      description:
        'Scalable WebSocket notification microservice with Redis Pub/Sub fan-out, delivery receipts, and a React.js dashboard for monitoring event pipelines.',
      tech: ['Node.js', 'TypeScript', 'Redis', 'Socket.io', 'React.js'],
      github: 'https://github.com',
      featured: true,
    },
    {
      name: 'Inventory Management API',
      description:
        'RESTful inventory service with multi-warehouse stock tracking, barcode support, supplier integration, and automated low-stock alerts via webhooks.',
      tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
      github: 'https://github.com',
      featured: false,
    },
    {
      name: 'HR & Payroll System',
      description:
        'End-to-end HR backend covering employee onboarding, attendance, leave management, and automated monthly payroll processing with audit trails.',
      tech: ['Node.js', 'MySQL', 'TypeScript', 'Next.js', 'Docker'],
      github: 'https://github.com',
      featured: false,
    },
    {
      name: 'IoT Sensor Data Platform',
      description:
        'An ingestion pipeline for industrial IoT sensor data with time-series storage, anomaly detection, and a React dashboard for real-time monitoring.',
      tech: ['Node.js', 'MQTT', 'InfluxDB', 'React.js', 'Docker'],
      github: 'https://github.com',
      featured: false,
    },
  ],

  // ── Social links ──────────────────────────────────────────────────────────
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'nandhakumar@example.com',
  },
};
