import type {
  AppMode,
  MainMenuItem,
  MemoryData,
  MixCategory,
  QuickPick,
  SettingItem,
} from "@/lib/types";

export const APP_NAME = "音乐助理";
export const BOOT_DURATION_MS = 1250;
export const LONG_PRESS_MS = 550;
export const THINKING_MS = 1100;
export const SCREEN_ROW_LIMIT = 5;
export const TEXT_INPUT_PLACEHOLDER = "描述一下你现在想听的感觉…";
export const DEFAULT_VOICE_PROMPT =
  "给我来一组温暖、稳定、适合这一小时的歌。";
export const RESULT_ACTIONS = ["查看曲目", "再来一版", "保存"] as const;

export const MAIN_MENU_ITEMS: MainMenuItem[] = [
  {
    label: "对话",
    mode: "talk",
    description: "和音乐助理说说现在的情绪。",
  },
  {
    label: "歌单",
    mode: "mix",
    description: "生成一份新的播放列表。",
  },
  {
    label: "快速推荐",
    mode: "quickPicks",
    description: "熟悉场景的快捷入口。",
  },
  {
    label: "记忆",
    mode: "memory",
    description: "看看它记住了什么。",
  },
  {
    label: "设置",
    mode: "settings",
    description: "输入、语音、来源与主题。",
  },
];

export const TALK_SUGGESTIONS = [
  "给我一组适合深夜写代码的歌单",
  "今天有点被情绪压住了",
  "给我一份安静的通勤歌单",
];

export const MIX_CATEGORIES: MixCategory[] = [
  {
    key: "byMood",
    label: "按心情",
    description: "先决定这份歌单的情绪温度。",
    options: ["慢慢静下来", "把状态提起来", "深夜微雾"],
  },
  {
    key: "byScene",
    label: "按场景",
    description: "给某个具体时刻配上声音。",
    options: ["雨天列车", "下班夜路", "靠窗天亮"],
  },
  {
    key: "forCoding",
    label: "写代码",
    description: "直接进入专注工作模式。",
    directPrompt: "给我一组低干扰、适合深度工作的编码歌单。",
  },
  {
    key: "fromHistory",
    label: "从历史生成",
    description: "把最近偏爱的感觉重新拼起来。",
    options: ["雨夜散步回放", "通勤重置", "深夜收藏"],
  },
  {
    key: "customPrompt",
    label: "自定义描述",
    description: "描述一下你现在需要成为什么样子。",
    customPrompt: true,
  },
];

export const QUICK_PICKS: QuickPick[] = [
  {
    key: "Tonight",
    label: "今晚",
    description: "灯光调低，留一点柔和的推进感。",
  },
  {
    key: "Commute",
    label: "通勤",
    description: "适合穿过城市与车厢的轻节奏。",
  },
  {
    key: "Coding",
    label: "编码",
    description: "保持稳定，慢慢进入专注。",
  },
  {
    key: "Random",
    label: "随机",
    description: "来一次意料之外但舒服的转弯。",
  },
];

export const SETTINGS_ITEMS: SettingItem[] = [
  {
    label: "输入方式",
    description: "优先打字，还是优先用语音。",
    value: "混合",
  },
  {
    label: "语音",
    description: "MVP 阶段的语音人格预览。",
    value: "柔和中性",
  },
  {
    label: "数据来源",
    description: "当前结果来自本地 mock 数据。",
    value: "本地资料库",
  },
  {
    label: "主题",
    description: "经典机身与 LCD 风格小屏。",
    value: "银白经典",
  },
  {
    label: "关于",
    description: "一个住在 iPod 风格设备里的音乐助理。",
    value: "音乐助理 MVP",
  },
];

export const MEMORY_DATA: MemoryData = {
  recentChats: [
    "给我一份适合雨夜的歌单",
    "我想听一些安静的通勤歌",
    "帮我整理深夜收藏",
  ],
  recentMixes: ["深夜编码", "雨中散步", "温柔重启"],
  musicProfile: {
    topMoods: ["平静", "怀旧", "专注"],
    favoriteStyles: ["独立", "氛围", "城市流行"],
    currentPhase: "最近更偏向器乐",
  },
};

export const MODE_LABELS: Record<AppMode, string> = {
  boot: "启动",
  menu: "主菜单",
  talk: "对话",
  mix: "歌单",
  quickPicks: "快速推荐",
  memory: "记忆",
  settings: "设置",
};
