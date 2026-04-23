"use client";

import { RESULT_ACTIONS } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

import { ResultCard } from "../shared/ResultCard";

const SOURCE_COPY = {
  talk: "Agent reply",
  mix: "Generated mix",
  quickPicks: "Quick pick result",
};

export function ResultScreen() {
  const currentResults = usePodStore((state) => state.currentResults);
  const currentResultIndex = usePodStore((state) => state.currentResultIndex);
  const resultSource = usePodStore((state) => state.resultSource);
  const activePrompt = usePodStore((state) => state.activePrompt);
  const result = currentResults[currentResultIndex];

  if (!result) {
    return null;
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3">
        <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
          {resultSource ? SOURCE_COPY[resultSource] : "Result"}
        </p>
        <p className="mt-1 line-clamp-2 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
          {activePrompt}
        </p>
      </div>

      <ResultCard
        result={result}
        candidateIndex={currentResultIndex}
        candidateCount={currentResults.length}
      />

      <div className="mt-auto">
        <div className="mt-3 flex flex-wrap gap-2">
          {RESULT_ACTIONS.map((action, index) => (
            <span
              key={action}
              className={`screen-copy rounded-full border px-2 py-1 text-[0.62rem] uppercase tracking-[0.16em] ${
                index === 0
                  ? "border-[color:var(--highlight)]/36 bg-white/36 text-[color:var(--screen-ink)]"
                  : "border-black/8 text-[color:var(--screen-muted)]"
              }`}
            >
              {action}
            </span>
          ))}
        </div>

        <p className="mt-3 text-[0.72rem] leading-5 text-[color:var(--screen-muted)]">
          Center views tracks. Left or right switches candidates. Bottom saves.
        </p>
      </div>
    </div>
  );
}
