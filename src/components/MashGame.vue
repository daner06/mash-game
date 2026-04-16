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
      :suggest-status="suggestStatus"
      v-model:drafts="categoryDrafts"
      :setup-error="setupError"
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
      :story-text="storyText"
      :story-generating="storyGenerating"
      :story-error="storyError"
      :story-status="storyStatus"
      @view-history="navigate('history')"
      @play-again="resetGame"
      @generate-story="generateStory"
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
import { ref, reactive, watch } from 'vue';
import type { EliminationStep, MashCategory } from '../types';
import { MAX_OPTIONS_PER_CATEGORY, MIN_OPTIONS_PER_CATEGORY } from '../config/mashGame';
import { generateStoryWithWebLLM, generateSuggestionsWithWebLLM } from '../lib/webllmSuggestions';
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
const suggestStatus = ref('');
const setupError = ref<string | null>(null);
let eliminationInterval: number | null = null;

const { history, save, remove, clearAll, updateStory } = useGameHistory();

const currentHistoryId = ref<string | null>(null);
const storyText = ref('');
const storyGenerating = ref(false);
const storyError = ref<string | null>(null);
const storyStatus = ref('');

const categories = reactive<MashCategory[]>(buildInitialCategories());

const categoryDrafts = ref<string[]>(categories.map((c) => c.options.join(', ')));

watch(
  categoryDrafts,
  () => {
    setupError.value = null;
  },
  { deep: true },
);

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

const syncDraftsFromCategories = () => {
  categoryDrafts.value = categories.map((c) => c.options.join(', '));
};

const autoFill = async () => {
  isGenerating.value = true;
  suggestStatus.value = '';
  try {
    const suggestions = await generateSuggestionsWithWebLLM(playerName.value, (t) => {
      suggestStatus.value = t;
    });
    categories[0]!.options = suggestions.home;
    categories[1]!.options = suggestions.partner;
    categories[2]!.options = suggestions.kids;
    categories[3]!.options = suggestions.job;
    categories[4]!.options = suggestions.salary;
    categories[5]!.options = suggestions.car;
    syncDraftsFromCategories();
  } finally {
    isGenerating.value = false;
    suggestStatus.value = '';
  }
};

const startGame = () => {
  const parsed = categoryDrafts.value.map((draft) =>
    parseOptions(draft).slice(0, MAX_OPTIONS_PER_CATEGORY),
  );
  const firstShort = parsed.findIndex((opts) => opts.length < MIN_OPTIONS_PER_CATEGORY);
  if (firstShort !== -1) {
    const label = categories[firstShort]!.name;
    setupError.value = `Each category needs at least ${MIN_OPTIONS_PER_CATEGORY} values separated by commas. "${label}" only has ${parsed[firstShort]!.length} — add more (e.g. one, two, three).`;
    return;
  }
  setupError.value = null;
  parsed.forEach((opts, i) => {
    categories[i]!.options = opts;
  });
  for (const cat of categories) cat.finalValue = null;
  navigate('elimination');

  const { steps, finalValues } = buildEliminationSteps(
    categories.map((c) => [...c.options]),
    magicNumber.value,
  );

  let stepIndex = 0;
  eliminationInterval = window.setInterval(() => {
    if (stepIndex >= steps.length) {
      if (eliminationInterval) clearInterval(eliminationInterval);
      finalValues.forEach((val, i) => {
        categories[i]!.finalValue = val;
      });
      const entry = save(
        playerName.value,
        categories.map((c) => ({ name: c.name, value: c.finalValue ?? '' })),
      );
      currentHistoryId.value = entry.id;
      storyText.value = '';
      storyError.value = null;
      storyStatus.value = '';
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

const generateStory = async () => {
  storyError.value = null;
  const id = currentHistoryId.value;
  if (!id) {
    storyError.value = 'No saved result to attach the story to.';
    return;
  }
  storyGenerating.value = true;
  storyStatus.value = '';
  try {
    const results = categories.map((c) => ({
      name: c.name,
      value: c.finalValue ?? '',
    }));
    const text = await generateStoryWithWebLLM(playerName.value, results, (t) => {
      storyStatus.value = t;
    });
    storyText.value = text;
    updateStory(id, text);
  } catch (e) {
    storyError.value = e instanceof Error ? e.message : 'Could not generate story.';
  } finally {
    storyGenerating.value = false;
    storyStatus.value = '';
  }
};

const resetGame = () => {
  if (eliminationInterval) clearInterval(eliminationInterval);
  playerName.value = '';
  currentStep.value = null;
  currentHistoryId.value = null;
  storyText.value = '';
  storyError.value = null;
  storyStatus.value = '';
  resetCategories(categories);
  syncDraftsFromCategories();
  navigate('name');
};
</script>
