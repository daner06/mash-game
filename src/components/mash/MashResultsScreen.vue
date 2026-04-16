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

    <section class="story-section" aria-labelledby="story-heading">
      <h2 id="story-heading" class="story-heading">Your story</h2>
      <p v-if="storyError" class="story-error" role="alert">{{ storyError }}</p>
      <p v-if="storyGenerating && storyStatus" class="story-status" aria-live="polite">
        {{ storyStatus }}
      </p>
      <div v-if="storyText" class="story-text" role="article">{{ storyText }}</div>
      <div class="story-actions">
        <button
          v-if="!storyGenerating"
          class="btn-secondary"
          type="button"
          @click="emit('generate-story')"
        >
          {{ storyText ? 'Try another story' : 'Tell my story!' }}
        </button>
        <button
          v-else
          class="btn-secondary"
          type="button"
          disabled
          aria-busy="true"
        >
          <span class="spinner" aria-hidden="true" />
          Writing…
        </button>
      </div>
    </section>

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
  storyText: string
  storyGenerating: boolean
  storyError: string | null
  storyStatus: string
}>()

const emit = defineEmits<{
  'view-history': []
  'play-again': []
  'generate-story': []
}>()
</script>
