import type { Project } from '../types';

export const projectFilters = [
  'All',
  'Next.js',
  'TypeScript',
  'Go',
  'Rust',
  'Python',
  'Docker',
  'GCP',
  'Security',
  'Supabase',
];

export const projects: Project[] = [
  {
    id: 'secure-supply-chain-inventory',
    title: 'Secure Supply Chain Inventory',
    summary:
      'An audit-ready inventory system built to protect sensitive stock data with role-based access and a complete change history.',
    role: 'Security-focused full-stack project',
    year: '2026',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'RBAC', 'Security', 'Docker', 'CI/CD'],
    highlights: [
      'Role-based access control for sensitive inventory data',
      'Audit trail logging every change to stock records',
      'Trivy and Gitleaks scans in a multi-stage build pipeline',
    ],
    accent: '#8b6cff',
  },
  {
    id: 'chatserver',
    title: 'ChatServer',
    summary:
      'A small TCP chat server in Go with rooms, TLS, token auth, rate limiting and a live web dashboard.',
    role: 'Go systems project',
    tags: ['Go', 'Networking', 'Concurrency', 'TLS', 'Security', 'Docker'],
    highlights: [
      'Line-based framing, rooms, broadcast and bounded per-room history',
      'Token auth, per-client rate limits and input validation',
      'HTTP sidecar with health checks, metrics and an SSE dashboard',
    ],
    repoUrl: 'https://github.com/sdm06/chatserver',
    accent: '#f59e0b',
  },
  {
    id: 'netlens',
    title: 'NetLens',
    summary:
      'A Rust packet lens that turns PCAP captures and live traffic into flows, detection rules and an interactive topology graph.',
    role: 'Network analysis tool',
    tags: ['Rust', 'PCAP', 'Flow Analysis', 'Detection Rules', 'egui'],
    highlights: [
      'Reads PCAP/PCAPNG and sniffs live interfaces with elevated rights',
      'Flags port scans, SYN floods, suspicious DNS and volume spikes',
      'Force-directed topology view with filters and JSON reports',
    ],
    repoUrl: 'https://github.com/sdm06/netlens',
    accent: '#f472b6',
  },
  {
    id: 'password-manager',
    title: 'pm — Password Manager',
    summary:
      'A local-first password manager in Rust with one encrypted vault shared by a terminal CLI and a desktop GUI, plus importers for the exports people actually have.',
    role: 'Rust security tool',
    year: '2026',
    tags: ['Rust', 'Security', 'Cryptography', 'CLI', 'GUI', 'Argon2id'],
    highlights: [
      'Argon2id key derivation and XChaCha20-Poly1305 authenticated encryption',
      'Shared vault, generator and clipboard logic behind both CLI and GUI',
      'Imports from Bitwarden, LastPass, KeePass, 1Password, Chrome and pass',
    ],
    repoUrl: 'https://github.com/sdm06/password-manager',
    accent: '#e0af68',
  },
  {
    id: 'quizloop',
    title: 'QuizLoop',
    summary:
      'The full-stack quiz and performance platform I worked on during my internship, with recurring quizzes, team analytics and real-time updates.',
    role: 'Intern Full-Stack Developer',
    year: '2026',
    tags: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Socket.IO'],
    highlights: [
      'Next.js 16 frontend with App Router, shadcn/ui and Tailwind v4',
      'NestJS 11 API with TypeORM, Postgres, Redis and Socket.IO',
      'pnpm workspaces and Turborepo with one root lockfile',
    ],
    repoUrl: 'https://github.com/sdm06/quizloop',
    accent: '#60a5fa',
  },
  {
    id: 'web-app-template',
    title: 'SaaS Web App Template',
    summary:
      'A production-ready SaaS foundation with Next.js 16, Supabase auth, Stripe billing and row-level security, plus a typed demo mode that runs without any keys.',
    role: 'Full-stack starter kit',
    year: '2026',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Stripe', 'Tailwind CSS', 'Security'],
    highlights: [
      'Supabase Auth with OAuth, password reset and cookie session refresh',
      'Stripe Checkout, billing portal and verified idempotent webhooks',
      'RLS migrations, strict TypeScript, Zod, Vitest and Playwright CI',
    ],
    repoUrl: 'https://github.com/sdm06/web-app-template',
    demoUrl: 'https://web-app-template-delta.vercel.app/',
    accent: '#9ece6a',
  },
  {
    id: 'city-traffic-analytics',
    title: 'City Traffic Analytics',
    summary:
      'A GCP streaming pipeline for simulated vehicle sensor events, from Pub/Sub and Dataflow to BigQuery dashboards.',
    role: 'Data engineering project',
    tags: ['Python', 'Apache Beam', 'Dataflow', 'Pub/Sub', 'BigQuery', 'GCP', 'Looker Studio'],
    highlights: [
      'Pub/Sub ingestion with dead-letter topic and Dataflow processing',
      'Bronze, silver and gold BigQuery layers for analytics',
      'Looker Studio dashboards for traffic, congestion and fleet mix',
    ],
    repoUrl: 'https://github.com/sdm06/city-traffic-analytics',
    accent: '#a78bfa',
  },
  {
    id: 'secops-scanner',
    title: 'SecOps-Scanner',
    summary:
      'A DevSecOps pipeline that builds a Node.js container in Jenkins, scans it with Trivy, and fails the build on critical CVEs before anything reaches production.',
    role: 'DevSecOps pipeline',
    year: '2025',
    tags: ['Docker', 'Jenkins', 'Trivy', 'CI/CD', 'Security', 'Node.js'],
    highlights: [
      'Jenkins and Docker-in-Docker build the target application image',
      'Trivy security gate blocks the pipeline on any CRITICAL CVE',
      'Nix dev shell and intentionally vulnerable app reproduce the demo',
    ],
    repoUrl: 'https://github.com/sdm06/SecOps-Scanner',
    accent: '#4cc9f0',
  },
];
