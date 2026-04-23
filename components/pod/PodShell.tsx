"use client";

import { AnimatePresence, motion } from "framer-motion";

import { APP_NAME, MIX_CATEGORIES, MODE_LABELS } from "@/lib/constants";
import type { AppMode, PlaylistResult, ScreenState } from "@/lib/types";
import { usePodStore } from "@/store/usePodStore";

import { ClickWheel } from "./ClickWheel";
import { PodScreen } from "./PodScreen";
import { TextInputOverlay } from "../overlays/TextInputOverlay";
import { VoiceOverlay } from "../overlays/VoiceOverlay";
import { BootScreen } from "../screens/BootScreen";
import { DetailScreen } from "../screens/DetailScreen";
import { MemoryScreen } from "../screens/MemoryScreen";
import { MenuScreen } from "../screens/MenuScreen";
import { MixScreen } from "../screens/MixScreen";
import { QuickPicksScreen } from "../screens/QuickPicksScreen";
import { ResultScreen } from "../screens/ResultScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { TalkScreen } from "../screens/TalkScreen";

function getScreenTitle(input: {
  appMode: AppMode;
  screenState: ScreenState;
  selectedMixCategory: ReturnType<typeof usePodStore.getState>["selectedMixCategory"];
}) {
  const { appMode, screenState, selectedMixCategory } = input;

  if (appMode === "mix" && selectedMixCategory) {
    return MIX_CATEGORIES.find((category) => category.key === selectedMixCategory)?.label ?? "Mix";
  }

  if (screenState === "detail") {
    return "Tracks";
  }

  return MODE_LABELS[appMode];
}

function getScreenStatus(input: {
  screenState: ScreenState;
  currentResults: PlaylistResult[];
}) {
  const { screenState, currentResults } = input;

  if (screenState === "thinking") {
    return "Building";
  }

  if (screenState === "listening") {
    return "Listening";
  }

  if (screenState === "result") {
    return `${currentResults.length || 1} Mixes`;
  }

  if (screenState === "detail") {
    return "Detail";
  }

  return APP_NAME;
}

function ScreenView() {
  const appMode = usePodStore((state) => state.appMode);
  const screenState = usePodStore((state) => state.screenState);

  if (appMode === "boot") {
    return <BootScreen />;
  }

  if (appMode === "menu") {
    return <MenuScreen />;
  }

  if (appMode === "talk") {
    if (screenState === "result") {
      return <ResultScreen />;
    }

    if (screenState === "detail") {
      return <DetailScreen />;
    }

    return <TalkScreen />;
  }

  if (appMode === "mix") {
    if (screenState === "result") {
      return <ResultScreen />;
    }

    if (screenState === "detail") {
      return <DetailScreen />;
    }

    return <MixScreen />;
  }

  if (appMode === "quickPicks") {
    if (screenState === "result") {
      return <ResultScreen />;
    }

    if (screenState === "detail") {
      return <DetailScreen />;
    }

    return <QuickPicksScreen />;
  }

  if (appMode === "memory") {
    return <MemoryScreen />;
  }

  return <SettingsScreen />;
}

export function PodShell() {
  const appMode = usePodStore((state) => state.appMode);
  const screenState = usePodStore((state) => state.screenState);
  const selectedMixCategory = usePodStore((state) => state.selectedMixCategory);
  const currentResultIndex = usePodStore((state) => state.currentResultIndex);
  const currentResults = usePodStore((state) => state.currentResults);
  const toast = usePodStore((state) => state.toast);
  const screenKey = `${appMode}-${screenState}-${selectedMixCategory ?? "root"}-${currentResultIndex}`;

  return (
    <div className="relative z-10 flex w-full max-w-[430px] justify-center">
      <motion.section
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="device-highlight relative flex aspect-[0.62] w-full flex-col rounded-[2.75rem] border border-[color:var(--device-edge)] bg-[linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(243,242,236,0.96)_48%,_rgba(233,232,226,0.98))] p-5 shadow-[0_40px_90px_rgba(95,92,82,0.16),0_18px_30px_rgba(88,86,76,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] sm:p-6"
      >
        <div className="mx-auto w-full max-w-[330px]">
          <PodScreen
            title={getScreenTitle({ appMode, screenState, selectedMixCategory })}
            status={getScreenStatus({ screenState, currentResults })}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={screenKey}
                initial={{ opacity: 0, x: 8, y: 4 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: -8, y: -4 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="h-full"
              >
                <ScreenView />
              </motion.div>
            </AnimatePresence>
          </PodScreen>
        </div>

        <div className="mt-5 flex flex-1 items-center justify-center">
          <ClickWheel />
        </div>
      </motion.section>

      <TextInputOverlay />
      <VoiceOverlay />

      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="pointer-events-none absolute -bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full border border-black/5 bg-white/90 px-4 py-2 text-sm font-medium text-[#28352f] shadow-lg backdrop-blur"
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
