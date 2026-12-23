import { LuBriefcase, LuClock, LuLanguages, LuLaptop } from 'react-icons/lu';
import { availabilityNote, contactChannels, contactSummary, workDetails } from '@/shared/config';
import { RevealAnimation, RevealItem, RevealList } from '@/shared/ui/reveal-animation';
import { SectionHeading } from '@/shared/ui/section-heading';
import { sectionLeadClass } from '@/shared/ui/section-text';
import { ContactCard } from './contact-card';

const workDetailIcons = {
  format: LuLaptop,
  contract: LuBriefcase,
  timezone: LuClock,
  languages: LuLanguages,
} as const;

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="pt-24 lg:pt-28">
      <SectionHeading id="contact-heading" title="Get In Touch" />
      <RevealAnimation>
        <p className="mt-8 flex items-center gap-2.5 text-body font-medium text-text">
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70 motion-reduce:animate-none motion-reduce:opacity-0" />
            <span className="relative size-2.5 rounded-full bg-accent" />
          </span>
          {availabilityNote}
        </p>
      </RevealAnimation>
      <RevealAnimation delay={80}>
        <p className={`${sectionLeadClass} mt-4 max-w-[46rem] text-text-muted`}>{contactSummary}</p>
      </RevealAnimation>
      <RevealList className="mt-10 grid list-none grid-cols-1 gap-4 md:grid-cols-2">
        {Object.values(contactChannels).map((channel) => (
          <RevealItem
            key={channel.id}
            className={`min-w-0 ${channel.id === 'location' ? 'md:max-xl:col-span-2' : ''}`}
          >
            <ContactCard channel={channel} />
          </RevealItem>
        ))}
      </RevealList>
      <RevealList
        interval={80}
        delay={120}
        className="mt-8 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {workDetails.map((workDetail) => {
          const Icon = workDetailIcons[workDetail.id];

          return (
            <RevealItem key={workDetail.id} className="min-w-0">
              <div className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <div>
                  <p className="text-content-label font-medium tracking-[0.14em] text-text-muted uppercase">
                    {workDetail.label}
                  </p>
                  <p className="mt-1 text-body text-text">{workDetail.value}</p>
                </div>
              </div>
            </RevealItem>
          );
        })}
      </RevealList>
    </section>
  );
}
