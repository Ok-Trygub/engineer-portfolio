import type { TechnologyName } from '@/shared/config';

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  category: string;
  summary: string;
  stack: readonly TechnologyName[];
  cover: ProjectImage;
  type?: string;
  company?: string;
  overview?: readonly string[];
  features?: readonly string[];
};
