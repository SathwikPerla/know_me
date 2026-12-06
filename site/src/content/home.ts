import type { LinkItem } from './types';

// Text for the home-page sections below the hero. Edit freely.
// `checkpoint` = the label shown on the skate rail at the bottom of the screen.
export const home: {
  about: { checkpoint: string; eyebrow: string; statement: string; body: string[] };
  work: { checkpoint: string; eyebrow: string; title: string; intro: string };
  more: { checkpoint: string; eyebrow: string; title: string; cta: LinkItem; limit: number };
  contact: { checkpoint: string; eyebrow: string; title: string; body: string };
} = {
  about: {
    checkpoint: 'About',
    eyebrow: 'About',
    statement: 'I take AI from demo to production.',
    body: [
      "I'm a Computer Science student at BITS Pilani × Scaler School of Technology (2024–2028), aiming for Forward Deployed Engineer and AI/Backend Systems roles.",
      'I like the whole loop: understanding the real problem, designing the multi-agent system behind it, and shipping it to the people who need it.',
    ],
  },
  work: {
    checkpoint: 'Work',
    eyebrow: 'Selected work',
    title: "Systems I've shipped",
    intro: 'Scroll through each one to see how it works, step by step.',
  },
  more: {
    checkpoint: 'More',
    eyebrow: 'More builds',
    title: 'Also built',
    cta: { label: 'All projects', href: '/projects' },
    limit: 6,
  },
  contact: {
    checkpoint: 'Contact',
    eyebrow: 'Contact',
    title: "Let's build something.",
    body: 'Open to Forward Deployed Engineer and AI/Backend roles, internships and interesting problems.',
  },
};
