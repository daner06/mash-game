<template>
  <div class="cookie-notice-root">
    <Transition name="slide-up">
      <div
        v-if="showBanner === true"
        class="cookie-notice"
        role="dialog"
        aria-live="polite"
        aria-label="Cookie notice"
      >
        <p>
          This site stores game history in your browser's <strong>localStorage</strong>. No cookies,
          no tracking.
          <button type="button" class="privacy-link" @click="emit('open-privacy')">
            Privacy policy
          </button>
        </p>
        <button type="button" class="btn-accept" @click="accept">Got it</button>
      </div>
    </Transition>

    <div v-if="showBanner === false" class="privacy-footer">
      <button type="button" class="privacy-footer-link" @click="emit('open-privacy')">
        Privacy policy
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const STORAGE_KEY = 'mash-cookie-accepted'
const emit = defineEmits<{ 'open-privacy': [] }>()
const showBanner = ref<boolean | null>(null)

onMounted(() => {
  showBanner.value = !localStorage.getItem(STORAGE_KEY)
})

const accept = () => {
  localStorage.setItem(STORAGE_KEY, '1')
  showBanner.value = false
}
</script>

<style scoped>
.cookie-notice-root {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.cookie-notice {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #111;
  color: #fff;
  padding: clamp(10px, 3vw, 14px) clamp(12px, 4vw, 24px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 3vw, 20px);
  font-size: clamp(0.78rem, 2.5vw, 0.85rem);
  z-index: 1000;
  flex-wrap: wrap;
}

.cookie-notice p {
  margin: 0;
  color: #ccc;
  flex: 1;
  min-width: 0;
}

.cookie-notice strong {
  color: #fff;
}

.privacy-link {
  background: none;
  border: none;
  color: #aaa;
  font-size: inherit;
  font-family: inherit;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.privacy-link:hover {
  color: #fff;
}

.privacy-link:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
  border-radius: 2px;
}

.btn-accept {
  padding: 7px 16px;
  border-radius: 6px;
  border: 1.5px solid #fff;
  background: transparent;
  color: #fff;
  font-size: clamp(0.75rem, 2.5vw, 0.82rem);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: background 0.15s, color 0.15s;
  flex-shrink: 0;
}

.btn-accept:hover {
  background: #fff;
  color: #111;
}

.btn-accept:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.privacy-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 6px 16px;
  text-align: center;
  background: rgba(249, 249, 249, 0.92);
  border-top: 1px solid #e8e8e8;
  z-index: 50;
}

.privacy-footer-link {
  background: none;
  border: none;
  color: #888;
  font-size: clamp(0.7rem, 2vw, 0.78rem);
  font-family: inherit;
  cursor: pointer;
  padding: 4px 6px;
  text-decoration: underline;
  text-underline-offset: 2px;
  min-height: 28px;
}

.privacy-footer-link:hover {
  color: #111;
}

.privacy-footer-link:focus-visible {
  outline: 2px solid #111;
  outline-offset: 2px;
  border-radius: 2px;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
