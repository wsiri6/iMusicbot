import type {
  AppMode,
  MainMenuItem,
  MemoryData,
  MixCategory,
  QuickPick,
  SettingItem,
} from "@/lib/types";

export const APP_NAME = "PodAgent";
export const BOOT_DURATION_MS = 1250;
export const LONG_PRESS_MS = 550;
export const THINKING_MS = 1100;
export const SCREEN_ROW_LIMIT = 5;
export const TEXT_INPUT_PLACEHOLDER = "Describe your vibe...";
export const DEFAULT_VOICE_PROMPT =
  "Give me a warm, steady mix for the next hour.";
export const RESULT_ACTIONS = ["View Tracks", "Remix", "Save"] as const;

export const MAIN_MENU_ITEMS: MainMenuItem[] = [
  {
    label: "Talk",
    mode: "talk",
    description: "Speak with the music agent.",
  },
  {
    label: "Mix",
    mode: "mix",
    description: "Generate a fresh playlist.",
  },
  {
    label: "Quick Picks",
    mode: "quickPicks",
    description: "Fast lanes for familiar moods.",
  },
  {
    label: "Memory",
    mode: "memory",
    description: "What the agent remembers.",
  },
  {
    label: "Settings",
    mode: "settings",
    description: "Input, voice, source, theme.",
  },
];

export const TALK_SUGGESTIONS = [
  "Make me a late-night coding mix",
  "I feel a bit overwhelmed today",
  "Give me a calm commute playlist",
];

export const MIX_CATEGORIES: MixCategory[] = [
  {
    key: "byMood",
    label: "By Mood",
    description: "Shape the emotional temperature.",
    options: ["Calm Down", "Lift the Room", "Late-Night Haze"],
  },
  {
    key: "byScene",
    label: "By Scene",
    description: "Score a specific moment.",
    options: ["Rainy Train", "After-Hours Drive", "Window Seat Dawn"],
  },
  {
    key: "forCoding",
    label: "For Coding",
    description: "Instant deep-focus setup.",
    directPrompt: "Build me a low-distraction coding mix for deep work.",
  },
  {
    key: "fromHistory",
    label: "From History",
    description: "Reassemble recent favorites.",
    options: ["Rain Walk Rewind", "Commute Reset", "Late Favorites"],
  },
  {
    key: "customPrompt",
    label: "Custom Prompt",
    description: "Describe the version of you you need right now.",
    customPrompt: true,
  },
];

export const QUICK_PICKS: QuickPick[] = [
  {
    key: "Tonight",
    label: "Tonight",
    description: "Dim lights, gentle momentum.",
  },
  {
    key: "Commute",
    label: "Commute",
    description: "Soft city rhythm for transit.",
  },
  {
    key: "Coding",
    label: "Coding",
    description: "Stay steady, stay absorbed.",
  },
  {
    key: "Random",
    label: "Random",
    description: "A pleasant left turn.",
  },
];

export const SETTINGS_ITEMS: SettingItem[] = [
  {
    label: "Input Mode",
    description: "Prefer typing or speak-first control.",
    value: "Hybrid",
  },
  {
    label: "Voice",
    description: "Mock voice profile for the MVP.",
    value: "Soft Neutral",
  },
  {
    label: "Data Source",
    description: "Results are generated from local mock data.",
    value: "Mock Library",
  },
  {
    label: "Theme",
    description: "Classic shell with LCD-inspired screen.",
    value: "Pearl White",
  },
  {
    label: "About",
    description: "A music AI agent living inside an iPod-inspired device.",
    value: "PodAgent MVP",
  },
];

export const MEMORY_DATA: MemoryData = {
  recentChats: [
    "Make me a playlist for rainy evenings",
    "I need calm songs for commuting",
    "Organize my late-night favorites",
  ],
  recentMixes: ["Midnight Coding", "Rain Walk", "Gentle Reboot"],
  musicProfile: {
    topMoods: ["Calm", "Nostalgic", "Focused"],
    favoriteStyles: ["Indie", "Ambient", "City Pop"],
    currentPhase: "More instrumental lately",
  },
};

export const MODE_LABELS: Record<AppMode, string> = {
  boot: "Boot",
  menu: "Main Menu",
  talk: "Talk",
  mix: "Mix",
  quickPicks: "Quick Picks",
  memory: "Memory",
  settings: "Settings",
};
