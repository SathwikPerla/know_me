'use client';

// Adapted from the 21st.dev "minimalist-hero" component.
// Changes vs. original:
//  - the portrait already contains the gold circle on pure #000, so the animated circle div is removed
//    and the hero background is forced to #000 so the image edges blend seamlessly
//  - image sizing rewritten for a 4:3 landscape image (was tuned for a tall cut-out)
//  - working mobile menu, next/link routing, a11y labels, sr-only <h1>, min-h-[100svh]
//  - icons are any component (react-icons or lucide), not only LucideIcon
//  - removed the 21st.dev CDN onError fallback

import { useCallback, useRef, useState, type ComponentType } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SmartLink } from '@/components/smart-link';
import { MenuButton, MobileMenu } from '@/components/mobile-menu';

export type IconComponent = ComponentType<{ className?: string }>;

export interface MinimalistHeroProps {
  logoText: string;
  navLinks: { label: string; href: string }[];
  eyebrow?: string;
  mainText: string;
  readMoreLink: string;
  readMoreLabel?: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  overlayText: { part1: string; part2: string };
  /** real page heading for screen readers / SEO (the big overlay words are decorative) */
  srTitle: string;
  socialLinks: { icon: IconComponent; href: string; label: string }[];
  locationText: string;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const MinimalistHero = ({
  logoText,
  navLinks,
  eyebrow,
  mainText,
  readMoreLink,
  readMoreLabel = 'Read More',
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  overlayText,
  srTitle,
  socialLinks,
  locationText,
  className,
}: MinimalistHeroProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Scroll-exit: as you scroll past the hero, the portrait shrinks and fades and the big words slide away.
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const wordsX = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-black p-6 font-sans text-foreground md:p-12 pb-[calc(var(--rail-h)+1rem)] md:pb-[calc(var(--rail-h)+1.5rem)]',
        className,
      )}
    >
      <h1 className="sr-only">{srTitle}</h1>

      {/* Header */}
      <header className="z-30 flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="text-xl font-bold tracking-wider">
            {logoText}
          </Link>
        </motion.div>
        <nav aria-label="Main" className="hidden items-center space-x-8 md:flex">
          {navLinks.map((link) => (
            <SmartLink
              key={link.label}
              href={link.href}
              className="text-sm font-medium tracking-widest text-foreground/60 transition-colors hover:text-foreground"
            >
              {link.label}
            </SmartLink>
          ))}
        </nav>
        <MenuButton onClick={() => setMenuOpen(true)} expanded={menuOpen} />
      </header>

      {/* Main content */}
      <div className="relative grid w-full max-w-7xl flex-grow grid-cols-1 items-center gap-8 py-8 md:grid-cols-[0.8fr_1.6fr_0.9fr] md:gap-0">
        {/* Left text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="z-20 order-2 text-center md:order-1 md:text-left"
        >
          {eyebrow && (
            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          )}
          <p className="mx-auto max-w-xs text-sm leading-relaxed text-foreground/80 md:mx-0">{mainText}</p>
          <SmartLink
            href={readMoreLink}
            className="mt-4 inline-block text-sm font-medium text-foreground underline decoration-primary underline-offset-4 transition-colors hover:text-primary"
          >
            {readMoreLabel}
          </SmartLink>
        </motion.div>

        {/* Center portrait (gold circle is part of the image) */}
        <motion.div style={reduce ? undefined : { scale: portraitScale, opacity: portraitOpacity }} className="relative order-1 flex items-center justify-center md:order-2">
          <motion.img
            src={imageSrc}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            fetchPriority="high"
            draggable={false}
            className="relative z-10 h-auto max-h-[78svh] w-auto max-w-full select-none object-contain"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          />
        </motion.div>

        {/* Right big words (decorative) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          style={reduce ? undefined : { x: wordsX }}
          className="z-20 order-3 flex items-center justify-center text-center md:-ml-[22%] md:justify-start md:text-left"
        >
          <p
            aria-hidden="true"
            className="text-[clamp(3.5rem,8vw,9rem)] font-heading font-bold leading-[0.9] tracking-tight text-foreground"
          >
            {overlayText.part1}
            <br />
            {overlayText.part2}
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="z-30 flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="flex items-center space-x-4"
        >
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <SmartLink
              key={label}
              href={href}
              ariaLabel={label}
              className="text-foreground/60 transition-colors hover:text-primary"
            >
              <Icon className="h-5 w-5" />
            </SmartLink>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="text-sm font-medium text-foreground/80"
        >
          {locationText}
        </motion.div>
      </footer>

      {/* Outside the header so `fixed` is not trapped by the motion transform */}
      <MobileMenu open={menuOpen} onClose={closeMenu} logoText={logoText} links={navLinks} />
    </section>
  );
};
