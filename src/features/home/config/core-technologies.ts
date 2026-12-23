import { findTechnologies, type TechnologyName } from '@/shared/config';

const coreTechnologyNames: readonly TechnologyName[] = [
  'React',
  'TypeScript',
  'Next.js',
  'Redux Toolkit',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'Redis',
  'RabbitMQ',
  'GraphQL',
  'Docker',
  'Tailwind CSS',
];

export const coreTechnologies = findTechnologies(coreTechnologyNames);
