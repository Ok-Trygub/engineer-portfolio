import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="pt-16 lg:pt-20">
      <h1 className="text-content-title font-bold tracking-tight text-text uppercase">
        Page not found.
      </h1>
      <p className="mt-6 text-body text-text-muted">This page does not exist or has been moved.</p>
      <Link
        href="/"
        className="focus-ring mt-8 inline-flex text-body font-medium text-accent transition-colors duration-300 hover:text-accent-hover"
      >
        Back to home
      </Link>
    </section>
  );
}
