import { onMounted, ref } from "vue";
import { getRandomName } from "@/api/getRandomName";

export function useRandomWord() {
  const word = ref<string>('');

  async function getRandomWord() {
    try {
      const name = await getRandomName();
      word.value = name.toLowerCase();
    } catch (err) {
      console.error('Error fetching name. Error:', err);
      word.value = '';
    }
  }
  onMounted(() => {
    getRandomWord();
  })

  return {
    word, 
    getRandomWord
  }
}
