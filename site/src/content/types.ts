// Shared content types. Every page renders ONLY from files in src/content/.
// To update the site: edit the data files next to this one — no component code needed.

export interface LinkItem {
  label: string;
  href: string;
}

export type SocialKind = 'github' | 'linkedin' | 'email' | 'x' | 'instagram' | 'resume';

export interface SocialLink {
  kind: SocialKind;
  label: string;
  /** Leave as 'TODO...' to hide it from the site until you fill it in. */
  href: string;
}

export interface Profile {
  name: string;
  shortName: string;
  logoText: string;
  roles: string[];
  heroEyebrow: string;
  heroText: string;
  heroCta: LinkItem;
  overlay: { part1: string; part2: string };
  location: string;
  education: string;
  resumePath: string;
  siteUrl: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    jobTitle: string;
    knowsAbout: string[];
    /** Google Search Console HTML-tag verification code. Leave '' to omit the tag. */
    googleVerification: string;
    /** Optional X/Twitter handle without '@'. Leave '' to omit. */
    twitterHandle: string;
  };
  heroImage: { src: string; alt: string; width: number; height: number };
  socials: SocialLink[];
}

export type ProjectCategory = 'flagship' | 'more' | 'fun';

export interface Project {
  /** url-safe id, also used for the image filename: public/images/projects/<slug>.webp */
  slug: string;
  title: string;
  /** one line, shown on cards */
  tagline: string;
  /** 2–4 bullets, shown on cards / detail views */
  highlights: string[];
  tech: string[];
  category: ProjectCategory;
  /** first link is treated as the primary action */
  links: LinkItem[];
  year?: number;
  /** lower = shown first inside its category */
  order?: number;
  /** optional screenshot path, e.g. '/images/projects/lexguard.webp' */
  image?: string;
  /** big numbers on the home-page case file */
  stats?: Stat[];
  /** step-by-step system diagram; projects WITH a pipeline get a case file on the home page */
  pipeline?: Pipeline;
}

export interface Stat {
  value: string;
  label: string;
}

export interface PipelineStep {
  label: string;
  detail: string;
}

export interface Pipeline {
  title?: string;
  steps: PipelineStep[];
  /** true = the last step feeds back into the first (drawn as "↺ loops back") */
  loop?: boolean;
}

export interface Achievement {
  title: string;
  /** where / which event */
  context?: string;
  /** free text, e.g. '2026' or 'Apr 2026' — leave out if unsure */
  date?: string;
  description: string;
  links?: LinkItem[];
  image?: string;
}

export interface Hobby {
  title: string;
  description: string;
  image?: string;
  links?: LinkItem[];
}
