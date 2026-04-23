"use client";

import { motion } from "framer-motion";

import { QUICK_PICKS } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

import { MenuList } from "../shared/MenuList";

export function QuickPicksScreen() {
  const screenState = usePodStore((state) => state.screenState);
  const submenuIndex = usePodStore((state) => state.submenuIndex);
  const activePrompt = usePodStore((state) => state.activePrompt);

  if (screenState === "thinking") {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
          className="mb-4 h-14 w-14 rounded-[1.2rem] border border-[color:var(--highlight)]/22 bg-[color:var(--highlight)]/10"
        />
        <h2 className="text-lg font-semibold text-[color:var(--screen-ink)]">
          Quick pick in motion...
        </h2>
        <p className="mt-2 max-w-[14rem] text-sm leading-5 text-[color:var(--screen-ink)]/78">
          {activePrompt}
        </p>
      </div>
    );
  }

  const current = QUICK_PICKS[submenuIndex];

  return (
    <div className="flex h-full flex-col">
      <MenuList items={QUICK_PICKS} selectedIndex={submenuIndex} />

      <div className="mt-auto rounded-[0.95rem] border border-black/8 bg-white/16 px-3 py-2.5">
        <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
          Shortcut
        </p>
        <p className="mt-1 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
          {current?.description}
        </p>
      </div>
    </div>
  );
}
