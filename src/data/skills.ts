import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Responsive interfaces with React and Next.js.',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    title: 'Backend',
    description: 'APIs and services for real client-server workflows.',
    items: ['Node.js', 'Nest.js', 'REST APIs', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Systems',
    description: 'Compiled tools and low-level work.',
    items: ['Go', 'Rust', 'C', 'Zig'],
  },
  {
    title: 'Linux & DevOps',
    description: 'Servers, containers and cloud deployments.',
    items: [
      'Linux: Ubuntu, Debian, Arch',
      'Docker',
      'Kubernetes',
      'AWS',
      'Azure',
      'GCP',
      'Nginx',
      'Bash',
      'Git',
      'CI/CD',
    ],
  },
  {
    title: 'Security & Automation',
    description: 'Practical automation and security work.',
    items: ['n8n', 'Application Security', 'Technical Report Writing'],
  },
];
