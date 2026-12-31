import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Joseph Laji Simbeye | Founder & Software Developer',
  description: 'Personal professional portfolio of Joseph Laji Simbeye, founder and software developer based in Zambia.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
