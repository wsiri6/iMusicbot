"use client";

import { usePodStore } from "@/store/usePodStore";

import { ResultCard } from "../shared/ResultCard";

export function DetailScreen() {
  const currentResults = usePodStore((state) => state.currentResults);
  const currentResultIndex = usePodStore((state) => state.currentResultIndex);
  const result = currentResults[currentResultIndex];

  if (!result) {
    return null;
  }

  return (
    <div className="flex h-full flex-col">
      <ResultCard result={result} showTracks />
      <p className="mt-auto pt-3 text-[0.72rem] leading-5 text-[color:var(--screen-muted)]">
        Menu goes back. Bottom can save this mix.
      </p>
    </div>
  );
}
