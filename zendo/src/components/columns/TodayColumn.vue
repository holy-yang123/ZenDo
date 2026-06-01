<script setup lang="ts">
import KanbanColumn from "../ui/KanbanColumn.vue";
</script>

<template>
  <section class="flex h-full min-h-0 flex-col gap-4 p-4">
    <header class="select-none">
      <p class="text-[11px] font-medium tracking-widest text-[var(--accent)] uppercase">
        Today
      </p>
      <h2 class="mt-0.5 text-lg font-semibold tracking-tight text-[var(--text)]">
        今日聚焦
      </h2>
    </header>

    <div class="task-sortable-list grid min-h-0 flex-1 grid-cols-3 gap-3">
      <KanbanColumn label="Todo" status="todo" />
      <KanbanColumn label="Doing" status="doing" :active="true" />
      <KanbanColumn label="Done" status="done" :done="true" />
    </div>
  </section>
</template>
