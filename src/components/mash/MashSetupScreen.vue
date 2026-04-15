<template>
  <div class="setup" role="main">
    <header>
      <h1>MASH</h1>
      <p class="subtitle">Hi {{ playerName }}, fill in your fate</p>
    </header>

    <div class="categories-grid" role="group" aria-label="Category options">
      <div v-for="(category, idx) in categories" :key="idx" class="category-block">
        <label :for="`cat-${idx}`">{{ category.name }}</label>
        <input
          :id="`cat-${idx}`"
          :value="category.options.join(', ')"
          :placeholder="category.placeholder"
          :aria-label="`${category.name} options, comma-separated`"
          @input="emit('update-options', idx, ($event.target as HTMLInputElement).value)"
        />
      </div>
    </div>

    <div class="controls">
      <div class="magic-number">
        <label for="magic-number">Magic number</label>
        <input
          id="magic-number"
          type="number"
          v-model.number="magicNumber"
          min="3"
          max="10"
          aria-describedby="magic-number-hint"
        />
        <span id="magic-number-hint" class="sr-only">Between 3 and 10</span>
      </div>
      <div class="actions">
        <button
          class="btn-secondary"
          type="button"
          :disabled="isGenerating"
          :aria-busy="isGenerating"
          aria-label="Generate AI suggestions"
          @click="emit('suggest')"
        >
          <span v-if="isGenerating" class="spinner" aria-hidden="true" />
          <span v-else>AI Suggest</span>
        </button>
        <button class="btn-primary" type="button" @click="emit('start')">Reveal my fate</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MashCategory } from '../../types'

defineProps<{
  playerName: string
  categories: MashCategory[]
  isGenerating: boolean
}>()

const magicNumber = defineModel<number>('magicNumber', { required: true })

const emit = defineEmits<{
  'update-options': [categoryIdx: number, value: string]
  suggest: []
  start: []
}>()
</script>

<style>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
