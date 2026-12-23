'use client';

import type { ReactNode } from 'react';
import { stagger } from 'motion/react';
import * as m from 'motion/react-m';

type RevealAnimationProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  effect?: 'fade-up' | 'scale-in';
};

type RevealItemProps = {
  children: ReactNode;
  className?: string;
};

type RevealListProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  interval?: number;
};

const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const;

const instantTransition = { duration: 0 };

const effects = {
  'fade-up': {
    hidden: { opacity: 0, y: 32, transition: instantTransition },
    show: { opacity: 1, y: 0 },
  },
  'scale-in': {
    hidden: { opacity: 0, scale: 0.84, transition: instantTransition },
    show: { opacity: 1, scale: 1 },
  },
} as const;

const inView = { initial: 'hidden', whileInView: 'show' } as const;

export function RevealAnimation({
  children,
  className,
  delay = 0,
  effect = 'fade-up',
}: RevealAnimationProps) {
  return (
    <m.div {...inView} className={className}>
      <m.div
        className="reveal h-full"
        variants={effects[effect]}
        transition={{ ...transition, delay: delay / 1000 }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

export function RevealList({ children, className, delay = 0, interval = 100 }: RevealListProps) {
  const delayChildren = stagger(interval / 1000, { startDelay: delay / 1000 });

  return (
    <m.ul {...inView} className={className} variants={{ show: { transition: { delayChildren } } }}>
      {children}
    </m.ul>
  );
}

export function RevealItem({ children, className = '' }: RevealItemProps) {
  return (
    <m.li className={`reveal ${className}`} variants={effects['fade-up']} transition={transition}>
      {children}
    </m.li>
  );
}
