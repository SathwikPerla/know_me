import type { Profile } from './types';

export const profile: Profile = {
  name: 'Perla Krishna Sathwik',
  shortName: 'Sathwik',
  logoText: 'sathwik.',
  roles: ['Forward Deployed Engineer', 'AI/Backend Systems Engineer'],
  heroEyebrow: 'Aspiring FDE · AI/Backend Systems Engineer',
  heroText:
    'I build multi-agent AI systems and ship them to real users — from contract-risk intelligence to autonomous payment recovery.',
  heroCta: { label: 'See my work', href: '/projects' },
  // Big words on the right of the hero. Keep each part short (≤ 7 chars) so it fits.
  // Alternatives: 'ship' / 'real AI.' · 'build' / 'deploy.' · 'think.' / 'ship.'
  overlay: { part1: 'build.', part2: 'ship.' },
  location: 'Bangalore, India',
  education: 'B.Sc (Hons) Computer Science · BITS Pilani × Scaler School of Technology · 2024–2028',
  resumePath: '/resume.pdf',
  siteUrl: 'https://example.vercel.app', // TODO: set after first Vercel deploy
  heroImage: {
    src: '/images/hero-portrait.webp',
    alt: 'Side profile portrait of Perla Krishna Sathwik in front of a golden circle',
    width: 1000,
    height: 1065,
  },
  socials: [
    { kind: 'github', label: 'GitHub', href: 'https://github.com/SathwikPerla' },
    { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sathwik-perla-786b28315' },
    { kind: 'email', label: 'Email', href: 'mailto:perlasathwik65@gmail.com' },
  ],
};
