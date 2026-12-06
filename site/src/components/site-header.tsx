'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { SmartLink } from '@/components/smart-link';
import { MenuButton, MobileMenu } from '@/components/mobile-menu';
import { profile } from '@/content/profile';
import { navLinks } from '@/content/navigation';

// Header for every page except home (home uses the hero's own header).
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <Link href="/" className="text-xl font-bold tracking-wider">
            {profile.logoText}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const active = link.href !== '/' && pathname.startsWith(link.href);
              return (
                <SmartLink
                  key={link.label}
                  href={link.href}
                  className={cn(
                    'text-sm font-medium tracking-widest transition-colors hover:text-foreground',
                    active ? 'text-primary' : 'text-foreground/60',
                  )}
                >
                  {link.label}
                </SmartLink>
              );
            })}
          </nav>
          <MenuButton onClick={() => setOpen(true)} expanded={open} />
        </div>
      </header>
      {/* Sibling of <header>: backdrop-blur would otherwise trap the fixed overlay */}
      <MobileMenu open={open} onClose={close} logoText={profile.logoText} links={navLinks} />
    </>
  );
}
