<script setup lang="ts">
import { onMounted } from "vue";
import { useKeyboardShortcuts } from "../../composables/useKeyboardShortcuts";
import { useTaskStore } from "../../stores/taskStore";
import { useUiStore } from "../../stores/uiStore";
import TitleBar from "./TitleBar.vue";
import InboxColumn from "../columns/InboxColumn.vue";
import TodayColumn from "../columns/TodayColumn.vue";
import TimelineColumn from "../columns/TimelineColumn.vue";

const store = useTaskStore();
const ui = useUiStore();

useKeyboardShortcuts();

onMounted(() => {
  store.hydrate();
});

function onMainClick(event: MouseEvent) {
  const target = event.target as HTMLElement;
  if (target.closest("[data-task-id]") || target.closest("button") || target.closest("input, textarea, select")) {
    return;
  }
  ui.clearSelection();
}
</script>

<template>
  <div
    class="flex h-screen w-screen flex-col overflow-hidden bg-[var(--bg)] transition-surface"
  >
    <TitleBar />

    <main
      class="flex min-h-0 flex-1 gap-3 p-3"
      @click="onMainClick"
    >
      <div class="glass-panel w-[25%] min-w-0 overflow-hidden rounded-2xl">
        <InboxColumn />
      </div>

      <div class="glass-panel min-w-0 flex-[2] overflow-hidden rounded-2xl">
        <TodayColumn />
      </div>

      <div class="glass-panel w-[25%] min-w-0 overflow-hidden rounded-2xl">
        <TimelineColumn />
      </div>
    </main>
  </div>
</template>
