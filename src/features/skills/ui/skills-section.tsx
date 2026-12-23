import { SectionHeading } from '@/shared/ui/section-heading';
import { SectionText } from '@/shared/ui/section-text';
import { TechnologyStack } from './technology-stack';

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="pt-24 lg:pt-28">
      <SectionHeading id="skills-heading" title="Skills" />
      <SectionText>
        The working set is TypeScript, React, Next.js, and accessible interface engineering, with
        attention to the parts people notice only when they fail.
      </SectionText>
      <TechnologyStack />
    </section>
  );
}
