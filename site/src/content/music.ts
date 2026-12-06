// Floating Spotify mini-player (bottom-right). Hidden while `items` is empty.
//
// Each item becomes a tab in the player. The first one opens by default.
// Paste any PUBLIC Spotify link (song, playlist or album): in Spotify, Share → Copy link.
// Your "Liked Songs" can't be embedded directly: copy them into a public playlist and use that link.
// Visitors logged into Spotify hear full songs; everyone else hears 30-second previews.

export interface MusicItem {
  label: string;
  url: string;
}

export const music: { buttonLabel: string; items: MusicItem[] } = {
  buttonLabel: 'Now playing',
  items: [
    { label: 'Running Up That Hill', url: 'https://open.spotify.com/track/1PtQJZVZIdWIYdARpZRDFO' },
    { label: 'My playlist', url: 'https://open.spotify.com/playlist/1phHmPWeuRykasiQVCVm7O' },
  ],
};

/** Turns a normal open.spotify.com share link into the embed URL + a good player height, or null. */
export function spotifyEmbed(url: string): { src: string; height: number } | null {
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|track|artist)\/([A-Za-z0-9]+)/);
  if (!m) return null;
  return {
    src: `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0`,
    // A single song gets the compact player; playlists and albums show their track list.
    height: m[1] === 'track' ? 152 : 352,
  };
}
