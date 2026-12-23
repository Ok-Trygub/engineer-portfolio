import type { IconType } from 'react-icons';

export type Technology = {
  name: string;
  color: string;
  icon?: IconType;
};

export type TechnologyCategory = {
  id: string;
  title: string;
  hidden?: boolean;
  technologies: readonly Technology[];
};
