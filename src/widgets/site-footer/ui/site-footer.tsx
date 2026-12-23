import { profileName } from '@/shared/config';

export function SiteFooter() {
  return (
    <footer className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profileName}
      </p>
      <p>Built with Next.js & TypeScript</p>
    </footer>
  );
}
