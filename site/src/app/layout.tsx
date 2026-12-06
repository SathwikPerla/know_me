import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { SkateRail } from '@/components/skate-rail';
import { SpotifyPill } from '@/components/spotify-pill';
import { profile } from '@/content/profile';

// Engineer-editorial type: Space Grotesk (headings) · Inter (body) · JetBrains Mono (labels, stats, tags).
const fontSans = Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' });
const fontHeading = Space_Grotesk({ variable: '--font-space-grotesk', subsets: ['latin'], display: 'swap' });
const fontMono = JetBrains_Mono({ variable: '--font-jetbrains-mono', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.roles.join(' & ')}`,
    template: `%s · ${profile.shortName}`,
  },
  description: profile.heroText,
  openGraph: {
    title: profile.name,
    description: profile.heroText,
    images: [profile.heroImage.src],
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${fontSans.variable} ${fontHeading.variable} ${fontMono.variable}`}>
      {/* Font variables live on <html> so Tailwind's :root theme variables (--font-heading etc.) can resolve them. */}
      <body className="bg-background font-sans text-foreground antialiased">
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
