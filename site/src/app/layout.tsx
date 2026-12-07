import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { SkateRail } from '@/components/skate-rail';
import { SpotifyPill } from '@/components/spotify-pill';
import { profile } from '@/content/profile';
import { personJsonLd, websiteJsonLd } from '@/lib/seo';

// Engineer-editorial type: Space Grotesk (headings) · Inter (body) · JetBrains Mono (labels, stats, tags).
const fontSans = Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' });
const fontHeading = Space_Grotesk({ variable: '--font-space-grotesk', subsets: ['latin'], display: 'swap' });
const fontMono = JetBrains_Mono({ variable: '--font-jetbrains-mono', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: profile.seo.title, template: `%s | ${profile.name}` },
  description: profile.seo.description,
  keywords: profile.seo.keywords,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical: './' }, // resolved per page against metadataBase
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: {
    type: 'website',
    siteName: `${profile.name} — Portfolio`,
    title: profile.seo.title,
    description: profile.seo.description,
    url: '/',
    locale: 'en_US',
    images: [{ url: profile.heroImage.src, width: profile.heroImage.width, height: profile.heroImage.height, alt: profile.heroImage.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: profile.seo.title,
    description: profile.seo.description,
    images: [profile.heroImage.src],
    ...(profile.seo.twitterHandle ? { creator: `@${profile.seo.twitterHandle}` } : {}),
  },
  ...(profile.seo.googleVerification ? { verification: { google: profile.seo.googleVerification } } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${fontSans.variable} ${fontHeading.variable} ${fontMono.variable}`}>
      {/* Font variables live on <html> so Tailwind's :root theme variables (--font-heading etc.) can resolve them. */}
      <body className="bg-background font-sans text-foreground antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd, websiteJsonLd]).replace(/</g, '\\u003c') }} />
        <Providers>
          {children}
          {/* Mounted once here so they survive page navigation (music keeps playing). */}
          <SkateRail />
          <SpotifyPill />
        </Providers>
      </body>
    </html>
  );
}
