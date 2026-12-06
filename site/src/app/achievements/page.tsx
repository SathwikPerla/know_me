import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/page-shell';

export const metadata: Metadata = { title: 'Achievements' };

const cards = [
  { href: '/achievements/tech', title: 'Tech', text: 'Hackathons, shipped products, academics.' },
  { href: '/achievements/beyond', title: 'Beyond tech', text: 'Debate, leadership, fests and more.' },
];

export default function AchievementsIndex() {
  return (
    <PageShell title="Achievements">
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-2xl border border-border p-8 transition-colors hover:border-primary/60"
          >
            <h2 className="text-3xl font-bold group-hover:text-primary">{c.title} →</h2>
            <p className="mt-2 text-foreground/70">{c.text}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
