import type { Project } from '@/content/types';
import { SmartLink } from '@/components/smart-link';
import { PipelineFlow } from './pipeline-flow';

// One flagship project: the left column stays pinned (sticky) while the pipeline on the right
// scrolls past and lights up.
// NOTE: `position: sticky` stops working if ANY ancestor has overflow: hidden / auto / scroll.
// Keep the home sections and <main> free of `overflow-*` classes.
export function CaseFile({ project, index }: { project: Project; index: number }) {
  return (
    <article className="grid gap-12 border-t border-border py-20 md:grid-cols-[2fr_3fr] md:gap-16 md:py-28">
      <div className="md:sticky md:top-24 md:self-start">
        <p className="font-mono text-sm text-primary">{String(index).padStart(2, '0')}</p>
        <h3 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">{project.title}</h3>
        <p className="mt-4 max-w-md text-foreground/70">{project.tagline}</p>

        {project.stats && project.stats.length > 0 && (
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
            {project.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-heading text-3xl font-bold text-primary">{s.value}</dd>
                <dd className="mt-1 font-mono text-[11px] uppercase leading-tight tracking-wider text-foreground/55">{s.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-8 flex max-w-md flex-wrap gap-2">
          {project.tech.slice(0, 8).map((t) => (
            <li key={t} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-foreground/65">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium">
          {project.links.map((l, i) => (
            <SmartLink
              key={l.href}
              href={l.href}
              className={i === 0 ? 'text-primary hover:underline' : 'text-foreground/70 hover:text-foreground'}
            >
              {l.label} ↗
            </SmartLink>
          ))}
        </div>
      </div>

      {project.pipeline && <PipelineFlow pipeline={project.pipeline} />}
    </article>
  );
}
