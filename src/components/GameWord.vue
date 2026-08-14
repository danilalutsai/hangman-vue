<script setup lang="ts">
interface Props {
  word: string;
  correctLetters: string[];
}

// Now the component <GameWord /> in App.vue awaits propetries word
defineProps<Props>();
</script>

<template>
  <div class="word">
    <!-- we use index as a key of span because there can be same letter in one word so -->
    <!-- they will have same key which we do not want -->
    <span v-for="(letter, index) in word" :key="index" class="letter">
      {{ correctLetters.includes(letter) ? letter : '' }}
    </span>
  </div>
</template>
