<template>
  <div class="results" role="main">
    <header>
      <h1>MASH</h1>
      <p class="subtitle">{{ playerName }}'s destiny is sealed</p>
    </header>

    <div class="fortune-card" role="list" aria-label="Your fortune">
      <div
        v-for="category in categories"
        :key="category.name"
        class="result-row"
        role="listitem"
      >
        <span class="result-label">{{ category.name }}</span>
        <span class="result-value">{{ category.finalValue }}</span>
      </div>
    </div>

    <div class="result-actions">
      <button class="btn-secondary" type="button" @click="emit('view-history')">
        View history
      </button>
      <button class="btn-primary" type="button" @click="emit('play-again')">Play again</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MashCategory } from '../../types'

defineProps<{
  playerName: string
  categories: MashCategory[]
}>()

const emit = defineEmits<{
  'view-history': []
  'play-again': []
}>()
</script>
