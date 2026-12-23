import type { Metadata } from 'next';
import { Outfit, Syne } from 'next/font/google';
import { MotionProvider } from '@/shared/ui/motion-provider';
import { PageShell } from '@/widgets/page-shell';
import { Sidebar } from '@/widgets/sidebar';
import { SiteFooter } from '@/widgets/site-footer';
import './globals.css';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: { default: "Developer's portfolio", template: '%s | Developer portfolio' },
  description:
    "Personal developer's portfolio with selected work, background, and contact details.",
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${syne.variable} antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-canvas font-sans text-text">
        <MotionProvider>
          <PageShell sidebar={<Sidebar />} footer={<SiteFooter />}>
            {children}
          </PageShell>
        </MotionProvider>
      </body>
    </html>
  );
}
