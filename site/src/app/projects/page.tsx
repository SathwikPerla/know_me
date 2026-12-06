import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
import { ProjectCard } from '@/components/project-card';
import { projects } from '@/content/projects';
import type { ProjectCategory } from '@/content/types';

export const metadata: Metadata = { title: 'Projects' };

const groups: { key: ProjectCategory; title: string }[] = [
  { key: 'flagship', title: 'Flagship' },
  { key: 'more', title: 'More builds' },
  { key: 'fun', title: 'Just for fun' },
];

export default function ProjectsPage() {
  return (
    <PageShell title="Projects" intro="AI agents, backend systems and things I built because I couldn't not build them.">
      {groups.map((g) => {
        const items = projects
          .filter((p) => p.category === g.key)
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        if (items.length === 0) return null;
        return (
          <section key={g.key} className="mb-16">
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{g.title}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {items.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </section>
        );
      })}
    </PageShell>
  );
}
