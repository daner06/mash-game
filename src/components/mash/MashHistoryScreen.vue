<template>
  <div class="history-screen" role="main">
    <header>
      <h1>MASH</h1>
      <p class="subtitle">Past results</p>
    </header>

    <div v-if="entries.length === 0" class="history-empty" aria-live="polite">
      <p>No saved results yet.</p>
    </div>

    <ul v-else class="history-list" aria-label="Saved game results">
      <li v-for="entry in entries" :key="entry.id" class="history-card">
        <div class="history-card-header">
          <span class="history-name">{{ entry.playerName }}</span>
          <span class="history-date">{{ formatPlayedAt(entry.playedAt) }}</span>
          <button
            class="btn-delete"
            type="button"
            :aria-label="`Delete ${entry.playerName}'s result`"
            @click="emit('remove', entry.id)"
          >
            ✕
          </button>
        </div>
        <ul class="history-results" aria-label="`${entry.playerName}'s fortune`">
          <li v-for="r in entry.results" :key="r.name" class="history-result-row">
            <span class="history-result-label">{{ r.name }}</span>
            <span class="history-result-value">{{ r.value }}</span>
          </li>
        </ul>
        <div v-if="entry.story" class="history-story">
          <p class="history-story-label">Story</p>
          <p class="history-story-text">{{ entry.story }}</p>
        </div>
      </li>
    </ul>

    <div class="history-footer">
      <button v-if="entries.length" class="btn-ghost" type="button" @click="emit('clear-all')">
        Clear all
      </button>
      <button class="btn-primary" type="button" @click="emit('back')">Back</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SavedResult } from '../../lib/gameHistory'
import { formatPlayedAt } from '../../lib/gameHistory'

defineProps<{
  entries: SavedResult[]
}>()

const emit = defineEmits<{
  remove: [id: string]
  'clear-all': []
  back: []
}>()
</script>

<style scoped>
ul.history-list,
ul.history-results {
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>
