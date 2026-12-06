'use client';

// Floating "♪ Now playing" pill (bottom-right, above the skate rail).
// - Items come from src/content/music.ts. Each one is a tab (e.g. a song and a playlist).
// - The Spotify iframe loads only on the first click (keeps the page light).
// - It is NEVER unmounted after that, only collapsed visually, so music keeps playing while the
//   panel is closed and while navigating between pages. That's why it's mounted in the root layout.
//   (Switching tabs loads a different player, which stops the current song. That's expected.)
// - Hidden entirely when there are no valid items.

import { useState } from 'react';
import { Music2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { music, spotifyEmbed } from '@/content/music';

const players = music.items
  .map((item) => ({ label: item.label, embed: spotifyEmbed(item.url) }))
  .filter((p): p is { label: string; embed: { src: string; height: number } } => p.embed !== null);

export function SpotifyPill() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(0);

  if (players.length === 0) return null;
  const current = players[active];

  return (
    <div className="fixed bottom-[calc(var(--rail-h)+0.75rem)] right-4 z-40 flex flex-col items-end gap-2 md:right-6">
      <div
        className={cn(
          'w-[340px] max-w-[calc(100vw-2rem)] origin-bottom-right overflow-hidden rounded-2xl border border-border bg-black shadow-2xl transition-[opacity,transform] duration-300',
          open ? 'scale-100 opacity-100' : 'pointer-events-none h-0 scale-95 border-transparent opacity-0',
        )}
        aria-hidden={!open}
      >
        {players.length > 1 && (
          <div role="tablist" aria-label="Music" className="flex gap-1 border-b border-border p-1.5">
            {players.map((p, i) => (
              <button
                key={p.label}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  'flex-1 truncate rounded-lg px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors',
                  i === active ? 'bg-primary text-primary-foreground' : 'text-foreground/60 hover:text-foreground',
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}
        {loaded && (
          <iframe
            key={current.embed.src}
            title={`Spotify: ${current.label}`}
            src={current.embed.src}
            width="100%"
            height={current.embed.height}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="block border-0"
          />
        )}
      </div>
      <button
        type="button"
        onClick={() => {
          setLoaded(true);
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-label={open ? 'Hide music player' : 'Open music player'}
        className="flex items-center gap-2 rounded-full border border-border bg-black/80 px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground/80 backdrop-blur transition-colors hover:border-primary hover:text-primary"
      >
        {open ? <X className="h-4 w-4" /> : <Music2 className="h-4 w-4 text-primary" />}
        {open ? 'Hide' : music.buttonLabel}
      </button>
    </div>
  );
}
