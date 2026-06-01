<script setup lang="ts">
import { useTemplateRef } from "vue";
import { useColumnSortable } from "../../composables/useColumnSortable";
import type { TaskStatus } from "../../types/task";
import TaskCard from "./TaskCard.vue";

const props = defineProps<{
  label: string;
  status: TaskStatus;
  done?: boolean;
  active?: boolean;
}>();

const listRef = useTemplateRef<HTMLElement>("listRef");
const { columnList } = useColumnSortable(listRef, props.status);
</script>

<template>
  <section class="flex min-h-0 flex-1 flex-col gap-2">
    <header class="flex select-none items-center justify-between px-1">
      <h3 class="text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">
        {{ label }}
      </h3>
      <span class="font-mono-time text-[10px] text-[var(--muted)]">
        {{ columnList.length }}
      </span>
    </header>
    <div
      ref="listRef"
      :data-status="status"
      class="task-sortable-list flex min-h-[120px] flex-col gap-2 overflow-y-auto pr-0.5"
    >
      <TaskCard
        v-for="task in columnList"
        :key="task.id"
        :task-id="task.id"
        :title="task.title"
        :done="done"
        :active="active && !done"
        :pomodoro-enabled="status === 'doing'"
      />
    </div>
  </section>
</template>
