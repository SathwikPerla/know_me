import { profile } from '@/content/profile';

/** Public routes, used by sitemap.ts. Add new pages here. */
export const routes = ['/', '/projects', '/achievements', '/achievements/tech', '/achievements/beyond', '/hobbies'];

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${profile.siteUrl}/#person`,
  name: profile.name,
  alternateName: [profile.shortName, 'Perla Sathwik'],
  givenName: profile.shortName,
  familyName: 'Perla',
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.heroImage.src}`,
  jobTitle: profile.seo.jobTitle,
  description: profile.seo.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Scaler School of Technology' },
    { '@type': 'CollegeOrUniversity', name: 'Birla Institute of Technology and Science, Pilani (BITS Pilani)' },
  ],
  knowsAbout: profile.seo.knowsAbout,
  // Only real, filled-in profiles. Add X/Twitter here once you have one.
  sameAs: profile.socials.filter((s) => s.kind !== 'email' && s.href.startsWith('http') && !s.href.includes('TODO')).map((s) => s.href),
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: `${profile.name} — Portfolio`,
  url: profile.siteUrl,
  author: { '@id': `${profile.siteUrl}/#person` },
};

