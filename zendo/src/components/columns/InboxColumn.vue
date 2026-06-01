<script setup lang="ts">
import { ref, useTemplateRef, watch } from "vue";
import { useColumnSortable } from "../../composables/useColumnSortable";
import { useTaskStore } from "../../stores/taskStore";
import { useUiStore } from "../../stores/uiStore";
import TaskCard from "../ui/TaskCard.vue";

const store = useTaskStore();
const ui = useUiStore();
const draft = ref("");

const inboxInputRef = useTemplateRef<HTMLInputElement>("inboxInputRef");
const listRef = useTemplateRef<HTMLElement>("listRef");
const { columnList } = useColumnSortable(listRef, "inbox");

function submitInboxTask() {
  store.addInboxTask(draft.value);
  draft.value = "";
}

watch(
  () => ui.inboxFocusNonce,
  async () => {
    inboxInputRef.value?.focus();
  },
);
</script>

<template>
  <section class="flex h-full min-h-0 flex-col gap-4 p-4">
    <header class="select-none">
      <p class="text-[11px] font-medium tracking-widest text-[var(--accent)] uppercase">
        Inbox
      </p>
      <h2 class="mt-0.5 text-lg font-semibold tracking-tight text-[var(--text)]">
        闪念收集
      </h2>
      <p class="mt-1 text-[10px] text-[var(--muted)]">
        <kbd class="kbd">Enter</kbd> 添加 · <kbd class="kbd">Ctrl</kbd>+<kbd class="kbd">N</kbd> 聚焦
      </p>
    </header>

    <input
      ref="inboxInputRef"
      v-model="draft"
      type="text"
      placeholder="记录闪念，按 Enter 添加…"
      aria-label="闪念输入框"
      class="transition-surface w-full select-text rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none"
      @keydown.enter.prevent="submitInboxTask"
    />

    <div
      ref="listRef"
      data-status="inbox"
      class="task-sortable-list flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto"
    >
      <TaskCard
        v-for="task in columnList"
        :key="task.id"
        :task-id="task.id"
        :title="task.title"
      />
    </div>
  </section>
</template>
