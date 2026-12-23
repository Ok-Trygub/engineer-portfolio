'use client';

import type { IconType } from 'react-icons';
import { LuHouse, LuLayers, LuLayoutGrid, LuMessageSquare, LuUser } from 'react-icons/lu';
import type { NavigationId } from '@/shared/config';
import { navigationItems } from '@/shared/config/navigation';
import { SectionLink } from '@/shared/ui/section-link';
import { useScrollRegion } from '@/shared/ui/scroll-region';

const navigationIcons: Record<NavigationId, IconType> = {
  home: LuHouse,
  about: LuUser,
  skills: LuLayoutGrid,
  projects: LuLayers,
  contact: LuMessageSquare,
};

export function PrimaryNav() {
  const activeSectionId = useScrollRegion();

  return (
    <nav aria-label="Primary" className="mt-8">
      <ul className="border-b border-line">
        {navigationItems.map((navigationItem) => {
          const isCurrentSection = navigationItem.id === activeSectionId;
          const Icon = navigationIcons[navigationItem.id];

          return (
            <li key={navigationItem.id} className="border-t border-line">
              <SectionLink
                section={navigationItem.id}
                current={isCurrentSection}
                className="focus-ring group flex items-center gap-2.5 px-6 py-2.5 text-sidebar-size font-medium text-sidebar-muted uppercase transition-colors duration-300 hover:text-accent aria-[current=true]:gradient-text aria-[current=true]:hover:text-transparent"
              >
                <Icon
                  aria-hidden="true"
                  className="size-sidebar-nav-icon group-aria-[current=true]:text-accent"
                />
                {navigationItem.label}
              </SectionLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
