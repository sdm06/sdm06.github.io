import type { ExperienceItem } from '../types';

export const experience: ExperienceItem[] = [
  {
    role: 'Intern Full-Stack Developer',
    company: 'Meduzzen',
    location: 'Remote, Ukraine',
    period: 'Feb 2026 – Apr 2026',
    description:
      'Engineered a live application with Next.js on the frontend and Nest.js on the backend, with a responsive UI and efficient server-side architecture. Deployed it on AWS.',
    highlights: [
      'Strengthened clean code habits through senior-level code reviews',
      'Worked through complex technical challenges in daily mentorship sessions',
    ],
    tags: ['Next.js', 'Nest.js', 'AWS', 'React', 'Node.js'],
  },
  {
    role: 'Junior Full-Stack Developer',
    company: 'AutoCRM',
    location: 'Poznań, Poland',
    period: 'Aug 2025 – Nov 2025',
    description:
      'Developed and deployed AutoCRM, a live customer-facing e-commerce platform built with React.js and Node.js, with seamless client-server communication.',
    highlights: [
      'Configured Nginx reverse proxies and Docker containers to isolate environments and streamline CI/CD pipelines',
      'Integrated third-party APIs, including payment gateways and an AI chatbot, using n8n to automate service-to-service workflows',
      'Managed the SDLC with Git, branching strategy and collaborative repository management',
    ],
    tags: ['React.js', 'Node.js', 'Docker', 'Nginx', 'CI/CD', 'n8n', 'Git'],
  },
];
