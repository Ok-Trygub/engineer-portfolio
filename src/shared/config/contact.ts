import type { ContactChannel, ContactChannelId } from './contact.types';

const emailAddress = 'ok.trygub@gmail.com';
const emailSubject = "Hello — let's work together";

export const contactChannels = {
  email: {
    id: 'email',
    label: 'Email',
    value: emailAddress,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}&su=${encodeURIComponent(emailSubject)}`,
    external: true,
  },
  telegram: {
    id: 'telegram',
    label: 'Telegram',
    value: 'ksenia_tr',
    href: 'https://t.me/ksenia_tr',
    external: true,
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/oksana-trygub',
    href: 'https://www.linkedin.com/in/oksana-trygub',
    external: true,
  },
  github: {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Ok-Trygub',
    href: 'https://github.com/Ok-Trygub',
    external: true,
  },
  location: {
    id: 'location',
    label: 'Location',
    value: 'Odesa, Ukraine / Constanta, Romania',
  },
} satisfies Record<ContactChannelId, ContactChannel>;

export const profileName = 'Oksana Trygub';

export const availabilityNote = 'Open to new opportunities';

export const contactSummary =
  'Open to Senior Frontend, Full Stack opportunities, as well as freelance projects and long-term collaborations.';

export const workDetails = [
  { id: 'format', label: 'Work format', value: 'Remote' },
  { id: 'contract', label: 'Contract type', value: 'Full-time / B2B / Freelance' },
  { id: 'timezone', label: 'Time zone', value: 'Europe/Kyiv' },
  { id: 'languages', label: 'Languages', value: 'English, Ukrainian' },
] as const;
