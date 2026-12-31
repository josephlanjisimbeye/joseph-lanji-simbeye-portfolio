import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import { site } from '@/data/site';

const title = `${site.name} | ${site.role}`;
const description = `Portfolio of ${site.name}, founder of Alpha Blink Technologies and software developer from Mufulira, Zambia. Biography, studies and projects.`;
// Netlify sets URL to your live address while it builds.
const url = site.url || process.env.URL;

export const metadata: Metadata = {
  metadataBase: url ? new URL(url) : undefined,
  title,
  description,
  alternates: url ? { canonical: '/' } : undefined,
  icons: { icon: '/icon.svg', apple: '/apple-touch-icon.png' },
  openGraph: { title, description, type: 'website', images: url ? ['/share.jpg'] : undefined },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = { themeColor: '#0e131b' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
