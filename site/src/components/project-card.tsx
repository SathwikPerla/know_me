import type { Project } from '@/content/types';
import { SmartLink } from '@/components/smart-link';

// Phase-1 placeholder card. Phase 2 replaces/wraps it with the chosen React Bits / 21st.dev card.
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-2xl border border-border p-6 transition-colors hover:border-primary/60">
      <h3 className="text-xl font-bold">{project.title}</h3>
      <p className="mt-2 text-sm text-foreground/70">{project.tagline}</p>
      {project.highlights.length > 0 && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-foreground/80">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li key={t} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-foreground/70">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm font-medium">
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
    </article>
  );
}
