// The waveboard path at the bottom of the screen (the scroll indicator).
//
// shape: points the path passes through, left → right.
//   x: 0 = left edge, 1 = right edge (keep x increasing)
//   y: 0 = top of the path's band, 1 = bottom. The path starts low on the left and
//      climbs overall towards the right with ups and downs, because the journey is never straight.
// obstacles: things the skater hops over. `at` = position along the path (0–1).
//   kind: 'cone' | 'rock' | 'box' | 'rail'. `note` shows as a tooltip on hover.
// Section flags are NOT set here. They come from every element with a `data-checkpoint`
// attribute on the page (see src/components/home/*).

export type ObstacleKind = 'cone' | 'rock' | 'box' | 'rail';

export interface Obstacle {
  at: number;
  kind: ObstacleKind;
  note?: string;
}

export const journey: { shape: readonly (readonly [number, number])[]; obstacles: Obstacle[] } = {
  shape: [
    [0, 0.95],
    [0.07, 0.85],
    [0.14, 0.55],
    [0.22, 0.75],
    [0.31, 0.45],
    [0.4, 0.65],
    [0.5, 0.35],
    [0.6, 0.55],
    [0.7, 0.3],
    [0.8, 0.45],
    [0.9, 0.15],
    [1, 0.1],
  ],
  obstacles: [
    { at: 0.17, kind: 'cone', note: 'bugs' },
    { at: 0.4, kind: 'rock', note: 'rejections' },
    { at: 0.63, kind: 'box', note: 'deadlines' },
    { at: 0.85, kind: 'rail', note: 'learning curves' },
  ],
};
