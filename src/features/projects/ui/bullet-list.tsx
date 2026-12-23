type BulletListProps = {
  items: readonly string[];
};

export function BulletList({ items }: BulletListProps) {
  return (
    <ul className="mt-4 max-w-[46rem] list-disc space-y-2 pl-5 text-body leading-relaxed text-text">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
