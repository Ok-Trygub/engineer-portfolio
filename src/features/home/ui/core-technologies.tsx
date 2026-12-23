import { RevealAnimation } from '@/shared/ui/reveal-animation';
import { SectionLink } from '@/shared/ui/section-link';
import { TechnologyBadge } from '@/shared/ui/technology-badge';
import { coreTechnologies } from '../config/core-technologies';

export function CoreTechnologies() {
  return (
    <div className="mt-12 min-w-0">
      <p id="core-technologies-label" className="mb-3 text-content-label font-bold text-text-muted">
        Core technologies
      </p>
      <RevealAnimation>
        <ul
          aria-labelledby="core-technologies-label"
          className="flex min-w-0 flex-wrap items-center gap-2.5"
        >
          {coreTechnologies.map((technology) => (
            <TechnologyBadge size="lg" key={technology.name} technology={technology} />
          ))}
          <li>
            <SectionLink
              section="skills"
              className="focus-ring inline-flex h-12 items-center rounded-full glass-chip border bg-surface px-4 text-[17px] leading-none whitespace-nowrap text-text transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              View all technologies
            </SectionLink>
          </li>
        </ul>
      </RevealAnimation>
    </div>
  );
}
