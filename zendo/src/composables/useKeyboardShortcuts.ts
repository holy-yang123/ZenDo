import { onMounted, onUnmounted } from "vue";
import { stopPomodoro } from "./usePomodoro";
import { useReflection } from "./useReflection";
import { useTaskStore } from "../stores/taskStore";
import { useUiStore } from "../stores/uiStore";
import { buildDailySummary } from "../utils/dailySummary";

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
}

export function useKeyboardShortcuts() {
  const store = useTaskStore();
  const ui = useUiStore();
  const reflection = useReflection();

  async function copyDailySummary() {
    const text = buildDailySummary(reflection.text.value, store.timelineGroups);
    if (!text) {
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error("复制失败", error);
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (isTypingTarget(event.target) && event.key !== "Escape") {
      return;
    }

    const key = event.key.toLowerCase();
    const mod = event.ctrlKey || event.metaKey;

    if (key === "escape") {
      if (ui.editingTaskId) {
        ui.stopEdit();
        event.preventDefault();
        return;
      }
      if (ui.selectedTaskId) {
        ui.clearSelection();
        event.preventDefault();
        return;
      }
      stopPomodoro();
      return;
    }

    if (mod && key === "n") {
      event.preventDefault();
      ui.focusInbox();
      return;
    }

    if (mod && event.shiftKey && key === "c") {
      event.preventDefault();
      void copyDailySummary();
      return;
    }

    if (event.key === "F2" && ui.selectedTaskId) {
      event.preventDefault();
      ui.startEdit(ui.selectedTaskId);
      return;
    }

    if (
      (event.key === "Delete" || event.key === "Backspace") &&
      ui.selectedTaskId &&
      !ui.editingTaskId
    ) {
      event.preventDefault();
      const id = ui.selectedTaskId;
      store.removeTask(id);
      ui.clearSelection();
    }
  }

  onMounted(() => {
    window.addEventListener("keydown", onKeyDown);
  });

  onUnmounted(() => {
    window.removeEventListener("keydown", onKeyDown);
  });

  return { copyDailySummary };
}
