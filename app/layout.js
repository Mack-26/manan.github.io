import localFont from 'next/font/local';
import './globals.css';
import SiteHeader from '@/components/home/SiteHeader';
import { Analytics } from '@vercel/analytics/next';

// One typeface for the whole site: Source Serif 4 (variable, 400–600, latin), self-hosted.
// next/font/google can't build this family under Turbopack, so the file lives in app/fonts.
const serif = localFont({
  src: './fonts/SourceSerif4-Variable-latin.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-serif',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  // Size-match the fallback against a serif, so text never flashes in Arial while the font loads.
  adjustFontFallback: 'Times New Roman',
});

export const metadata = {
  metadataBase: new URL('https://www.manan-arora.com'),
  title: 'Manan Arora  -  AI Engineer & Researcher',
  description:
    'AI engineer and researcher doing an MS in Electrical & Computer Engineering at the University of Michigan.',
  openGraph: {
    title: 'Manan Arora  -  AI Engineer & Researcher',
    description: 'AI engineer and researcher at the University of Michigan.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={serif.variable}
    >
      <body>
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
