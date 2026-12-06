import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
import { SmartLink } from '@/components/smart-link';
import { hobbies } from '@/content/hobbies';

export const metadata: Metadata = { title: 'Hobbies' };

export default function HobbiesPage() {
  return (
    <PageShell title="Hobbies & passions" intro="What I do when I'm not shipping agents.">
      <div className="grid gap-6 md:grid-cols-3">
        {hobbies.map((h) => (
          <article key={h.title} className="rounded-2xl border border-border p-6">
            {h.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={h.image} alt={h.title} className="mb-4 aspect-[4/3] w-full rounded-xl object-contain" loading="lazy" />
            )}
            <h2 className="text-xl font-bold">{h.title}</h2>
            <p className="mt-2 text-sm text-foreground/75">{h.description}</p>
            {h.links && (
              <div className="mt-3 flex flex-wrap gap-4 text-sm">
                {h.links.map((l) => (
                  <SmartLink key={l.href} href={l.href} className="text-primary hover:underline">
                    {l.label} ↗
                  </SmartLink>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </PageShell>
  );
}
