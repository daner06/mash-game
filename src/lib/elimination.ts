import type { EliminationStep } from '../types';

export interface CategorySnapshot {
  options: string[];
}

export interface EliminationResult {
  steps: EliminationStep[];
  finalValues: (string | null)[];
}

export const buildEliminationSteps = (
  categoryOptions: string[][],
  magicNumber: number,
): EliminationResult => {
  const workingCats = categoryOptions.map((opts) => [...opts]);
  const finalValues: (string | null)[] = workingCats.map(() => null);
  const steps: EliminationStep[] = [];

  let anyRemaining = true;
  while (anyRemaining) {
    anyRemaining = false;
    for (let i = 0; i < workingCats.length; i++) {
      const wc = workingCats[i]!;
      if (wc.length > 1) {
        anyRemaining = true;
        const indexToRemove = (magicNumber - 1) % wc.length;
        const removed = wc[indexToRemove]!;
        wc.splice(indexToRemove, 1);
        steps.push({
          categoryIndex: i,
          optionIndex: indexToRemove,
          optionText: removed,
          remainingOptionsCount: wc.length,
        });
      } else if (wc.length === 1 && finalValues[i] === null) {
        finalValues[i] = wc[0] ?? null;
      }
    }
  }

  return { steps, finalValues };
};

export const parseOptions = (raw: string): string[] =>
  raw
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
