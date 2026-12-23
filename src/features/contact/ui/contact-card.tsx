import { LuArrowUpRight } from 'react-icons/lu';
import { contactIcons, type ContactChannel } from '@/shared/config';

type ContactCardProps = {
  channel: ContactChannel;
};

export function ContactCard({ channel }: ContactCardProps) {
  const Icon = contactIcons[channel.id];
  const className =
    'raised flex h-full items-center gap-4 rounded-plate border border-line bg-surface p-5';
  const cardContent = (
    <>
      <span
        className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-elevated text-accent"
        aria-hidden="true"
      >
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-content-label font-medium tracking-[0.14em] text-text-muted uppercase">
          {channel.label}
        </span>
        <span
          className={`mt-1 block text-body font-medium text-text ${'href' in channel ? 'truncate' : ''}`}
        >
          {channel.value}
        </span>
      </span>
    </>
  );

  if (!('href' in channel)) {
    return <div className={className}>{cardContent}</div>;
  }

  return (
    <a
      href={channel.href}
      className={`${className} focus-ring group transition duration-300 hover:border-accent hover:shadow-[0_0_8px_var(--color-glow)]`}
      target={channel.external ? '_blank' : undefined}
      rel={channel.external ? 'noopener noreferrer' : undefined}
    >
      {cardContent}
      {channel.external ? (
        <LuArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-text-muted transition duration-300 group-hover:text-accent"
        />
      ) : null}
    </a>
  );
}
