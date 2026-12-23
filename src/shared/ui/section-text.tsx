import type { ReactNode } from 'react';

type SectionTextProps = {
  children: ReactNode;
  width?: 'default' | 'narrow';
};

export const sectionLeadClass = 'text-[clamp(1.125rem,1.5vw,1.5rem)] leading-[1.7]';

const textClass = `${sectionLeadClass} text-text-muted`;

const widthClass = {
  default: 'mt-8 max-w-[40rem]',
  narrow: 'mt-5 max-w-[34rem]',
} as const;

export function SectionText({ children, width = 'default' }: SectionTextProps) {
  return <p className={`${textClass} ${widthClass[width]}`}>{children}</p>;
}
