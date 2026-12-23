import type { ReactNode } from 'react';

type DetailSectionProps = {
  children: ReactNode;
  id: string;
  title: string;
};

export function DetailSection({ children, id, title }: DetailSectionProps) {
  return (
    <section className="mt-12" aria-labelledby={id}>
      <h2
        id={id}
        className="border-b border-secondary/45 pb-3 text-2xl leading-none font-bold tracking-tight text-text"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
