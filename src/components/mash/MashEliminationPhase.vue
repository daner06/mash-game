<template>
  <div class="elimination-phase" role="main" aria-live="polite" aria-atomic="true">
    <header>
      <h1>MASH</h1>
      <p class="subtitle">The fates decide…</p>
    </header>

    <div v-if="currentStep" class="step-card" aria-label="Current elimination">
      <p class="step-label">Counting {{ magicNumber }}</p>
      <p class="step-eliminated">{{ currentStep.optionText }}</p>
      <p class="step-from">
        eliminated from <strong>{{ categories[currentStep.categoryIndex]?.name }}</strong>
      </p>
    </div>

    <div class="categories-grid status-grid" role="group" aria-label="Category status">
      <div
        v-for="(cat, idx) in categories"
        :key="idx"
        class="cat-status"
        :aria-label="
          cat.finalValue != null
            ? `${cat.name}: ${cat.finalValue}`
            : `${cat.name}: ${cat.options.length} option${cat.options.length === 1 ? '' : 's'} remaining`
        "
      >
        <span class="cat-name" aria-hidden="true">{{ cat.name }}</span>
        <span v-if="cat.finalValue" class="cat-final" aria-hidden="true">{{ cat.finalValue }}</span>
        <Transition v-else name="cat-count" mode="out-in">
          <span
            :key="`${idx}-${cat.options.length}`"
            class="cat-remaining"
            aria-hidden="true"
          >
            {{ cat.options.length }} left
          </span>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { EliminationStep, MashCategory } from '../../types'

defineProps<{
  magicNumber: number
  currentStep: EliminationStep | null
  categories: MashCategory[]
}>()
</script>
