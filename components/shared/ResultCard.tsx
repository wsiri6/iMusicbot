import type { PlaylistResult } from "@/lib/types";

type ResultCardProps = {
  result: PlaylistResult;
  candidateIndex?: number;
  candidateCount?: number;
  showTracks?: boolean;
};

export function ResultCard({
  result,
  candidateIndex = 0,
  candidateCount = 1,
  showTracks = false,
}: ResultCardProps) {
  return (
    <article className="rounded-[1rem] border border-black/8 bg-white/30 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.34)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
            Playlist
          </p>
          <h3 className="mt-1 text-[1.05rem] font-semibold leading-5 text-[color:var(--screen-ink)]">
            {result.title}
          </h3>
        </div>
        <span className="screen-copy rounded-full border border-black/8 px-2 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--screen-muted)]">
          {candidateIndex + 1}/{candidateCount}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {result.tags.map((tag) => (
          <span
            key={tag}
            className="screen-copy rounded-full border border-black/8 bg-white/34 px-2 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--screen-muted)]"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-3 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/86">
        {result.description}
      </p>

      <div className="screen-copy mt-3 flex items-center justify-between text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--screen-muted)]">
        <span>{result.trackCount} tracks</span>
        <span>A playlist for this version of you</span>
      </div>

      {showTracks ? (
        <ul className="mt-3 space-y-2 border-t border-black/8 pt-3 text-[0.8rem] text-[color:var(--screen-ink)]">
          {result.tracks.map((track, index) => (
            <li key={track} className="flex items-center justify-between gap-3">
              <span className="truncate">
                {index + 1}. {track}
              </span>
              <span className="screen-copy text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--screen-muted)]">
                Track
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
