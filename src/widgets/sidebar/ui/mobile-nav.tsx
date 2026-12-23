'use client';

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import { useMediaQuery } from '@/shared/hooks/use-media-query';
import { useScrollLock } from '@/shared/hooks/use-scroll-lock';
import { isPlainActivation } from '../helpers/is-plain-activation';

type MobileNavProps = {
  children: ReactNode;
};

const PANEL_ID = 'site-sidebar';
const MOBILE_NAV_QUERY = '(width < 48rem)';

export function MobileNav({ children }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const isDrawer = useMediaQuery(MOBILE_NAV_QUERY);
  const panelRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  if (open && !isDrawer) {
    setOpen(false);
  }

  useScrollLock(open);

  const closeMenu = () => {
    setOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    panelRef.current?.focus({ preventScroll: true });

    const main = document.querySelector('main');
    main?.setAttribute('inert', '');

    return () => {
      main?.removeAttribute('inert');
    };
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
    }
  };

  const handlePanelClick = (event: MouseEvent) => {
    const clickedSectionLink =
      event.target instanceof Element && event.target.closest('a[href^="/#"]');

    if (open && clickedSectionLink && isPlainActivation(event)) {
      closeMenu();
    }
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="focus-ring fixed top-5 right-5 z-50 flex size-menu-button items-center justify-center rounded-circle border border-line bg-menu text-text transition-colors duration-300 hover:border-accent hover:text-accent md:hidden"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={open ? closeMenu : () => setOpen(true)}
        onKeyDown={handleKeyDown}
      >
        {open ? (
          <LuX aria-hidden="true" className="size-6" />
        ) : (
          <LuMenu aria-hidden="true" className="size-6" />
        )}
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      </button>
      <aside
        id={PANEL_ID}
        ref={panelRef}
        tabIndex={-1}
        inert={isDrawer && !open}
        aria-label="Sidebar"
        data-state={open ? 'open' : 'closed'}
        onClick={handlePanelClick}
        onKeyDown={handleKeyDown}
        className={[
          'fixed inset-y-0 left-0 z-40 flex w-full flex-col overflow-auto overscroll-contain bg-menu text-sidebar-text',
          'transition-[translate,opacity] duration-200 ease-out motion-reduce:transition-none',
          'max-md:-translate-x-full max-md:opacity-0 max-md:pointer-events-none',
          'max-md:data-[state=open]:translate-x-0 max-md:data-[state=open]:opacity-100',
          'max-md:data-[state=open]:pointer-events-auto',
          '*:[--spacing:calc(var(--sidebar-unit)*4)]',
          'md:inset-y-5 md:left-sidebar-offset md:w-70 md:rounded-[32px] md:border md:bg-sidebar md:glass',
        ].join(' ')}
      >
        {children}
      </aside>
    </>
  );
}
