<template>
  <div id="app">
    <PrivacyPolicy v-if="showPrivacy" @close="showPrivacy = false" />
    <template v-else>
      <MashGame />
      <CookieNotice @open-privacy="showPrivacy = true" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import MashGame from './components/MashGame.vue';
import CookieNotice from './components/CookieNotice.vue';
import PrivacyPolicy from './components/PrivacyPolicy.vue';

const showPrivacy = ref(false);
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f9f9f9;
}
</style>
