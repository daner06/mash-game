import { ref } from 'vue';

const STORAGE_KEY = 'mash-game-history';
const MAX_ENTRIES = 50;

export interface SavedResult {
  id: string;
  playerName: string;
  playedAt: string;
  results: { name: string; value: string }[];
  /** AI-generated fortune story; optional for older saves. */
  story?: string;
}

const readStorage = (): SavedResult[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedResult[]) : [];
  } catch {
    return [];
  }
};

const writeStorage = (entries: SavedResult[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

const history = ref<SavedResult[]>(readStorage());

export const useGameHistory = () => {
  const save = (playerName: string, results: { name: string; value: string }[]): SavedResult => {
    const entry: SavedResult = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      playerName,
      playedAt: new Date().toISOString(),
      results,
    };
    history.value = [entry, ...history.value].slice(0, MAX_ENTRIES);
    writeStorage(history.value);
    return entry;
  };

  const remove = (id: string): void => {
    history.value = history.value.filter((e) => e.id !== id);
    writeStorage(history.value);
  };

  const clearAll = (): void => {
    history.value = [];
    writeStorage([]);
  };

  const updateStory = (id: string, story: string): void => {
    const idx = history.value.findIndex((e) => e.id === id);
    if (idx === -1) return;
    const prev = history.value[idx]!;
    history.value = [
      ...history.value.slice(0, idx),
      { ...prev, story },
      ...history.value.slice(idx + 1),
    ];
    writeStorage(history.value);
  };

  return { history, save, remove, clearAll, updateStory };
};

export const formatPlayedAt = (iso: string): string =>
  new Date(iso).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
