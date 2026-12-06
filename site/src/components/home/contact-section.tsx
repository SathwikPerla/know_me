'use client';

// Placeholder contact block at the end of the home page (the rail's last flag).
// The real footer design comes in a later phase.
import { home } from '@/content/home';
import { profile } from '@/content/profile';
import { socialIcons } from '@/components/icons';
import { SmartLink } from '@/components/smart-link';

export function ContactSection() {
  const { contact } = home;
  const email = profile.socials.find((s) => s.kind === 'email');
  const socials = profile.socials.filter((s) => s.href && !s.href.includes('TODO'));

  return (
    <section
      id="contact"
      data-checkpoint={contact.checkpoint}
      className="mx-auto flex min-h-[70svh] w-full max-w-7xl scroll-mt-8 flex-col justify-center px-6 py-24 md:px-12"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{contact.eyebrow}</p>
      <h2 className="mt-4 text-5xl font-bold tracking-tight md:text-8xl">{contact.title}</h2>
      <p className="mt-6 max-w-xl text-lg text-foreground/70">{contact.body}</p>
      {email && (
        <SmartLink
          href={email.href}
          className="mt-10 inline-block w-fit font-heading text-2xl font-semibold text-primary underline decoration-primary/40 underline-offset-8 hover:decoration-primary md:text-4xl"
        >
          {email.href.replace('mailto:', '')}
        </SmartLink>
      )}
      <div className="mt-10 flex gap-6">
        {socials.map((s) => {
          const Icon = socialIcons[s.kind];
          return (
            <SmartLink key={s.label} href={s.href} ariaLabel={s.label} className="text-foreground/60 transition-colors hover:text-primary">
              <Icon className="h-6 w-6" />
            </SmartLink>
          );
        })}
      </div>
    </section>
  );
}
