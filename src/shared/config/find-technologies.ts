import { technologies, type technologyCategories } from './technologies';

export type TechnologyName = (typeof technologyCategories)[number]['technologies'][number]['name'];

export function findTechnologies(names: readonly TechnologyName[]) {
  return names.flatMap((name) => technologies.find((technology) => technology.name === name) ?? []);
}
