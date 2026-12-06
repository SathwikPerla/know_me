import { home } from '@/content/home';
import { projects } from '@/content/projects';
import { ProjectCard } from '@/components/project-card';
import { SmartLink } from '@/components/smart-link';
import { SectionHeading } from './section-heading';

const rank = { flagship: 0, more: 1, fun: 2 } as const;

// Compact grid for projects without a case file (flagships first, then "more").
export function MoreBuildsSection() {
  const { more } = home;
  const items = projects
    .filter((p) => !p.pipeline && p.category !== 'fun')
    .sort((a, b) => rank[a.category] - rank[b.category] || (a.order ?? 99) - (b.order ?? 99))
    .slice(0, more.limit);

  return (
    <section id="more" data-checkpoint={more.checkpoint} className="mx-auto w-full max-w-7xl scroll-mt-8 px-6 py-24 md:px-12">
      <SectionHeading eyebrow={more.eyebrow} title={more.title} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      <SmartLink
        href={more.cta.href}
        className="mt-10 inline-block font-mono text-sm uppercase tracking-widest text-primary hover:underline"
      >
        {more.cta.label} →
      </SmartLink>
    </section>
  );
}
