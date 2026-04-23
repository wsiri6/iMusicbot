"use client";

import { AnimatePresence, motion } from "framer-motion";

import { APP_NAME, MIX_CATEGORIES, MODE_LABELS } from "@/lib/constants";
import type { AppMode, PlaylistResult, ScreenState } from "@/lib/types";
import { usePodStore } from "@/store/usePodStore";

import { DesktopWindowChrome } from "../desktop/DesktopWindowChrome";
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
import { ClickWheel } from "./ClickWheel";
import { PodScreen } from "./PodScreen";

const isDesktopShell = process.env.NEXT_PUBLIC_DESKTOP_SHELL === "tauri";

function getScreenTitle(input: {
  appMode: AppMode;
  screenState: ScreenState;
  selectedMixCategory: ReturnType<typeof usePodStore.getState>["selectedMixCategory"];
}) {
  const { appMode, screenState, selectedMixCategory } = input;

  if (appMode === "mix" && selectedMixCategory) {
    return (
      MIX_CATEGORIES.find((category) => category.key === selectedMixCategory)?.label ?? "歌单"
    );
  }

  if (screenState === "detail") {
    return "曲目";
  }

  return MODE_LABELS[appMode];
}

function getScreenStatus(input: {
  screenState: ScreenState;
  currentResults: PlaylistResult[];
}) {
  const { screenState, currentResults } = input;

  if (screenState === "thinking") {
    return "载入中";
  }

  if (screenState === "listening") {
    return "语音";
  }

  if (screenState === "result") {
    return `${currentResults.length || 1} 个方案`;
  }

  if (screenState === "detail") {
    return "曲目";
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
    <div
      className={`relative z-10 flex justify-center ${
        isDesktopShell ? "w-full max-w-[420px]" : "w-full max-w-[380px]"
      }`}
    >
      <motion.section
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex aspect-[0.66] w-full flex-col rounded-[2.85rem] border border-[#8b8b8b]/85 bg-[radial-gradient(circle_at_32%_12%,_rgba(255,255,255,0.97),_rgba(232,232,232,0.94)_40%,_rgba(198,198,198,0.96)_72%,_rgba(166,166,166,0.98)_100%)] px-4 pb-6 pt-5 shadow-[inset_0_2px_0_rgba(255,255,255,0.88),inset_0_-16px_30px_rgba(0,0,0,0.1),0_22px_42px_rgba(73,73,73,0.22)] sm:px-5 sm:pb-7 sm:pt-6"
      >
        <div
          data-tauri-drag-region
          className="absolute inset-x-0 top-0 h-10 rounded-t-[2.85rem]"
        />
        <DesktopWindowChrome />

        <div className="mx-auto mt-1 w-full max-w-[338px]">
          <PodScreen
            title={getScreenTitle({ appMode, screenState, selectedMixCategory })}
            status={getScreenStatus({ screenState, currentResults })}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={screenKey}
                initial={{ opacity: 0, x: 6, y: 2 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: -6, y: -2 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="h-full"
              >
                <ScreenView />
              </motion.div>
            </AnimatePresence>
          </PodScreen>
        </div>

        <div className="mt-6 flex flex-1 items-center justify-center">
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
            className="pointer-events-none absolute -bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full border border-black/10 bg-white/90 px-4 py-2 text-sm font-medium text-[#2f2f2f] shadow-lg backdrop-blur"
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
