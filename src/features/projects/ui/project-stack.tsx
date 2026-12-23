import { findTechnologies } from '@/shared/config';
import { TechnologyBadge, type BadgeSize } from '@/shared/ui/technology-badge';
import type { Project } from '../config/project.types';

type ProjectStackProps = {
  names: Project['stack'];
  size?: BadgeSize;
};

export function ProjectStack({ names, size }: ProjectStackProps) {
  const stack = findTechnologies(names);

  return (
    <ul className="flex list-none flex-wrap gap-2">
      {stack.map((technology) => (
        <TechnologyBadge key={technology.name} technology={technology} size={size} />
      ))}
    </ul>
  );
}
