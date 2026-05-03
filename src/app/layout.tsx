import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  DM_Sans,
  Noto_Sans,
  Noto_Serif_Devanagari,
  Space_Mono,
} from 'next/font/google';
import './globals.css';
import ClientShell from '@/components/ClientShell';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});
const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-noto-sans',
  display: 'swap',
});
const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif-devanagari',
  display: 'swap',
});
const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Loktantra लोकतंत्र — India's Election Guide",
    template: '%s | Loktantra लोकतंत्र',
  },
  description:
    "Your clear, step-by-step guide to India's election process — from voter registration to results day.",
  applicationName: 'Loktantra लोकतंत्र',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Loktantra लोकतंत्र — India's Election Guide",
    description:
      "Your clear, step-by-step guide to India's election process — from voter registration to results day.",
    type: 'website',
    locale: 'en_IN',
    siteName: 'Loktantra लोकतंत्र',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Loktantra लोकतंत्र — India's Election Guide",
    description:
      "Your clear, step-by-step guide to India's election process — from voter registration to results day.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`min-h-screen bg-indian-cream antialiased ${cormorant.variable} ${dmSans.variable} ${notoSans.variable} ${notoSerifDevanagari.variable} ${spaceMono.variable}`}
      >
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
