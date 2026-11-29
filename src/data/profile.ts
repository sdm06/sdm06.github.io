import type { SocialLink } from '../types';

export const profile = {
  name: 'Sviatoslav Diachuk',
  role: 'Full-Stack Developer & DevOps Engineer',
  location: 'Poznań, Poland',
  email: 'diachuksviatoslav@gmail.com',
  availability: 'Open to full-stack, DevOps and cybersecurity roles',
  intro:
    'I build web apps and spend a lot of time on the Linux side — VPS setups, containers, cloud and security. I’m studying IT in Poznań and looking for work that mixes code, infrastructure and defense.',
  description:
    'I’ve managed a customer-facing website with a payment gateway hosted on a VPS, and worked on React and Node.js products. Most of my time goes into deployment details, debugging and getting features over the line.',
  currently: 'BSc IT · Collegium da Vinci · expected 2027',
  focus: 'Next.js, Nest.js, React, Node.js, Go, Linux, Docker',
  learning: 'Application security, cloud architecture and system design',
  socials: [
    { label: 'GitHub', href: 'https://github.com/sdm06' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sviatoslav-diachuk' },
  ] satisfies SocialLink[],
};
