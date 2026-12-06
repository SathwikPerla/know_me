import type { Achievement } from '@/content/types';
import { SmartLink } from '@/components/smart-link';

// Phase-1 placeholder list. Phase 2 swaps in the chosen timeline / list component.
export function AchievementList({ items }: { items: Achievement[] }) {
  return (
    <ol className="space-y-10 border-l border-border pl-8">
      {items.map((a) => (
        <li key={a.title} className="relative">
          <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full bg-primary" aria-hidden="true" />
          {(a.date || a.context) && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {[a.date, a.context].filter(Boolean).join(' · ')}
            </p>
          )}
          <h2 className="mt-1 text-xl font-bold">{a.title}</h2>
          <p className="mt-2 max-w-2xl text-foreground/75">{a.description}</p>
          {a.links && a.links.length > 0 && (
            <div className="mt-3 flex gap-4 text-sm">
              {a.links.map((l) => (
                <SmartLink key={l.href} href={l.href} className="text-primary hover:underline">
                  {l.label} ↗
                </SmartLink>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
