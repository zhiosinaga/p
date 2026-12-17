import {ExternalLink, Music2} from 'lucide-react';
import {useMemo} from 'react';
import {SpotifyPlaylistConfig} from '../data/interests.data';
import {parseSpotifyLink} from '../utils/spotify';

interface SpotifyPreviewCardProps {
  spotify: SpotifyPlaylistConfig;
}

export function SpotifyPreviewCard({spotify}: SpotifyPreviewCardProps) {
  const parsed = useMemo(() => parseSpotifyLink(spotify.url), [spotify.url]);

  return (
    <div className="mt-6 rounded-2xl bg-white/[0.03] border border-white/[0.09] p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs text-[#98989F]">
            <Music2 className="w-3.5 h-3.5 text-[#D4D4D8]" aria-hidden="true" />
            <span>Playlist Spotify · {spotify.curator}</span>
          </p>
          <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#F5F5F7]">
            {spotify.title}
          </h3>
          <p className="mt-0.5 text-xs text-[#98989F]">{spotify.mood}</p>
        </div>

        <a
          href={parsed?.openUrl || spotify.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-xl bg-[#F5F5F7] text-[#050505] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <span>Buka di Spotify</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {parsed ? (
        <div className="mt-4 rounded-xl overflow-hidden border border-white/10 bg-[#121212]">
          <iframe
            title={`Spotify Preview — ${spotify.title}`}
            src={parsed.embedUrl}
            width="100%"
            height={parsed.type === 'track' ? 152 : 352}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block w-full border-0"
          />
        </div>
      ) : (
        <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[#B4B4BC]">
          {spotify.tracksPreview.map((track, idx) => (
            <li key={track} className="flex items-center gap-3 py-1">
              <span className="font-mono-tabular text-xs text-[#7C7C84] w-5">
                0{idx + 1}
              </span>
              <span className="truncate">{track}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
