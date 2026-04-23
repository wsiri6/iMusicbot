"use client";

import { MAIN_MENU_ITEMS } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

import { MenuList } from "../shared/MenuList";

export function MenuScreen() {
  const mainMenuIndex = usePodStore((state) => state.mainMenuIndex);
  const current = MAIN_MENU_ITEMS[mainMenuIndex];

  return (
    <div className="flex h-full flex-col">
      <MenuList items={MAIN_MENU_ITEMS} selectedIndex={mainMenuIndex} />

      <div className="mt-auto rounded-[0.95rem] border border-black/8 bg-white/16 px-3 py-2.5">
        <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
          {current?.label}
        </p>
        <p className="mt-1 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
          {current?.description}
        </p>
        <p className="mt-2 text-[0.72rem] text-[color:var(--screen-muted)]">
          Scroll to navigate. Press center to select.
        </p>
      </div>
    </div>
  );
}
