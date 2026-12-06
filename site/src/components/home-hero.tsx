'use client';

// Client wrapper: icon components are functions, which cannot be passed from a
// Server Component (page.tsx) to a Client Component. So the mapping happens here.
import { MinimalistHero } from '@/components/ui/minimalist-hero';
import { socialIcons } from '@/components/icons';
import { profile } from '@/content/profile';
import { navLinks } from '@/content/navigation';

export function HomeHero() {
  const socialLinks = profile.socials
    .filter((s) => s.href && !s.href.includes('TODO'))
    .map((s) => ({ icon: socialIcons[s.kind], href: s.href, label: s.label }));

  return (
    <MinimalistHero
      logoText={profile.logoText}
      navLinks={navLinks}
      eyebrow={profile.heroEyebrow}
      mainText={profile.heroText}
      readMoreLink={profile.heroCta.href}
      readMoreLabel={profile.heroCta.label}
      imageSrc={profile.heroImage.src}
      imageAlt={profile.heroImage.alt}
      imageWidth={profile.heroImage.width}
      imageHeight={profile.heroImage.height}
      overlayText={profile.overlay}
      srTitle={`${profile.name} — ${profile.roles.join(' & ')}`}
      socialLinks={socialLinks}
      locationText={profile.location}
    />
  );
}
