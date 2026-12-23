import { RevealItem, RevealList } from '@/shared/ui/reveal-animation';
import { SectionHeading } from '@/shared/ui/section-heading';
import { competencies } from '../config/competencies';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="pt-24 lg:pt-28">
      <SectionHeading id="about-heading" title="What I Do" />
      <RevealList
        interval={80}
        className="mt-10 grid list-none grid-cols-1 gap-x-12 gap-y-5 lg:grid-cols-2"
      >
        {competencies.map((competency) => {
          const Icon = competency.icon;

          return (
            <RevealItem key={competency.title} className="flex min-w-0 items-center gap-3">
              <Icon aria-hidden="true" className="size-about-icon shrink-0 text-accent" />
              <span className="text-about leading-snug text-text">{competency.title}</span>
            </RevealItem>
          );
        })}
      </RevealList>
    </section>
  );
}
