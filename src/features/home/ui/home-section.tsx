import { SectionLink } from '@/shared/ui/section-link';
import { SectionText } from '@/shared/ui/section-text';
import { AnimatedCodeSample } from './animated-code-sample';
import { CoreTechnologies } from './core-technologies';

const pillClass =
  'focus-ring inline-flex h-14 items-center justify-center rounded-pill px-8 text-[1.15rem] font-medium whitespace-nowrap no-underline transition duration-300';

export function HomeSection() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="flex min-h-dvh flex-col pt-20 pb-10 md:pt-10 md:pb-12"
    >
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-10">
        <div className="min-w-0">
          <h1
            id="home-heading"
            className="text-content-title font-bold tracking-tight text-text uppercase"
          >
            Hello.
          </h1>
          <p className="mt-6 text-[1.35rem] font-medium text-text">I am a Full Stack Developer</p>
          <SectionText width="narrow">
            I build modern web and mobile applications using React, React Native, TypeScript,
            Next.js, and Node.js, with a strong focus on software architecture, performance, and
            long-term maintainability.
          </SectionText>
          <div className="mt-8 flex flex-wrap gap-4">
            <SectionLink
              section="projects"
              className={`${pillClass} gradient-fill text-on-accent hover:brightness-110`}
            >
              View Work
            </SectionLink>
            <SectionLink
              section="contact"
              className={`${pillClass} border border-white/35 bg-surface text-text hover:border-accent hover:text-accent`}
            >
              Contact Me
            </SectionLink>
          </div>
        </div>
        <AnimatedCodeSample />
      </div>
      <CoreTechnologies />
    </section>
  );
}
