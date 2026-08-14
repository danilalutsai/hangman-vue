import { computed, ref, type Ref } from "vue";

export function useLetters(word: Ref<string>) {
  const letters = ref<string[]>([]);
  const correctLetters = computed<string[]>(() => letters.value.filter(x => word.value.includes(x)));
  const wrongLetters = computed<string[]>(() => letters.value.filter(x => !word.value.includes(x)));
  const isLose = computed(() => wrongLetters.value.length === 6)
  const isWin = computed(() => [...word.value].every(x => correctLetters.value.includes(x)))

  function addLetter(key: string) {
    if (/[а-яА-ЯёЁ]/.test(key)) {
      letters.value.push(key.toLowerCase());
    }
  }

  function resetLetters() {
    letters.value = [];
  }

  return {
    letters,
    correctLetters,
    wrongLetters,
    isLose,
    isWin,
    addLetter,
    resetLetters,
  };
}
