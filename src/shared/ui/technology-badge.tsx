import type { Technology } from '@/shared/config';
import { getIconColor } from '@/shared/helpers/get-icon-color';

export type BadgeSize = 'sm' | 'md' | 'lg';

type TechnologyBadgeProps = {
  technology: Technology;
  size?: BadgeSize;
};

const sizeClass: Record<BadgeSize, string> = {
  sm: 'h-8 text-[12px]',
  md: 'h-9 text-[13px]',
  lg: 'h-12 text-[17px]',
};

export function TechnologyBadge({ technology, size = 'md' }: TechnologyBadgeProps) {
  const Icon = technology.icon;
  const iconColor = getIconColor(technology.color);

  return (
    <li>
      <span
        className={`${sizeClass[size]} inline-flex cursor-default items-center gap-2 rounded-full glass-chip border bg-surface px-4 leading-none whitespace-nowrap text-text`}
      >
        {Icon ? <Icon aria-hidden="true" color={iconColor} size={18} /> : null}
        {technology.name}
      </span>
    </li>
  );
}
