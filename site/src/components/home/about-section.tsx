import { home } from '@/content/home';
import { FadeIn } from './fade-in';

export function AboutSection() {
  const { about } = home;
  return (
    <section id="about" data-checkpoint={about.checkpoint} className="mx-auto w-full max-w-7xl scroll-mt-8 px-6 py-24 md:px-12 md:py-36">
      <FadeIn>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{about.eyebrow}</p>
        <h2 className="mt-4 max-w-5xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">{about.statement}</h2>
      </FadeIn>
      <div className="mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
        {about.body.map((para, i) => (
          <FadeIn key={para} delay={0.1 * (i + 1)}>
            <p className="text-lg leading-relaxed text-foreground/75">{para}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
