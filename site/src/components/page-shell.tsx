import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/site-header';

export function PageShell({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl px-6 py-16 md:px-12 md:py-24">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-foreground/70">{intro}</p>}
        <div className="mt-12">{children}</div>
      </main>
    </>
  );
}
