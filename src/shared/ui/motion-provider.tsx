'use client';

import type { ReactNode } from 'react';
import { LazyMotion } from 'motion/react';

type MotionProviderProps = {
  children: ReactNode;
};

const loadFeatures = () => import('./motion-features').then((features) => features.default);

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
