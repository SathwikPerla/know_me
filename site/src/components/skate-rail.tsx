'use client';

// Custom scroll indicator: a pixel-art waveboarder rides a curved path along the bottom of
// the screen as the page scrolls.
// - Gold trail = how much of the page you've scrolled.
// - Flags = sections (any element with `data-checkpoint="Label"` and an `id`). Click to jump there.
// - Obstacles (from src/content/journey.ts) = the skater hops over them.
// - Drag the skater or the path to scrub; a click on the path jumps there.
// - Turns around when you scroll up and does an ollie at the very end.
// Performance: per-frame updates write `transform` through refs (no React re-render). The path
// geometry is computed in JS (no DOM measuring), so it only changes when the screen size changes.

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { usePathname } from 'next/navigation';
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import { journey, type ObstacleKind } from '@/content/journey';

type Pt = { x: number; y: number };
type Sample = { x: number; y: number; a: number }; // a = path angle in degrees
type Checkpoint = { id: string; label: string; at: number };

const SPRITE_SRC = '/images/skater/skater-pixel.png';
const SPRITE_RATIO = 140 / 144; // width / height of the sprite file
const N = 400; // arc-length samples along the path
const HOP_WINDOW = 0.03; // how early (as a fraction of the path) the skater starts hopping before an obstacle

const f1 = (n: number) => n.toFixed(1);

/** Smooth curve through the points (Catmull-Rom → cubic Bézier), plus evenly spaced samples by arc length. */
function buildJourney(shape: readonly (readonly [number, number])[], w: number, h: number, padX: number, band: number) {
  const P: Pt[] = shape.map(([nx, ny]) => ({ x: padX + nx * (w - 2 * padX), y: h - 6 - (1 - ny) * band }));
  let d = `M${f1(P[0].x)},${f1(P[0].y)}`;
  const dense: Pt[] = [P[0]];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = i > 0 ? P[i - 1] : P[i];
    const p1 = P[i];
    const p2 = P[i + 1];
    const p3 = i + 2 < P.length ? P[i + 2] : p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${f1(c1.x)},${f1(c1.y)} ${f1(c2.x)},${f1(c2.y)} ${f1(p2.x)},${f1(p2.y)}`;
    for (let k = 1; k <= 24; k++) {
      const t = k / 24;
      const u = 1 - t;
      dense.push({
        x: u * u * u * p1.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p2.x,
        y: u * u * u * p1.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p2.y,
      });
    }
  }
  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].x - dense[i - 1].x, dense[i].y - dense[i - 1].y));
  }
  const total = cum[cum.length - 1];
  const samples: Sample[] = [];
  let j = 0;
  for (let i = 0; i <= N; i++) {
    const target = (i / N) * total;
    while (j < dense.length - 2 && cum[j + 1] < target) j++;
    const seg = cum[j + 1] - cum[j] || 1;
    const k = Math.min(1, Math.max(0, (target - cum[j]) / seg));
    const a = dense[j];
    const b = dense[j + 1];
    samples.push({
      x: a.x + (b.x - a.x) * k,
      y: a.y + (b.y - a.y) * k,
      a: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI,
    });
  }
  return { d, samples, total };
}

function sampleAt(s: Sample[], f: number): Sample {
  const t = Math.min(1, Math.max(0, f)) * (s.length - 1);
  const i = Math.floor(t);
  const j = Math.min(s.length - 1, i + 1);
  const k = t - i;
  return { x: s[i].x + (s[j].x - s[i].x) * k, y: s[i].y + (s[j].y - s[i].y) * k, a: s[i].a + (s[j].a - s[i].a) * k };
}

/** Path fraction whose x is closest to `x` (the path always moves rightwards). */
function fractionAtX(s: Sample[], x: number): number {
  let lo = 0;
  let hi = s.length - 1;
  if (x <= s[lo].x) return 0;
  if (x >= s[hi].x) return 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (s[mid].x < x) lo = mid;
    else hi = mid;
  }
  return lo / (s.length - 1);
}

function ObstacleShape({ kind }: { kind: ObstacleKind }) {
  switch (kind) {
    case 'cone':
      return (
        <g>
          <path d="M-6 0 L6 0 L1.5 -13 L-1.5 -13 Z" fill="#fdc000" />
          <rect x={-4} y={-8} width={8} height={2} fill="#000" />
        </g>
      );
    case 'box':
      return (
        <g fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.5}>
          <rect x={-7} y={-13} width={14} height={13} rx={1} />
          <path d="M-7 -13 L7 0" />
        </g>
      );
    case 'rail':
      return (
        <path d="M-11 0 V-9 M11 0 V-9 M-14 -9 H14" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={2} strokeLinecap="round" />
      );
    case 'rock':
      return <path d="M-9 0 Q-8 -9 -1 -10 Q7 -10 9 0 Z" fill="rgba(255,255,255,0.35)" />;
  }
}

export function SkateRail() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, mass: 0.4 });

  const wrapRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const skaterRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const motionState = useRef({ last: 0, dir: 1, ollied: false, moveTimer: 0 });
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const [size, setSize] = useState({ w: 0, h: 0 });
  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>([]);
  const [reached, setReached] = useState(-1);
  const [scrollable, setScrollable] = useState(false);

  // Sizes follow the --rail-h CSS variable (72px mobile / 98px desktop, set in globals.css).
  const compact = size.h > 0 && size.h < 90;
  const spriteH = compact ? 38 : 52;
  const spriteW = Math.round(spriteH * SPRITE_RATIO);
  const band = compact ? 24 : 36;
  const hopH = compact ? 12 : 18;
  const poleH = compact ? 14 : 20;

  const geom = useMemo(() => {
    if (size.w === 0) return { d: '', samples: [] as Sample[], total: 0 };
    // Fewer bends on narrow screens so the slopes stay gentle.
    const shape = compact
      ? journey.shape.filter((_, i) => i % 2 === 0 || i === journey.shape.length - 1)
      : journey.shape;
    return buildJourney(shape, size.w, size.h, spriteW / 2 + 8, band);
  }, [size.w, size.h, compact, spriteW, band]);

  // Track the rail's own size.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Find section checkpoints. Re-measure when the layout changes (fonts, images, route change).
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollable(max > 8);
        const els = Array.from(document.querySelectorAll<HTMLElement>('[data-checkpoint]'));
        setCheckpoints(
          els.map((el) => ({
            id: el.id,
            label: el.dataset.checkpoint ?? '',
            at: max > 0 ? Math.min(1, Math.max(0, (el.getBoundingClientRect().top + window.scrollY) / max)) : 0,
          })),
        );
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [pathname]);

  const update = useCallback(
    (v: number) => {
      const s = geom.samples;
      const skater = skaterRef.current;
      const body = bodyRef.current;
      if (!s.length || !skater || !body) return;
      const st = motionState.current;

      const delta = v - st.last;
      if (Math.abs(delta) > 0.0005) st.dir = delta > 0 ? 1 : -1;
      st.last = v;

      // Hop over obstacles (nose up on the way in, nose down on the way out).
      let lift = 0;
      let tilt = 0;
      for (const o of journey.obstacles) {
        const dd = v - o.at;
        const t = 1 - Math.abs(dd) / HOP_WINDOW;
        if (t > 0) {
          lift = Math.max(lift, Math.sin((t * Math.PI) / 2) * hopH);
          tilt = (dd < 0 ? -1 : 1) * 8 * t;
        }
      }

      const p = sampleAt(s, v);
      skater.style.visibility = 'visible';
      skater.style.transform = `translate(${p.x - spriteW / 2}px, ${p.y - spriteH - lift}px) rotate(${p.a + tilt}deg) scaleX(${st.dir})`;
      if (trailRef.current) trailRef.current.style.strokeDashoffset = String(geom.total * (1 - v));

      // Bob while moving (CSS class; disabled under reduced motion in globals.css).
      body.classList.add('is-moving');
      window.clearTimeout(st.moveTimer);
      st.moveTimer = window.setTimeout(() => body.classList.remove('is-moving'), 160);

      // Ollie at the end.
      if (v > 0.995 && !st.ollied && !reduce) {
        st.ollied = true;
        body.classList.remove('is-ollie');
        void body.offsetWidth; // restart the CSS animation
        body.classList.add('is-ollie');
      }
      if (v < 0.97) st.ollied = false;

      let idx = -1;
      checkpoints.forEach((c, i) => {
        if (v + 0.002 >= c.at) idx = i;
      });
      setReached((prev) => (prev === idx ? prev : idx));
    },
    [geom, spriteW, spriteH, hopH, checkpoints, reduce],
  );

  useMotionValueEvent(progress, 'change', update);

  // Place the skater when the geometry changes (resize), without waiting for a scroll.
  useEffect(() => {
    const raf = requestAnimationFrame(() => update(progress.get()));
    return () => cancelAnimationFrame(raf);
  }, [update, progress]);

  const scrollToFraction = (f: number, behavior: ScrollBehavior) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: f * max, behavior });
  };
  const toFraction = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    return rect ? fractionAtX(geom.samples, clientX - rect.left) : 0;
  };
  const dragHandlers = {
    onPointerDown: (e: ReactPointerEvent<Element>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { x: e.clientX, moved: false };
    },
    onPointerMove: (e: ReactPointerEvent<Element>) => {
      if (!drag.current) return;
      if (Math.abs(e.clientX - drag.current.x) > 3) drag.current.moved = true;
      // 'instant' so the skater follows the finger (html has scroll-behavior: smooth).
      if (drag.current.moved) scrollToFraction(toFraction(e.clientX), 'instant');
    },
    onPointerUp: (e: ReactPointerEvent<Element>) => {
      if (drag.current && !drag.current.moved) scrollToFraction(toFraction(e.clientX), 'smooth');
      drag.current = null;
    },
    onPointerCancel: () => {
      drag.current = null;
    },
  };

  const jumpTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav
      ref={wrapRef}
      aria-label="Scroll progress and page sections"
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[var(--rail-h)] select-none bg-gradient-to-t from-black via-black/85 to-transparent',
        !scrollable && 'invisible',
      )}
    >
      {geom.samples.length > 0 && (
        <svg width={size.w} height={size.h} className="absolute inset-0 overflow-visible" aria-hidden="false">
          {/* Path, then the gold trail drawn over it */}
          <path d={geom.d} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={2} strokeLinecap="round" />
          <path
            ref={trailRef}
            d={geom.d}
            fill="none"
            stroke="#fdc000"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray={geom.total}
            strokeDashoffset={geom.total}
          />
          {/* Wide invisible hit area for click / drag along the path */}
          <path
            d={geom.d}
            fill="none"
            stroke="transparent"
            strokeWidth={28}
            className="cursor-pointer touch-none"
            style={{ pointerEvents: 'stroke' }}
            {...dragHandlers}
          />

          {journey.obstacles.map((o) => {
            const p = sampleAt(geom.samples, o.at);
            return (
              <g
                key={`${o.kind}-${o.at}`}
                transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.a)}) scale(${compact ? 0.8 : 1})`}
                style={{ pointerEvents: 'auto' }}
              >
                {o.note && <title>{o.note}</title>}
                <ObstacleShape kind={o.kind} />
              </g>
            );
          })}

          {checkpoints.map((c, i) => {
            const p = sampleAt(geom.samples, c.at);
            const on = i <= reached;
            return (
              <g
                key={c.id || c.label}
                role="button"
                tabIndex={0}
                aria-label={`Jump to ${c.label}`}
                transform={`translate(${f1(p.x)} ${f1(p.y)})`}
                className="group cursor-pointer outline-none"
                style={{ pointerEvents: 'auto' }}
                onClick={() => jumpTo(c.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    jumpTo(c.id);
                  }
                }}
              >
                <circle r={12} cy={-poleH / 2} fill="transparent" />
                <line x1={0} y1={0} x2={0} y2={-poleH} stroke="rgba(255,255,255,0.5)" strokeWidth={1.5} />
                <path
                  d={`M0 ${-poleH} L10 ${-poleH + 4} L0 ${-poleH + 8} Z`}
                  fill={on ? '#fdc000' : 'rgba(255,255,255,0.35)'}
                  className="transition-colors duration-300"
                />
                <text
                  x={0}
                  y={-poleH - 6}
                  textAnchor="middle"
                  className={cn(
                    'hidden font-mono text-[10px] uppercase tracking-widest md:block',
                    on ? 'fill-primary' : 'fill-foreground/50 group-hover:fill-foreground group-focus-visible:fill-foreground',
                  )}
                >
                  {c.label}
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {/* The skater (position/rotation written by `update` through the ref) */}
      <div
        ref={skaterRef}
        aria-hidden="true"
        className="pointer-events-auto absolute left-0 top-0 cursor-grab touch-none active:cursor-grabbing"
        style={{ width: spriteW, height: spriteH, transformOrigin: '50% 100%', willChange: 'transform', visibility: 'hidden' }}
        {...dragHandlers}
      >
        <div
          ref={bodyRef}
          className="skater-body h-full w-full"
          onAnimationEnd={(e) => e.currentTarget.classList.remove('is-ollie')}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SPRITE_SRC}
            alt=""
            width={spriteW}
            height={spriteH}
            draggable={false}
            className="h-full w-full drop-shadow-[0_0_6px_rgba(253,192,0,0.35)]"
          />
        </div>
      </div>
    </nav>
  );
}
