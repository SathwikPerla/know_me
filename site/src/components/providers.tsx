'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';

// Respects the OS "reduce motion" setting for every framer-motion animation on the site.
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
