import { home } from '@/content/home';
import { projects } from '@/content/projects';
import { SectionHeading } from './section-heading';
import { CaseFile } from './case-file';

// Case files = every project that has a `pipeline` in projects.ts, in `order`.
export function WorkSection() {
  const { work } = home;
  const cases = projects
    .filter((p) => p.pipeline)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

  return (
    <section id="work" data-checkpoint={work.checkpoint} className="mx-auto w-full max-w-7xl scroll-mt-8 px-6 py-24 md:px-12">
      <SectionHeading eyebrow={work.eyebrow} title={work.title} intro={work.intro} />
      {cases.map((p, i) => (
        <CaseFile key={p.slug} project={p} index={i + 1} />
      ))}
    </section>
  );
}
