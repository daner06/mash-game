export interface Category {
  name: string;
  options: string[];
  finalValue: string | null;
}

export interface MashCategory extends Category {
  key: string;
  placeholder: string;
}

export interface GameState {
  categories: Category[];
  currentNumber: number;
  eliminationSteps: EliminationStep[];
  isPlaying: boolean;
  isComplete: boolean;
}

export interface EliminationStep {
  categoryIndex: number;
  optionIndex: number;
  optionText: string;
  remainingOptionsCount: number;
}
