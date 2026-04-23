import type { PlaylistResult, PodSnapshot } from "@/lib/types";

type SnapshotSource = PodSnapshot;

function cloneResults(results: PlaylistResult[]) {
  return results.map((result) => ({
    ...result,
    tags: [...result.tags],
    tracks: [...result.tracks],
  }));
}

export function cycleIndex(index: number, direction: 1 | -1, total: number) {
  if (total <= 0) {
    return 0;
  }

  return (index + direction + total) % total;
}

export function getVisibleWindow<T>(
  items: T[],
  activeIndex: number,
  limit = 5,
) {
  if (items.length <= limit) {
    return {
      start: 0,
      items,
    };
  }

  const maxStart = items.length - limit;
  const start = Math.min(Math.max(activeIndex - Math.floor(limit / 2), 0), maxStart);

  return {
    start,
    items: items.slice(start, start + limit),
  };
}

export function createSnapshot(
  source: SnapshotSource,
  overrides: Partial<PodSnapshot> = {},
): PodSnapshot {
  const snapshot: PodSnapshot = {
    appMode: source.appMode,
    screenState: source.screenState,
    mainMenuIndex: source.mainMenuIndex,
    submenuIndex: source.submenuIndex,
    selectedMixCategory: source.selectedMixCategory,
    currentResults: cloneResults(source.currentResults),
    currentResultIndex: source.currentResultIndex,
    resultSource: source.resultSource,
    activePrompt: source.activePrompt,
    textInputContext: source.textInputContext,
  };

  return {
    ...snapshot,
    ...overrides,
    currentResults: overrides.currentResults
      ? cloneResults(overrides.currentResults)
      : snapshot.currentResults,
  };
}

export function restoreSnapshot(snapshot: PodSnapshot) {
  return {
    ...snapshot,
    currentResults: cloneResults(snapshot.currentResults),
    isTextInputOpen: false,
  };
}
