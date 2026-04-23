"use client";

import { MEMORY_DATA } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

import { SectionBlock } from "../shared/SectionBlock";

export function MemoryScreen() {
  const submenuIndex = usePodStore((state) => state.submenuIndex);

  return (
    <div className="flex h-full flex-col gap-3">
      <SectionBlock
        title="Recent Chats"
        active={submenuIndex === 0}
        lines={MEMORY_DATA.recentChats}
      />
      <SectionBlock
        title="Recent Mixes"
        active={submenuIndex === 1}
        lines={MEMORY_DATA.recentMixes}
      />
      <SectionBlock
        title="Music Profile"
        active={submenuIndex === 2}
        lines={[
          `Top moods: ${MEMORY_DATA.musicProfile.topMoods.join(" / ")}`,
          `Favorite styles: ${MEMORY_DATA.musicProfile.favoriteStyles.join(" / ")}`,
          `Current phase: ${MEMORY_DATA.musicProfile.currentPhase}`,
        ]}
      />
    </div>
  );
}
