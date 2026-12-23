import type { IconType } from 'react-icons';
import { FaLinkedinIn } from 'react-icons/fa';
import { LuMail, LuMapPin } from 'react-icons/lu';
import { SiGithub, SiTelegram } from 'react-icons/si';
import type { ContactChannelId } from './contact.types';

export const contactIcons: Record<ContactChannelId, IconType> = {
  email: LuMail,
  telegram: SiTelegram,
  linkedin: FaLinkedinIn,
  github: SiGithub,
  location: LuMapPin,
};
