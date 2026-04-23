"use client";

import { create } from "zustand";

import {
  DEFAULT_VOICE_PROMPT,
  MAIN_MENU_ITEMS,
  MIX_CATEGORIES,
  QUICK_PICKS,
  SETTINGS_ITEMS,
  TALK_SUGGESTIONS,
} from "@/lib/constants";
import { getMixResults, getQuickPickResults, getTalkResults } from "@/lib/mockAgent";
import { createSnapshot, cycleIndex, restoreSnapshot } from "@/lib/navigation";
import type {
  AppMode,
  MixCategoryKey,
  PlaylistResult,
  PodSnapshot,
  ResultSource,
  ScreenState,
  TextInputContext,
  ToastMessage,
} from "@/lib/types";

type Direction = 1 | -1;

type PodStore = {
  appMode: AppMode;
  screenState: ScreenState;
  mainMenuIndex: number;
  submenuIndex: number;
  selectedMixCategory: MixCategoryKey | null;
  currentResults: PlaylistResult[];
  currentResultIndex: number;
  resultSource: ResultSource;
  activePrompt: string;
  isTextInputOpen: boolean;
  textInputContext: TextInputContext;
  historyStack: PodSnapshot[];
  toast: ToastMessage | null;
  requestToken: number;
  finishBoot: () => void;
  navigateWheel: (direction: Direction) => void;
  selectCenter: () => void;
  goBack: () => void;
  goHome: () => void;
  openTextInput: (context?: TextInputContext) => void;
  closeTextInput: () => void;
  submitTextPrompt: (prompt: string) => Promise<void>;
  startListening: () => void;
  finishListening: () => Promise<void>;
  shiftResult: (direction: Direction) => void;
  triggerBottomAction: () => void;
  runSuggestedTalk: (prompt: string) => Promise<void>;
};

let toastTimer: ReturnType<typeof setTimeout> | null = null;

function showToast(
  set: (partial: Partial<PodStore>) => void,
  message: string,
) {
  const toast = {
    id: Date.now(),
    message,
  };

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  set({ toast });

  toastTimer = setTimeout(() => {
    set({ toast: null });
  }, 1800);
}

function getMixCategory(key: MixCategoryKey | null) {
  return MIX_CATEGORIES.find((category) => category.key === key) ?? null;
}

function getSelectableCount(state: PodStore) {
  if (state.appMode === "menu") {
    return MAIN_MENU_ITEMS.length;
  }

  if (state.screenState !== "idle") {
    return 0;
  }

  if (state.appMode === "mix") {
    if (!state.selectedMixCategory) {
      return MIX_CATEGORIES.length;
    }

    return getMixCategory(state.selectedMixCategory)?.options?.length ?? 0;
  }

  if (state.appMode === "quickPicks") {
    return QUICK_PICKS.length;
  }

  if (state.appMode === "settings") {
    return SETTINGS_ITEMS.length;
  }

  if (state.appMode === "memory") {
    return 3;
  }

  return 0;
}

export const usePodStore = create<PodStore>((set, get) => {
  const setPartial = (partial: Partial<PodStore>) => set(() => partial);

  const cancelPending = () => get().requestToken + 1;

  const startThinking = (input: {
    prompt: string;
    source: Exclude<ResultSource, null>;
    snapshot: PodSnapshot;
  }) => {
    const token = get().requestToken + 1;

    set((state) => ({
      historyStack: [...state.historyStack, input.snapshot],
      screenState: "thinking",
      currentResults: [],
      currentResultIndex: 0,
      resultSource: input.source,
      activePrompt: input.prompt,
      isTextInputOpen: false,
      textInputContext: null,
      requestToken: token,
    }));

    return token;
  };

  const enterMode = (mode: Exclude<AppMode, "boot" | "menu">) => {
    const state = get();

    set((current) => ({
      historyStack: [...current.historyStack, createSnapshot(state)],
      appMode: mode,
      screenState: "idle",
      submenuIndex: 0,
      selectedMixCategory: null,
      currentResults: [],
      currentResultIndex: 0,
      resultSource: null,
      activePrompt: "",
      isTextInputOpen: false,
      textInputContext: null,
    }));
  };

  const runTalk = async (prompt: string) => {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt) {
      return;
    }

    const state = get();
    const snapshot = createSnapshot(state, {
      appMode: "talk",
      screenState: "idle",
      textInputContext: null,
    });
    const token = startThinking({
      prompt: trimmedPrompt,
      source: "talk",
      snapshot,
    });
    const results = await getTalkResults(trimmedPrompt);

    if (get().requestToken !== token) {
      return;
    }

    setPartial({
      appMode: "talk",
      screenState: "result",
      currentResults: results,
      currentResultIndex: 0,
      resultSource: "talk",
    });
  };

  const runMix = async (input: {
    categoryKey: MixCategoryKey;
    optionLabel?: string;
    prompt?: string;
  }) => {
    const state = get();
    const promptLabel = input.prompt ?? input.optionLabel ?? "Building your mix";
    const token = startThinking({
      prompt: promptLabel,
      source: "mix",
      snapshot: createSnapshot(state),
    });
    const results = await getMixResults(input);

    if (get().requestToken !== token) {
      return;
    }

    setPartial({
      appMode: "mix",
      screenState: "result",
      currentResults: results,
      currentResultIndex: 0,
      resultSource: "mix",
    });
  };

  const runQuickPick = async () => {
    const state = get();
    const quickPick = QUICK_PICKS[state.submenuIndex];

    if (!quickPick) {
      return;
    }

    const token = startThinking({
      prompt: quickPick.label,
      source: "quickPicks",
      snapshot: createSnapshot(state),
    });
    const results = await getQuickPickResults(quickPick.key);

    if (get().requestToken !== token) {
      return;
    }

    setPartial({
      appMode: "quickPicks",
      screenState: "result",
      currentResults: results,
      currentResultIndex: 0,
      resultSource: "quickPicks",
    });
  };

  return {
    appMode: "boot",
    screenState: "idle",
    mainMenuIndex: 0,
    submenuIndex: 0,
    selectedMixCategory: null,
    currentResults: [],
    currentResultIndex: 0,
    resultSource: null,
    activePrompt: "",
    isTextInputOpen: false,
    textInputContext: null,
    historyStack: [],
    toast: null,
    requestToken: 0,
    finishBoot: () =>
      setPartial({
        appMode: "menu",
        screenState: "idle",
        submenuIndex: 0,
        selectedMixCategory: null,
      }),
    navigateWheel: (direction) =>
      set((state) => {
        if (
          state.isTextInputOpen ||
          state.screenState === "typing" ||
          state.screenState === "thinking" ||
          state.screenState === "listening" ||
          state.screenState === "result" ||
          state.screenState === "detail"
        ) {
          return {};
        }

        const total = getSelectableCount(state);

        if (total <= 1) {
          return {};
        }

        if (state.appMode === "menu") {
          return {
            mainMenuIndex: cycleIndex(state.mainMenuIndex, direction, total),
          };
        }

        return {
          submenuIndex: cycleIndex(state.submenuIndex, direction, total),
        };
      }),
    selectCenter: () => {
      const state = get();

      if (state.screenState === "result") {
        set((current) => ({
          historyStack: [...current.historyStack, createSnapshot(state)],
          screenState: "detail",
        }));
        return;
      }

      if (state.screenState === "detail") {
        return;
      }

      if (state.appMode === "menu") {
        const target = MAIN_MENU_ITEMS[state.mainMenuIndex];

        if (target) {
          enterMode(target.mode);
        }

        return;
      }

      if (state.appMode === "talk" && state.screenState === "idle") {
        get().openTextInput("talk");
        return;
      }

      if (state.appMode === "mix" && state.screenState === "idle") {
        if (!state.selectedMixCategory) {
          const category = MIX_CATEGORIES[state.submenuIndex];

          if (!category) {
            return;
          }

          if (category.customPrompt) {
            get().openTextInput("mix");
            return;
          }

          if (category.directPrompt) {
            void runMix({
              categoryKey: category.key,
              prompt: category.directPrompt,
            });
            return;
          }

          set((current) => ({
            historyStack: [...current.historyStack, createSnapshot(state)],
            selectedMixCategory: category.key,
            submenuIndex: 0,
          }));
          return;
        }

        const category = getMixCategory(state.selectedMixCategory);
        const optionLabel = category?.options?.[state.submenuIndex];

        if (category && optionLabel) {
          void runMix({
            categoryKey: category.key,
            optionLabel,
          });
        }

        return;
      }

      if (state.appMode === "quickPicks" && state.screenState === "idle") {
        void runQuickPick();
        return;
      }

      if (state.appMode === "memory") {
        showToast(setPartial, "Memory is browse-only in this MVP.");
        return;
      }

      if (state.appMode === "settings") {
        const setting = SETTINGS_ITEMS[state.submenuIndex];
        showToast(setPartial, `${setting?.label ?? "Setting"} is preview-only.`);
      }
    },
    goBack: () => {
      const state = get();

      if (state.isTextInputOpen || state.screenState === "typing") {
        setPartial({
          isTextInputOpen: false,
          textInputContext: null,
          screenState: "idle",
        });
        return;
      }

      if (state.screenState === "listening") {
        setPartial({
          screenState: "idle",
          requestToken: cancelPending(),
        });
        return;
      }

      if (state.historyStack.length === 0) {
        if (state.appMode !== "menu") {
          setPartial({
            appMode: "menu",
            screenState: "idle",
            selectedMixCategory: null,
            submenuIndex: 0,
            requestToken: cancelPending(),
          });
        }
        return;
      }

      const previous = state.historyStack[state.historyStack.length - 1];

      set((current) => ({
        ...restoreSnapshot(previous),
        historyStack: current.historyStack.slice(0, -1),
        requestToken: cancelPending(),
        toast: current.toast,
      }));
    },
    goHome: () => {
      const state = get();

      setPartial({
        appMode: "menu",
        screenState: "idle",
        selectedMixCategory: null,
        submenuIndex: 0,
        historyStack: [],
        currentResults: [],
        currentResultIndex: 0,
        resultSource: null,
        activePrompt: "",
        isTextInputOpen: false,
        textInputContext: null,
        requestToken: state.requestToken + 1,
      });
    },
    openTextInput: (context) => {
      const state = get();
      const resolvedContext =
        context ?? (state.appMode === "mix" ? "mix" : state.appMode === "talk" ? "talk" : null);

      if (!resolvedContext) {
        return;
      }

      setPartial({
        isTextInputOpen: true,
        textInputContext: resolvedContext,
        screenState: "typing",
      });
    },
    closeTextInput: () =>
      setPartial({
        isTextInputOpen: false,
        textInputContext: null,
        screenState: "idle",
      }),
    submitTextPrompt: async (prompt) => {
      const state = get();
      const trimmedPrompt = prompt.trim();

      if (!trimmedPrompt) {
        return;
      }

      if (state.textInputContext === "mix") {
        void runMix({
          categoryKey: "customPrompt",
          prompt: trimmedPrompt,
        });
        return;
      }

      void runTalk(trimmedPrompt);
    },
    startListening: () => {
      const state = get();

      if (state.appMode !== "talk" || state.screenState !== "idle") {
        return;
      }

      setPartial({
        screenState: "listening",
        isTextInputOpen: false,
        textInputContext: null,
      });
    },
    finishListening: async () => {
      const state = get();

      if (state.appMode !== "talk" || state.screenState !== "listening") {
        return;
      }

      void runTalk(DEFAULT_VOICE_PROMPT);
    },
    shiftResult: (direction) =>
      set((state) => {
        if (state.screenState !== "result" || state.currentResults.length <= 1) {
          return {};
        }

        return {
          currentResultIndex: cycleIndex(
            state.currentResultIndex,
            direction,
            state.currentResults.length,
          ),
        };
      }),
    triggerBottomAction: () => {
      const state = get();
      const current = state.currentResults[state.currentResultIndex];

      if (
        (state.screenState === "result" || state.screenState === "detail") &&
        current
      ) {
        showToast(setPartial, `Saved ${current.title}`);
      }
    },
    runSuggestedTalk: async (prompt) => {
      const state = get();

      if (state.appMode !== "talk") {
        return;
      }

      const suggestion = prompt || TALK_SUGGESTIONS[0];
      void runTalk(suggestion);
    },
  };
});
