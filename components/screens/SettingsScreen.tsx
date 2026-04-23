"use client";

import { SETTINGS_ITEMS } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

import { MenuList } from "../shared/MenuList";

export function SettingsScreen() {
  const submenuIndex = usePodStore((state) => state.submenuIndex);
  const current = SETTINGS_ITEMS[submenuIndex];

  return (
    <div className="flex h-full flex-col">
      <MenuList items={SETTINGS_ITEMS} selectedIndex={submenuIndex} />

      <div className="mt-auto rounded-[0.95rem] border border-black/8 bg-white/16 px-3 py-2.5">
        <p className="screen-copy text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--screen-muted)]">
          {current?.value}
        </p>
        <p className="mt-1 text-[0.8rem] leading-5 text-[color:var(--screen-ink)]/82">
          {current?.description}
        </p>
      </div>
    </div>
  );
}
