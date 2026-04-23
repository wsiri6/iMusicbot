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

      <div className="mt-auto px-1 pb-0.5">
        <p className="line-clamp-1 text-[0.72rem] leading-4 text-[color:var(--screen-ink)]/82">
          {current?.description}
        </p>
        <p className="mt-1 text-[0.66rem] text-[color:var(--screen-muted)]">
          滚动切换，按中键确认。
        </p>
      </div>
    </div>
  );
}
