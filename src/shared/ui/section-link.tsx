'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import type { NavigationId } from '@/shared/config';

type SectionLinkProps = {
  children: ReactNode;
  className?: string;
  current?: boolean;
  section: NavigationId;
};

export function SectionLink({ children, className, current = false, section }: SectionLinkProps) {
  return (
    <Link
      href={`/#${section}`}
      onNavigate={(event) => {
        const sectionElement = document.getElementById(section);

        if (sectionElement && window.location.hash === `#${section}`) {
          event.preventDefault();
          sectionElement.scrollIntoView();
        }
      }}
      aria-current={current ? 'true' : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}
