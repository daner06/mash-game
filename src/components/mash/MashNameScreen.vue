<template>
  <div class="name-screen" role="main">
    <header>
      <h1>MASH</h1>
      <p class="subtitle">Fortune Teller</p>
    </header>

    <div class="name-block">
      <label for="player-name">What's your name?</label>
      <input
        id="player-name"
        v-model.trim="playerName"
        type="text"
        placeholder="Enter your name"
        autocomplete="given-name"
        @keydown.enter="emit('continue')"
        autofocus
      />
    </div>

    <div class="name-actions">
      <button
        class="btn-primary"
        :disabled="!playerName"
        :aria-disabled="!playerName"
        @click="emit('continue')"
      >
        Continue
      </button>
    </div>

    <div v-if="historyCount > 0" class="past-results-teaser">
      <button class="btn-ghost" type="button" @click="emit('open-history')">
        View past results ({{ historyCount }})
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const playerName = defineModel<string>('playerName', { required: true })

defineProps<{
  historyCount: number
}>()

const emit = defineEmits<{
  continue: []
  'open-history': []
}>()
</script>
