import { defineStore } from "pinia";
import { ref } from "vue";

export const useUiStore = defineStore("ui", () => {
  const selectedTaskId = ref<string | null>(null);
  const editingTaskId = ref<string | null>(null);
  const inboxFocusNonce = ref(0);

  function selectTask(taskId: string | null) {
    selectedTaskId.value = taskId;
  }

  function startEdit(taskId: string) {
    selectedTaskId.value = taskId;
    editingTaskId.value = taskId;
  }

  function stopEdit() {
    editingTaskId.value = null;
  }

  function clearSelection() {
    selectedTaskId.value = null;
    editingTaskId.value = null;
  }

  function focusInbox() {
    inboxFocusNonce.value += 1;
  }

  return {
    selectedTaskId,
    editingTaskId,
    inboxFocusNonce,
    selectTask,
    startEdit,
    stopEdit,
    clearSelection,
    focusInbox,
  };
});
