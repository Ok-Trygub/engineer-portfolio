'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';
import type { NavigationId } from '@/shared/config';
import { navigationItems } from '@/shared/config/navigation';
import { ScrollRegionProvider } from '@/shared/ui/scroll-region';
import { AmbientBackground } from './ambient-background';

type PageShellProps = {
  children: ReactNode;
  footer: ReactNode;
  sidebar: ReactNode;
};

const ACTIVE_SECTION_BAND = '-32% 0px -67% 0px';

export function PageShell({ children, footer, sidebar }: PageShellProps) {
  const segment = useSelectedLayoutSegment();
  const [visibleSectionId, setVisibleSectionId] = useState<NavigationId>('home');
  const activeSectionId = segment === 'projects' ? 'projects' : visibleSectionId;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.findLast((entry) => entry.isIntersecting);
        const visibleNavigationItem = navigationItems.find(
          ({ id }) => id === visibleEntry?.target.id,
        );

        if (visibleNavigationItem) {
          setVisibleSectionId(visibleNavigationItem.id);
        }
      },
      { rootMargin: ACTIVE_SECTION_BAND },
    );

    navigationItems.forEach(({ id }) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, [segment]);

  return (
    <ScrollRegionProvider activeSectionId={activeSectionId}>
      <AmbientBackground />
      {sidebar}
      <div className="relative z-10 min-h-dvh md:ml-content-offset md:w-main">
        <div className="px-5 pb-16 sm:px-8 md:px-12 md:pb-20 lg:px-20">
          <main>{children}</main>
          {footer}
        </div>
      </div>
    </ScrollRegionProvider>
  );
}
