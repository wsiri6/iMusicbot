import { ChevronRight } from "lucide-react";

import { SCREEN_ROW_LIMIT } from "@/lib/constants";
import { getVisibleWindow } from "@/lib/navigation";
import type { MenuItem } from "@/lib/types";

type MenuListProps = {
  items: MenuItem[];
  selectedIndex: number;
};

export function MenuList({ items, selectedIndex }: MenuListProps) {
  const windowed = getVisibleWindow(items, selectedIndex, SCREEN_ROW_LIMIT);

  return (
    <ul className="space-y-0.5">
      {windowed.items.map((item, offset) => {
        const absoluteIndex = windowed.start + offset;
        const selected = absoluteIndex === selectedIndex;

        return (
          <li
            key={`${item.label}-${absoluteIndex}`}
            className={`screen-copy flex min-h-[1.95rem] items-center justify-between rounded-[0.8rem] px-2.5 py-1.5 text-[0.94rem] transition-colors ${
              selected
                ? "bg-[color:var(--highlight)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                : "text-[color:var(--screen-ink)]/92"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate font-medium">{item.label}</span>
            </div>
            <ChevronRight
              className={`h-4 w-4 shrink-0 ${
                selected ? "text-white/88" : "text-[color:var(--screen-muted)]"
              }`}
            />
          </li>
        );
      })}
    </ul>
  );
}
