export type Project = {
  id: string;
  title: string;
  summary: string;
  role: string;
  year?: string;
  tags: string[];
  highlights: string[];
  repoUrl?: string;
  demoUrl?: string;
  accent: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  highlights?: string[];
  tags: string[];
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Education = {
  degree: string;
  school: string;
  location: string;
  period: string;
};

export type Language = {
  language: string;
  level: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
};
