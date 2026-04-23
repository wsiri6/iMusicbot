export type AppMode =
  | "boot"
  | "menu"
  | "talk"
  | "mix"
  | "quickPicks"
  | "memory"
  | "settings";

export type ScreenState =
  | "idle"
  | "typing"
  | "listening"
  | "thinking"
  | "result"
  | "detail";

export type MixCategoryKey =
  | "byMood"
  | "byScene"
  | "forCoding"
  | "fromHistory"
  | "customPrompt";

export type QuickPickKey = "Tonight" | "Commute" | "Coding" | "Random";

export type ResultSource = "talk" | "mix" | "quickPicks" | null;

export type TextInputContext = "talk" | "mix" | null;

export type PlaylistResult = {
  title: string;
  tags: string[];
  description: string;
  trackCount: number;
  tracks: string[];
};

export type MenuItem = {
  label: string;
  description?: string;
};

export type MainMenuItem = MenuItem & {
  mode: Exclude<AppMode, "boot" | "menu">;
};

export type MixCategory = MenuItem & {
  key: MixCategoryKey;
  options?: string[];
  directPrompt?: string;
  customPrompt?: boolean;
};

export type QuickPick = MenuItem & {
  key: QuickPickKey;
};

export type SettingItem = MenuItem & {
  value: string;
};

export type MemoryData = {
  recentChats: string[];
  recentMixes: string[];
  musicProfile: {
    topMoods: string[];
    favoriteStyles: string[];
    currentPhase: string;
  };
};

export type ToastMessage = {
  id: number;
  message: string;
};

export type PodSnapshot = {
  appMode: AppMode;
  screenState: ScreenState;
  mainMenuIndex: number;
  submenuIndex: number;
  selectedMixCategory: MixCategoryKey | null;
  currentResults: PlaylistResult[];
  currentResultIndex: number;
  resultSource: ResultSource;
  activePrompt: string;
  textInputContext: TextInputContext;
};
