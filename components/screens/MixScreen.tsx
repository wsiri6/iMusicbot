"use client";

import { motion } from "framer-motion";

import { MIX_CATEGORIES } from "@/lib/constants";
import type { MenuItem } from "@/lib/types";
import { usePodStore } from "@/store/usePodStore";

import { MenuList } from "../shared/MenuList";

export function MixScreen() {
  const screenState = usePodStore((state) => state.screenState);
  const submenuIndex = usePodStore((state) => state.submenuIndex);
  const selectedMixCategory = usePodStore((state) => state.selectedMixCategory);
  const activePrompt = usePodStore((state) => state.activePrompt);

  if (screenState === "thinking") {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <motion.div
          animate={{ scale: [0.95, 1.04, 0.95], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY }}
          className="mb-4 h-16 w-16 rounded-full border border-[color:var(--highlight)]/28 bg-[color:var(--highlight)]/12"
        />
        <h2 className="text-lg font-semibold text-[color:var(--screen-ink)]">
          Building your mix...
        </h2>
        <p className="mt-2 max-w-[14rem] text-sm leading-5 text-[color:var(--screen-ink)]/78">
          {activePrompt}
        </p>
      </div>
    );
  }

  if (!selectedMixCategory) {
    const current = MIX_CATEGORIES[submenuIndex];

    return (
      <div className="flex h-full flex-col">
        <MenuList items={MIX_CATEGORIES} selectedIndex={submenuIndex} />

        <div className="mt-auto rounded-[0.95rem] border border-black/8 bg-white/16 px-3 py-2.5">
          <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
            Mix Path
          </p>
          <p className="mt-1 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
            {current?.description}
          </p>
        </div>
      </div>
    );
  }

  const category = MIX_CATEGORIES.find((item) => item.key === selectedMixCategory);
  const items: MenuItem[] = (category?.options ?? []).map((option) => ({
    label: option,
  }));

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 rounded-[0.95rem] border border-black/8 bg-white/18 px-3 py-2.5">
        <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
          {category?.label}
        </p>
        <p className="mt-1 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
          Choose one route to move into generation.
        </p>
      </div>

      <MenuList items={items} selectedIndex={submenuIndex} />

      <p className="mt-auto text-[0.72rem] text-[color:var(--screen-muted)]">
        Menu returns to the previous layer.
      </p>
    </div>
  );
}
