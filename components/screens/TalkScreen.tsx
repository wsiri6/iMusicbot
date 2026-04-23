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
          正在整理歌单…
        </h2>
        <p className="mt-2 max-w-[14rem] text-sm leading-5 text-[color:var(--screen-ink)]/78">
          {activePrompt || "音乐助理正在整理这一条回应。"}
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
          正在聆听…
        </h2>
        <p className="mt-2 max-w-[14rem] text-sm leading-5 text-[color:var(--screen-ink)]/78">
          按住中键说话，松开后开始生成结果。
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="rounded-[1rem] border border-black/8 bg-white/18 px-3 py-3">
        <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
          对话
        </p>
        <h2 className="mt-2 text-lg font-semibold text-[color:var(--screen-ink)]">
          一个会听情绪的音乐助理。
        </h2>
        <p className="mt-2 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
          按一下中键输入，长按中键说话。建议保持一句话，小屏会替你把它变成歌单。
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
        给此刻的你，一份刚刚好的歌单。
      </p>
    </div>
  );
}
