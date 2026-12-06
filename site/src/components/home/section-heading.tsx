export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="mb-12 md:mb-16">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-foreground/70">{intro}</p>}
    </header>
  );
}
