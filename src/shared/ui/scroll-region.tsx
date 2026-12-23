'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { NavigationId } from '@/shared/config';

type ScrollRegionProviderProps = {
  activeSectionId: NavigationId;
  children: ReactNode;
};

const ScrollRegionContext = createContext<NavigationId | null>(null);

export function ScrollRegionProvider({ activeSectionId, children }: ScrollRegionProviderProps) {
  return <ScrollRegionContext value={activeSectionId}>{children}</ScrollRegionContext>;
}

export function useScrollRegion() {
  const activeSectionId = useContext(ScrollRegionContext);

  if (!activeSectionId) {
    throw new Error('useScrollRegion must be used within ScrollRegionProvider');
  }

  return activeSectionId;
}
