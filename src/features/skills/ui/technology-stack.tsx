import { skillCategories } from '@/shared/config';
import { RevealAnimation } from '@/shared/ui/reveal-animation';
import { TechnologyBadge } from '@/shared/ui/technology-badge';

export function TechnologyStack() {
  return (
    <div className="mt-10 flex min-w-0 flex-col gap-8">
      {skillCategories.map((category) => (
        <section key={category.id} aria-labelledby={`skills-${category.id}`}>
          <h3 id={`skills-${category.id}`} className="mb-3 text-sm font-bold text-text-muted">
            {category.title}
          </h3>
          <RevealAnimation>
            <ul className="flex min-w-0 flex-wrap gap-2.5">
              {category.technologies.map((technology) => (
                <TechnologyBadge key={technology.name} technology={technology} />
              ))}
            </ul>
          </RevealAnimation>
        </section>
      ))}
    </div>
  );
}
