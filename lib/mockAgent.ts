import { THINKING_MS } from "@/lib/constants";
import type {
  MixCategoryKey,
  PlaylistResult,
  QuickPickKey,
} from "@/lib/types";

const TALK_LIBRARY: PlaylistResult[] = [
  {
    title: "深夜编码歌单",
    tags: ["专注", "柔和", "电子"],
    description: "一组低干扰的夜间工作声场，让思路慢慢沉下去。",
    trackCount: 12,
    tracks: ["夜行公路", "静电开花", "无声键位", "丝绒终端"],
  },
  {
    title: "温柔修复",
    tags: ["疗愈", "温暖", "独立"],
    description: "适合慢下来、缓口气、把自己重新安放好的歌。",
    trackCount: 10,
    tracks: ["纸色天空", "琥珀灯光", "小小浪头", "蓝色归途"],
  },
  {
    title: "城市安静线",
    tags: ["平静", "通勤", "梦流行"],
    description: "适合列车车窗、侧街路口和慢慢展开的一天。",
    trackCount: 11,
    tracks: ["玻璃清晨", "地铁蓝调", "柔软出口", "街角微灯"],
  },
  {
    title: "缓慢轨道",
    tags: ["回望", "怀旧", "氛围"],
    description: "一圈平稳的旋转，让人待在当下，又不觉得有压力。",
    trackCount: 9,
    tracks: ["淡色信号", "房间底噪", "港口微光", "半醒时分"],
  },
];

const QUICK_PICK_LIBRARY: Record<QuickPickKey, PlaylistResult> = {
  Tonight: {
    title: "霓虹余温",
    tags: ["夜晚", "微亮", "缓拍"],
    description: "夜深之后依然留着一点光泽和呼吸感的温度。",
    trackCount: 11,
    tracks: ["残影之后", "街面玻璃", "银色睡意", "夜色弧线"],
  },
  Commute: {
    title: "城市轻行",
    tags: ["通勤", "轻盈", "独立"],
    description: "适合在地点与地点之间，稳稳地穿过这一段日常。",
    trackCount: 10,
    tracks: ["站台敞开", "轻微车流", "掠过的标志", "闸机之后"],
  },
  Coding: {
    title: "深度专注模式",
    tags: ["专注", "器乐", "极简"],
    description: "线条清晰、情绪平稳，适合一直待在心流里。",
    trackCount: 13,
    tracks: ["静默内核", "构建队列", "灰色循环", "持续进程"],
  },
  Random: {
    title: "意外星期天",
    tags: ["随机", "温暖", "另类流行"],
    description: "像突然拐进一条舒服的小路，结果发现歌也想留下来。",
    trackCount: 8,
    tracks: ["星期天电流", "褪色地图", "蓝色小票", "金色走廊"],
  },
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cloneResult(result: PlaylistResult): PlaylistResult {
  return {
    ...result,
    tags: [...result.tags],
    tracks: [...result.tracks],
  };
}

function buildCandidates(base: PlaylistResult, seed: string) {
  const cleanSeed = seed.trim() || "此刻";

  return [
    cloneResult(base),
    {
      ...cloneResult(base),
      title: `${base.title} / 靠窗版`,
      tags: [base.tags[0], base.tags[1], "轻盈"],
      description: `${base.description} 这一版会更明亮一些，顺着“${cleanSeed}”慢慢展开。`,
      tracks: [...base.tracks.slice(1), "信号开花"],
    },
    {
      ...cloneResult(base),
      title: `${base.title} / 深夜版`,
      tags: [base.tags[0], "夜色", base.tags[2] ?? "柔和"],
      description: `${base.description} 这一版更深、更安静，也更适合夜里。`,
      trackCount: Math.max(base.trackCount - 1, 7),
      tracks: [base.tracks[0], ...base.tracks.slice(2), "低光时刻"],
    },
  ];
}

function chooseTalkBase(prompt: string) {
  const lowerPrompt = prompt.toLowerCase();

  if (
    lowerPrompt.includes("编码") ||
    lowerPrompt.includes("编程") ||
    lowerPrompt.includes("写代码") ||
    lowerPrompt.includes("专注") ||
    lowerPrompt.includes("深夜") ||
    lowerPrompt.includes("coding") ||
    lowerPrompt.includes("deep work") ||
    lowerPrompt.includes("late-night")
  ) {
    return TALK_LIBRARY[0];
  }

  if (
    lowerPrompt.includes("压力") ||
    lowerPrompt.includes("疲惫") ||
    lowerPrompt.includes("难受") ||
    lowerPrompt.includes("放松") ||
    lowerPrompt.includes("疗愈") ||
    lowerPrompt.includes("overwhelmed") ||
    lowerPrompt.includes("breathe") ||
    lowerPrompt.includes("gentle")
  ) {
    return TALK_LIBRARY[1];
  }

  if (
    lowerPrompt.includes("通勤") ||
    lowerPrompt.includes("地铁") ||
    lowerPrompt.includes("公交") ||
    lowerPrompt.includes("城市") ||
    lowerPrompt.includes("commute") ||
    lowerPrompt.includes("train") ||
    lowerPrompt.includes("city")
  ) {
    return TALK_LIBRARY[2];
  }

  return TALK_LIBRARY[3];
}

function chooseMixBase(
  categoryKey: MixCategoryKey,
  optionLabel?: string,
  prompt?: string,
) {
  const option = (optionLabel ?? "").toLowerCase();
  const customPrompt = (prompt ?? "").toLowerCase();

  if (categoryKey === "forCoding") {
    return QUICK_PICK_LIBRARY.Coding;
  }

  if (categoryKey === "customPrompt") {
    return chooseTalkBase(customPrompt);
  }

  if (categoryKey === "byMood") {
    if (option.includes("calm") || option.includes("静") || option.includes("慢慢")) {
      return TALK_LIBRARY[1];
    }

    if (option.includes("lift") || option.includes("提") || option.includes("状态")) {
      return {
        title: "轻盈提气",
        tags: ["明亮", "独立", "新鲜"],
        description: "状态会慢慢往上走，但不会把整个房间推得太吵。",
        trackCount: 11,
        tracks: ["破晓磁带", "松开的线头", "空气流动", "再亮一点"],
      };
    }

    return QUICK_PICK_LIBRARY.Tonight;
  }

  if (categoryKey === "byScene") {
    if (option.includes("rain") || option.includes("雨")) {
      return {
        title: "雨窗接收器",
        tags: ["下雨", "回望", "低保真"],
        description: "潮湿街道和缓慢路程，被整理成一条安静延伸的线。",
        trackCount: 10,
        tracks: ["冷色铁轨", "湿润玻璃", "掠过的霓虹", "伞面微光"],
      };
    }

    if (option.includes("drive") || option.includes("夜路") || option.includes("开车")) {
      return QUICK_PICK_LIBRARY.Tonight;
    }

    return TALK_LIBRARY[2];
  }

  if (categoryKey === "fromHistory") {
    if (option.includes("commute") || option.includes("通勤")) {
      return QUICK_PICK_LIBRARY.Commute;
    }

    if (option.includes("late") || option.includes("深夜")) {
      return TALK_LIBRARY[0];
    }

    return {
      title: "温柔重启",
      tags: ["熟悉", "柔和", "器乐"],
      description: "把熟悉的偏好重新拼了一次，变得更安静也更稳。",
      trackCount: 9,
      tracks: ["归返路径", "压低的金色", "纸灯亮起", "静止房间"],
    };
  }

  return TALK_LIBRARY[3];
}

export async function getTalkResults(prompt: string) {
  await delay(THINKING_MS + 160);
  return buildCandidates(chooseTalkBase(prompt), prompt);
}

export async function getMixResults(input: {
  categoryKey: MixCategoryKey;
  optionLabel?: string;
  prompt?: string;
}) {
  await delay(THINKING_MS + 220);
  const seed = input.prompt ?? input.optionLabel ?? input.categoryKey;
  return buildCandidates(
    chooseMixBase(input.categoryKey, input.optionLabel, input.prompt),
    seed,
  );
}

export async function getQuickPickResults(key: QuickPickKey) {
  await delay(THINKING_MS + 120);
  return buildCandidates(QUICK_PICK_LIBRARY[key], key);
}
