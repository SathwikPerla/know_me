'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Pipeline } from '@/content/types';

// Vertical system diagram. As you scroll, a gold line fills downwards and each step lights up
// when the line reaches it.
export function PipelineFlow({ pipeline }: { pipeline: Pipeline }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const n = pipeline.steps.length;
  const [reached, setReached] = useState(-1);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = v <= 0 ? -1 : Math.min(n - 1, Math.floor(v * n));
    setReached((prev) => (prev === idx ? prev : idx));
  });

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50">{pipeline.title ?? 'How it works'}</p>
      <ol ref={listRef} className="relative mt-8">
        {/* track + gold fill */}
        <span aria-hidden="true" className="absolute bottom-6 left-[11px] top-3 w-px bg-border" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-6 left-[11px] top-3 w-px origin-top bg-primary"
          style={{ scaleY: fill }}
        />
        {pipeline.steps.map((step, i) => {
          const lit = i <= reached;
          return (
            <li key={step.label} className="relative flex min-h-[26vh] gap-6 pb-10 last:min-h-0 last:pb-0">
              <span
                aria-hidden="true"
                className={cn(
                  'relative z-10 mt-1 h-6 w-6 shrink-0 rounded-full border-2 transition-all duration-500',
                  lit ? 'border-primary bg-primary shadow-[0_0_18px_rgba(253,192,0,0.55)]' : 'border-border bg-black',
                )}
              />
              <div className={cn('transition-opacity duration-500', lit ? 'opacity-100' : 'opacity-40')}>
                <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</p>
                <h4 className="mt-1 text-2xl font-semibold">{step.label}</h4>
                <p className="mt-2 max-w-md text-foreground/75">{step.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {pipeline.loop && (
        <p className="mt-6 pl-12 font-mono text-xs text-foreground/50">↺ loops back to {pipeline.steps[0].label}</p>
      )}
    </div>
  );
}
