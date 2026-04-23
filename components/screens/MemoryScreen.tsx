"use client";

import { MEMORY_DATA } from "@/lib/constants";
import { usePodStore } from "@/store/usePodStore";

import { SectionBlock } from "../shared/SectionBlock";

export function MemoryScreen() {
  const submenuIndex = usePodStore((state) => state.submenuIndex);

  return (
    <div className="flex h-full flex-col gap-3">
      <SectionBlock
        title="最近对话"
        active={submenuIndex === 0}
        lines={MEMORY_DATA.recentChats}
      />
      <SectionBlock
        title="最近歌单"
        active={submenuIndex === 1}
        lines={MEMORY_DATA.recentMixes}
      />
      <SectionBlock
        title="音乐画像"
        active={submenuIndex === 2}
        lines={[
          `高频情绪：${MEMORY_DATA.musicProfile.topMoods.join(" / ")}`,
          `偏好风格：${MEMORY_DATA.musicProfile.favoriteStyles.join(" / ")}`,
          `最近阶段：${MEMORY_DATA.musicProfile.currentPhase}`,
        ]}
      />
    </div>
  );
}
