<template>
  <div class="mash-game">
    <MashNameScreen
      v-if="screen === 'name'"
      v-model:player-name="playerName"
      :history-count="history.length"
      @continue="submitName"
      @open-history="navigate('history')"
    />

    <MashSetupScreen
      v-else-if="screen === 'setup'"
      v-model:magic-number="magicNumber"
      :player-name="playerName"
      :categories="categories"
      :is-generating="isGenerating"
      @update-options="updateOptions"
      @suggest="autoFill"
      @start="startGame"
    />

    <MashEliminationPhase
      v-else-if="screen === 'elimination'"
      :magic-number="magicNumber"
      :current-step="currentStep"
      :categories="categories"
    />

    <MashResultsScreen
      v-else-if="screen === 'results'"
      :player-name="playerName"
      :categories="categories"
      @view-history="navigate('history')"
      @play-again="resetGame"
    />

    <MashHistoryScreen
      v-else-if="screen === 'history'"
      :entries="history"
      @remove="remove"
      @clear-all="clearAll"
      @back="goBack"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import type { EliminationStep, MashCategory } from '../types';
import { generateAllSuggestions } from '../lib/aiSuggestions';
import { useGameHistory } from '../lib/gameHistory';
import { buildEliminationSteps, parseOptions } from '../lib/elimination';
import { buildInitialCategories, resetCategories } from '../lib/categories';
import MashNameScreen from './mash/MashNameScreen.vue';
import MashSetupScreen from './mash/MashSetupScreen.vue';
import MashEliminationPhase from './mash/MashEliminationPhase.vue';
import MashResultsScreen from './mash/MashResultsScreen.vue';
import MashHistoryScreen from './mash/MashHistoryScreen.vue';
import '../styles/mash-game.css';

type Screen = 'name' | 'setup' | 'elimination' | 'results' | 'history';

const screen = ref<Screen>('name');
const prevScreen = ref<Screen>('name');

const playerName = ref('');
const magicNumber = ref(5);
const currentStep = ref<EliminationStep | null>(null);
const isGenerating = ref(false);
let eliminationInterval: number | null = null;

const { history, save, remove, clearAll } = useGameHistory();

const categories = reactive<MashCategory[]>(buildInitialCategories());

const navigate = (to: Screen) => {
  prevScreen.value = screen.value;
  screen.value = to;
};

const goBack = () => {
  screen.value = prevScreen.value === 'history' ? 'name' : prevScreen.value;
};

const submitName = () => {
  if (playerName.value) navigate('setup');
};

const updateOptions = (categoryIdx: number, value: string) => {
  const opts = parseOptions(value);
  if (opts.length >= 3) categories[categoryIdx]!.options = opts.slice(0, 6);
};

const autoFill = async () => {
  isGenerating.value = true;
  await new Promise((resolve) => setTimeout(resolve, 600));
  const suggestions = generateAllSuggestions();
  categories[0]!.options = suggestions.home;
  categories[1]!.options = suggestions.partner;
  categories[2]!.options = suggestions.kids;
  categories[3]!.options = suggestions.job;
  categories[4]!.options = suggestions.salary;
  categories[5]!.options = suggestions.car;
  isGenerating.value = false;
};

const startGame = () => {
  for (const cat of categories) cat.finalValue = null;
  navigate('elimination');

  const { steps, finalValues } = buildEliminationSteps(
    categories.map((c) => [...c.options]),
    magicNumber.value,
  );

  finalValues.forEach((val, i) => {
    categories[i]!.finalValue = val;
  });

  let stepIndex = 0;
  eliminationInterval = window.setInterval(() => {
    if (stepIndex >= steps.length) {
      if (eliminationInterval) clearInterval(eliminationInterval);
      save(
        playerName.value,
        categories.map((c) => ({ name: c.name, value: c.finalValue ?? '' })),
      );
      navigate('results');
      return;
    }
    const step = steps[stepIndex]!;
    currentStep.value = step;
    const cat = categories[step.categoryIndex]!;
    if (step.remainingOptionsCount > 0) {
      const idx = cat.options.indexOf(step.optionText);
      if (idx !== -1) cat.options.splice(idx, 1);
    }
    stepIndex++;
  }, 700);
};

const resetGame = () => {
  if (eliminationInterval) clearInterval(eliminationInterval);
  playerName.value = '';
  currentStep.value = null;
  resetCategories(categories);
  navigate('name');
};
</script>
