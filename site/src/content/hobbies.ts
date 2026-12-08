import type { Hobby } from './types';

// Hobbies & passions — shown on /hobbies. Add photos under public/images/hobbies/.
// TODO(user): replace / extend these with your real hobbies.
export const hobbies: Hobby[] = [
  {
    title: 'Waveboarding',
    description: "My favourite way to move, and I'm good at it. That's me riding the path at the bottom of every page.",
    image: '/images/skater/skater-illustrated.webp',
  },
  {
    title: 'Debating',
    description: 'Regular at inter- and intra-college debates. I like arguing both sides of a question.',
  },
  {
    title: 'Anime',
    description: 'Demon Slayer and Attack on Titan fan. I liked them enough to build websites about them.',
    links: [
      { label: 'Demon Slayer site', href: 'https://demon-slayer-fan-website.vercel.app/' },
      { label: 'AOT portfolio', href: 'https://aot-themed-portfolio.vercel.app' },
    ],
  },
  {
    title: 'Building for family',
    description: "Writing small tools that solve real problems in my dad's business (Junnu Mukka Sarees): an interest calculator for ledger statements and SaveCustomers, a bulk image rebranding tool.",
    links: [
      { label: 'Interest Ledger', href: 'https://github.com/SathwikPerla/Interest-Ledger' },
      { label: 'SaveCustomers', href: 'https://github.com/SathwikPerla/SaveCustomers' },
    ],
  },
];
