import GameNotification from "@/components/GameNotification.vue";
import { ref } from "vue";

const notification = ref<InstanceType<typeof GameNotification> | null>(null);

export function useNotification() {
  function showNotification() {
    notification.value?.open()
    setTimeout(() => { notification.value?.close() }, 2000);
  }
  return {
    notification, 
    showNotification,
  };
}
