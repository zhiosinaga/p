export type SpotifyResourceType =
  | 'playlist'
  | 'album'
  | 'track'
  | 'artist'
  | 'episode'
  | 'show';

export interface ParsedSpotifyLink {
  type: SpotifyResourceType;
  id: string;
  embedUrl: string;
  openUrl: string;
}

const SPOTIFY_WEB_REGEX =
  /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|track|artist|episode|show)\/([a-zA-Z0-9]+)/i;

const SPOTIFY_URI_REGEX =
  /^spotify:(playlist|album|track|artist|episode|show):([a-zA-Z0-9]+)$/i;

/**
 * Mengubah link Spotify biasa (open.spotify.com/playlist/...) atau URI Spotify
 * menjadi URL embed resmi bertema gelap untuk pratinjau langsung di web.
 */
export function parseSpotifyLink(rawInput: string): ParsedSpotifyLink | null {
  const value = rawInput.trim();
  if (!value) return null;

  const webMatch = value.match(SPOTIFY_WEB_REGEX);
  const uriMatch = value.match(SPOTIFY_URI_REGEX);
  const match = webMatch || uriMatch;

  if (!match) return null;

  const type = match[1].toLowerCase() as SpotifyResourceType;
  const id = match[2];

  return {
    type,
    id,
    embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`,
    openUrl: `https://open.spotify.com/${type}/${id}`,
  };
}
