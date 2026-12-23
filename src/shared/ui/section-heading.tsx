type SectionHeadingProps = {
  id: string;
  title: string;
};

export function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-6 sm:gap-10">
      <h2
        id={id}
        className="min-w-0 text-content-heading uppercase font-bold tracking-tight text-text"
      >
        {title}
      </h2>
      <div className="gradient-fill h-px min-w-6 flex-1" aria-hidden="true" />
    </div>
  );
}
