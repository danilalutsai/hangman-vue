<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { getRandomName } from '@/api/getRandomName';
import { useRandomWord } from '@/composables/useRandomWord';
import { useLetters } from '@/composables/useLetters';
import { useNotification } from '@/composables/useNotification';
import GameFigure from '@/components/GameFigure.vue';
import GameHeader from '@/components/GameHeader.vue';
import GameNotification from '@/components/GameNotification.vue';
import GamePopup from '@/components/GamePopup.vue';
import GameWord from '@/components/GameWord.vue';
import GameWrongLetters from '@/components/GameWrongLetters.vue';

const { word, getRandomWord } = useRandomWord()
const { notification, showNotification } = useNotification();
const { 
  letters, 
  correctLetters, 
  wrongLetters, 
  isWin, 
  isLose, 
  addLetter,
  resetLetters,
} = useLetters(word)

const popup = ref<InstanceType<typeof GamePopup> | null>(null);

watch(wrongLetters, () => {
  if (isLose.value) {
    popup.value?.open('lose');
  }
});

watch(correctLetters, () => {
  if (isWin.value) {
    popup.value?.open('win');
  }
});

async function restart(): Promise<void> {
  await getRandomWord();
  resetLetters();
  popup.value?.close();
}


// Destructure event.key -> { key }
window.addEventListener('keydown', ({ key }) => {
  if (isLose.value || isWin.value) {
    return;
  }

  if (letters.value.includes(key)) {
    showNotification();
  }

  addLetter(key);
})
</script>

<template>
  <GameHeader />
  <div class="game-container">
    <GameFigure :wrongLettersCount="wrongLetters.length" />
    <GameWrongLetters :wrongLetters="wrongLetters" />
    <GameWord :word="word" :correctLetters="correctLetters" />
  </div>

  <GamePopup ref="popup" :word="word" @restart="restart" />
  <GameNotification ref="notification" />
</template>

<style scoped></style>
