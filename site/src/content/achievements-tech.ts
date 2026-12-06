import type { Achievement } from './types';

// Technical achievements — shown on /achievements/tech. Newest first.
export const techAchievements: Achievement[] = [
  {
    title: 'Meta OpenEnv (PyTorch) Hackathon — cleared the technical phase',
    context: 'Meta × PyTorch OpenEnv Hackathon',
    description:
      'Passed every test rubric in the phase that shortlists 3,000 finalists from 50,000+ participants, with an incident-triage environment for AI agents.',
    links: [{ label: 'Project', href: 'https://huggingface.co/spaces/sparky678/incident-triage-env' }],
  },
  {
    title: 'Published ScrollStamp on the Chrome Web Store',
    context: 'Chrome Web Store',
    description:
      'A Chrome extension that solves a real problem for students and heavy LLM users. About 50 people use it, all through word of mouth, and my DevOps and web development instructors praised it.',
    links: [
      { label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/scrollstamp/hlnolmjmfgdbaidlgkmfdpnajpemimcb' },
    ],
  },
  {
    title: 'CGPA 8.57',
    context: 'B.Sc (Hons) Computer Science, BITS Pilani × Scaler School of Technology',
    description: 'Ongoing undergraduate degree, 2024–2028.',
  },
];
