"use client";

import { motion } from "framer-motion";

import { TALK_SUGGESTIONS } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

export function TalkScreen() {
  const screenState = usePodStore((state) => state.screenState);
  const activePrompt = usePodStore((state) => state.activePrompt);
  const runSuggestedTalk = usePodStore((state) => state.runSuggestedTalk);

  if (screenState === "thinking") {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.98, 1.03, 0.98] }}
          transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY }}
          className="mb-4 h-14 w-14 rounded-full border border-[color:var(--highlight)]/28 bg-[color:var(--highlight)]/10"
        />
        <h2 className="text-lg font-semibold text-[color:var(--screen-ink)]">
          Building your mix...
        </h2>
        <p className="mt-2 max-w-[14rem] text-sm leading-5 text-[color:var(--screen-ink)]/78">
          {activePrompt || "The agent is shaping a response."}
        </p>
      </div>
    );
  }

  if (screenState === "listening") {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <div className="flex items-end gap-1.5">
          {[18, 28, 22, 32, 18].map((height, index) => (
            <motion.span
              key={`${height}-${index}`}
              className="w-2 rounded-full bg-[color:var(--highlight)]/72"
              style={{ height }}
              animate={{ scaleY: [0.6, 1, 0.68] }}
              transition={{
                duration: 0.8,
                repeat: Number.POSITIVE_INFINITY,
                delay: index * 0.08,
              }}
            />
          ))}
        </div>
        <h2 className="mt-4 text-lg font-semibold text-[color:var(--screen-ink)]">
          Listening...
        </h2>
        <p className="mt-2 max-w-[14rem] text-sm leading-5 text-[color:var(--screen-ink)]/78">
          Hold center to speak. Release when you want the agent to begin.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="rounded-[1rem] border border-black/8 bg-white/18 px-3 py-3">
        <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
          Talk
        </p>
        <h2 className="mt-2 text-lg font-semibold text-[color:var(--screen-ink)]">
          A music agent with a calm voice.
        </h2>
        <p className="mt-2 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
          Press center to type. Hold center to speak. Suggestions stay short so
          the screen can breathe.
        </p>
      </div>

      <div className="mt-3 space-y-2">
        {TALK_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => void runSuggestedTalk(suggestion)}
            className="w-full rounded-[0.95rem] border border-black/8 bg-white/16 px-3 py-2.5 text-left text-[0.79rem] leading-5 text-[color:var(--screen-ink)] transition-colors hover:bg-white/28"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <p className="mt-auto text-[0.72rem] text-[color:var(--screen-muted)]">
        A playlist for this version of you.
      </p>
    </div>
  );
}
