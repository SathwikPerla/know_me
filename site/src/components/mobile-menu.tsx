'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SmartLink } from '@/components/smart-link';
import type { LinkItem } from '@/content/types';

export function MenuButton({ onClick, expanded }: { onClick: () => void; expanded: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col space-y-1.5 p-2 md:hidden"
      aria-label="Open menu"
      aria-expanded={expanded}
      aria-controls="mobile-menu"
    >
      <span className="block h-0.5 w-6 bg-foreground" />
      <span className="block h-0.5 w-6 bg-foreground" />
      <span className="block h-0.5 w-5 bg-foreground" />
    </button>
  );
}

// IMPORTANT: render <MobileMenu> OUTSIDE any element that has transform / filter /
// backdrop-filter, otherwise `position: fixed` is trapped inside that element.
export function MobileMenu({
  open,
  onClose,
  logoText,
  links,
}: {
  open: boolean;
  onClose: () => void;
  logoText: string;
  links: LinkItem[];
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col bg-black/95 p-8 md:hidden"
        >
          <div className="flex items-center justify-between">
            <Link href="/" onClick={onClose} className="text-xl font-bold tracking-wider">
              {logoText}
            </Link>
            <button type="button" onClick={onClose} aria-label="Close menu" className="p-2">
              <X className="h-6 w-6" />
            </button>
          </div>
          <ul className="mt-16 flex flex-col gap-6">
            {links.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <SmartLink
                  href={link.href}
                  onClick={onClose}
                  className="text-3xl font-semibold tracking-wide transition-colors hover:text-primary"
                >
                  {link.label}
                </SmartLink>
              </motion.li>
            ))}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
