import { THINKING_MS } from "@/lib/constants";
import type {
  MixCategoryKey,
  PlaylistResult,
  QuickPickKey,
} from "@/lib/types";

const TALK_LIBRARY: PlaylistResult[] = [
  {
    title: "Midnight Coding Mix",
    tags: ["Focused", "Soft", "Electronic"],
    description: "A low-distraction set for deep work after dark.",
    trackCount: 12,
    tracks: ["Night Drive", "Static Bloom", "Silent Keys", "Velvet Terminal"],
  },
  {
    title: "Soft Recovery",
    tags: ["Healing", "Warm", "Indie"],
    description: "Gentle songs for slowing down and breathing again.",
    trackCount: 10,
    tracks: ["Paper Skies", "Amber Light", "Small Waves", "Home in Blue"],
  },
  {
    title: "City Quiet Line",
    tags: ["Calm", "Commute", "Dream Pop"],
    description: "Soft motion for train windows, side streets, and slow starts.",
    trackCount: 11,
    tracks: ["Glass Morning", "Metro Blue", "Soft Exit", "Corner Light"],
  },
  {
    title: "Slow Orbit",
    tags: ["Reflective", "Nostalgic", "Ambient"],
    description: "A steady orbit of songs for feeling present without pressure.",
    trackCount: 9,
    tracks: ["Pale Signal", "Room Tone", "Harbor Glow", "Half Awake"],
  },
];

const QUICK_PICK_LIBRARY: Record<QuickPickKey, PlaylistResult> = {
  Tonight: {
    title: "Neon Afterglow",
    tags: ["Night", "Glossy", "Downtempo"],
    description: "Polished late-hour warmth with just enough pulse.",
    trackCount: 11,
    tracks: ["Afterimage", "Street Glass", "Silver Sleep", "Late Arc"],
  },
  Commute: {
    title: "Soft City Ride",
    tags: ["Transit", "Light", "Indie"],
    description: "A clean-moving soundtrack for the part of the day between places.",
    trackCount: 10,
    tracks: ["Open Platform", "Mild Traffic", "Passing Signs", "Turnstile"],
  },
  Coding: {
    title: "Deep Focus Mode",
    tags: ["Focus", "Instrumental", "Minimal"],
    description: "Linear, calm, and built for staying inside the flow state.",
    trackCount: 13,
    tracks: ["Quiet Kernel", "Build Queue", "Grey Loop", "Still Process"],
  },
  Random: {
    title: "Unexpected Sunday",
    tags: ["Random", "Warm", "Alt Pop"],
    description: "An easy little detour into songs you probably would have kept.",
    trackCount: 8,
    tracks: ["Sunday Wire", "Faded Map", "Blue Receipt", "Golden Hall"],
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
  const cleanSeed = seed.trim() || "gentle";

  return [
    cloneResult(base),
    {
      ...cloneResult(base),
      title: `${base.title} / Window Mix`,
      tags: [base.tags[0], base.tags[1], "Alt"],
      description: `${base.description} A slightly brighter cut shaped by "${cleanSeed}".`,
      tracks: [...base.tracks.slice(1), "Signal Bloom"],
    },
    {
      ...cloneResult(base),
      title: `${base.title} / After Hours`,
      tags: [base.tags[0], "Night", base.tags[2] ?? "Soft"],
      description: `${base.description} This alternate leans deeper and more nocturnal.`,
      trackCount: Math.max(base.trackCount - 1, 7),
      tracks: [base.tracks[0], ...base.tracks.slice(2), "Low Glow"],
    },
  ];
}

function chooseTalkBase(prompt: string) {
  const lowerPrompt = prompt.toLowerCase();

  if (
    lowerPrompt.includes("coding") ||
    lowerPrompt.includes("deep work") ||
    lowerPrompt.includes("late-night")
  ) {
    return TALK_LIBRARY[0];
  }

  if (
    lowerPrompt.includes("overwhelmed") ||
    lowerPrompt.includes("breathe") ||
    lowerPrompt.includes("gentle")
  ) {
    return TALK_LIBRARY[1];
  }

  if (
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
    if (option.includes("calm")) {
      return TALK_LIBRARY[1];
    }

    if (option.includes("lift")) {
      return {
        title: "Soft Lift Sequence",
        tags: ["Bright", "Indie", "Fresh"],
        description: "A clean rise in energy without turning the room loud.",
        trackCount: 11,
        tracks: ["Daybreak Tape", "Loose Ends", "Open Air", "Shine Again"],
      };
    }

    return QUICK_PICK_LIBRARY.Tonight;
  }

  if (categoryKey === "byScene") {
    if (option.includes("rainy")) {
      return {
        title: "Rain Window Receiver",
        tags: ["Rain", "Reflective", "Lo-Fi"],
        description: "Muted motion and wet streets, arranged into a slow burn.",
        trackCount: 10,
        tracks: ["Cold Rail", "Wet Glass", "Passing Neon", "Umbrella Light"],
      };
    }

    if (option.includes("drive")) {
      return QUICK_PICK_LIBRARY.Tonight;
    }

    return TALK_LIBRARY[2];
  }

  if (categoryKey === "fromHistory") {
    if (option.includes("commute")) {
      return QUICK_PICK_LIBRARY.Commute;
    }

    if (option.includes("late")) {
      return TALK_LIBRARY[0];
    }

    return {
      title: "Gentle Reboot",
      tags: ["Familiar", "Soft", "Instrumental"],
      description: "A familiar cluster rebuilt into a calmer, steadier arc.",
      trackCount: 9,
      tracks: ["Return Path", "Muted Gold", "Paper Lights", "Still Rooms"],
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
