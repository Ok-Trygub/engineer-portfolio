import Image from 'next/image';
import { LuDownload } from 'react-icons/lu';
import { contactChannels, contactIcons, type ContactLink } from '@/shared/config';
import { MobileNav } from './mobile-nav';
import { PrimaryNav } from './primary-nav';

type SocialLinkProps = {
  channel: ContactLink;
};

const socialLinks: ContactLink[] = [
  contactChannels.email,
  contactChannels.github,
  contactChannels.telegram,
  contactChannels.linkedin,
];

function Profile() {
  return (
    <div className="flex flex-col items-center pt-10 md:pt-8">
      <div className="relative h-avatar-height w-avatar overflow-hidden rounded-plate">
        <Image
          src="/images/oksana-trygub.webp"
          alt=""
          fill
          preload
          sizes="210px"
          className="object-cover object-[center_18%]"
        />
      </div>
      <p className="mt-6 w-full px-5 text-center font-display text-name font-bold text-sidebar-text uppercase">
        Oksana
        <br />
        Trygub
      </p>
      <p className="mt-2 px-5 text-sidebar-role font-medium text-sidebar-muted uppercase text-center">
        Frontend / Full Stack Developer
      </p>
      <SocialLinks />
    </div>
  );
}

function SocialLinks() {
  return (
    <ul className="mt-6 flex gap-2.5 pb-3" aria-label="Social links">
      {socialLinks.map((channel) => (
        <li key={channel.id}>
          <SocialLink channel={channel} />
        </li>
      ))}
    </ul>
  );
}

function SocialLink({ channel }: SocialLinkProps) {
  const Icon = contactIcons[channel.id];

  return (
    <a
      href={channel.href}
      aria-label={channel.external ? `${channel.label}, opens in a new tab` : channel.label}
      className="focus-ring group relative flex size-icon-button items-center justify-center rounded-circle border border-line bg-surface text-accent transition-colors duration-300 hover:border-accent hover:text-accent-hover"
      target={channel.external ? '_blank' : undefined}
      rel={channel.external ? 'noopener noreferrer' : undefined}
    >
      <Icon aria-hidden="true" className="size-5" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-1/2 z-20 mt-1.5 -translate-x-1/2 rounded-md border border-line bg-canvas px-2 py-1 text-xs leading-none font-medium whitespace-nowrap text-text opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        {channel.label}
      </span>
    </a>
  );
}

function DownloadCv() {
  return (
    <div className="mt-auto px-5 pt-6 pb-8">
      <a
        href="/cv/CV_Oksana_Trygub.pdf"
        download="CV_Oksana_Trygub.pdf"
        className="focus-ring flex h-cv-button w-full cursor-pointer items-center justify-center gap-3 rounded-pill border border-secondary bg-transparent px-4 text-sidebar-size font-medium whitespace-nowrap text-text no-underline transition duration-300 hover:border-accent hover:bg-accent hover:text-on-accent hover:shadow-[0_0_8px_var(--color-glow)]"
      >
        <span className="shrink-0" aria-hidden="true">
          <LuDownload className="size-5" />
        </span>
        Download CV
      </a>
    </div>
  );
}

export function Sidebar() {
  return (
    <MobileNav>
      <Profile />
      <PrimaryNav />
      <DownloadCv />
    </MobileNav>
  );
}
