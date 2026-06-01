<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { usePomodoro } from "../../composables/usePomodoro";
import { useTaskStore } from "../../stores/taskStore";
import { useUiStore } from "../../stores/uiStore";

const props = defineProps<{
  taskId: string;
  title: string;
  done?: boolean;
  active?: boolean;
  /** 仅 Doing 列可启动番茄钟 */
  pomodoroEnabled?: boolean;
}>();

const store = useTaskStore();
const ui = useUiStore();
const pomodoro = usePomodoro();

const editDraft = ref(props.title);
const editInputRef = ref<HTMLInputElement | null>(null);

const isSelected = computed(() => ui.selectedTaskId === props.taskId);
const isEditing = computed(() => ui.editingTaskId === props.taskId);

const pomodoroActive = computed(
  () => props.pomodoroEnabled && pomodoro.isActive(props.taskId),
);

const progressPercent = computed(() => Math.round(pomodoro.progressPercent.value));
const progressWidth = computed(() => `${pomodoro.progressPercent.value}%`);

watch(
  () => props.title,
  (value) => {
    if (!isEditing.value) {
      editDraft.value = value;
    }
  },
);

watch(isEditing, async (editing) => {
  if (editing) {
    editDraft.value = props.title;
    await nextTick();
    editInputRef.value?.focus();
    editInputRef.value?.select();
  }
});

function onCardClick() {
  ui.selectTask(props.taskId);
  if (!props.pomodoroEnabled || props.done || isEditing.value) {
    return;
  }
  pomodoro.toggle(props.taskId);
}

function onTitleDblClick() {
  ui.startEdit(props.taskId);
}

function commitEdit() {
  const ok = store.updateTaskTitle(props.taskId, editDraft.value);
  if (ok) {
    ui.stopEdit();
  }
}

function cancelEdit() {
  editDraft.value = props.title;
  ui.stopEdit();
}

function onEditKeydown(event: KeyboardEvent) {
  if (event.key === "Enter") {
    event.preventDefault();
    commitEdit();
  } else if (event.key === "Escape") {
    event.preventDefault();
    cancelEdit();
  }
}

function onDelete(event: Event) {
  event.stopPropagation();
  event.preventDefault();
  store.removeTask(props.taskId);
  if (ui.selectedTaskId === props.taskId) {
    ui.clearSelection();
  }
}
</script>

<template>
  <article
    :data-task-id="taskId"
    class="group transition-surface relative cursor-grab select-none overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 shadow-sm hover:shadow-md active:cursor-grabbing"
    :class="{
      'opacity-60': done,
      'ring-1 ring-[var(--accent)]/30': (active || isSelected) && !pomodoroActive && !isEditing,
      'pomodoro-breathe ring-2 ring-[var(--accent)]/40': pomodoroActive,
      'task-done-enter': done,
      'ring-2 ring-[var(--accent)]/50': isEditing,
    }"
    @click="onCardClick"
  >
    <span
      v-if="done"
      class="task-done-sparkle pointer-events-none absolute inset-0"
      aria-hidden="true"
    />

    <div class="relative z-10 flex items-start gap-2">
      <input
        v-if="isEditing"
        ref="editInputRef"
        v-model="editDraft"
        type="text"
        class="min-w-0 flex-1 select-text rounded-lg border border-[var(--accent)]/40 bg-[var(--bg)] px-2 py-1 text-sm text-[var(--text)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none"
        @click.stop
        @keydown="onEditKeydown"
        @blur="commitEdit"
      />
      <p
        v-else
        class="min-w-0 flex-1 text-sm leading-relaxed text-[var(--text)]"
        :class="{ 'line-through decoration-[var(--muted)]': done }"
        @dblclick.stop="onTitleDblClick"
      >
        {{ title }}
      </p>
      <button
        type="button"
        class="task-delete-btn"
        aria-label="删除任务"
        @click="onDelete"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="pointer-events-none size-3.5"
          aria-hidden="true"
        >
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <div
      v-if="pomodoroActive"
      class="relative mt-3 space-y-2"
      @click.stop
    >
      <div class="flex items-center justify-between gap-2">
        <span class="text-[10px] font-medium tracking-wide text-[var(--accent)] uppercase">
          专注中
        </span>
        <time class="font-mono-time text-sm font-medium text-[var(--text)]">
          {{ pomodoro.formattedRemaining }}
        </time>
      </div>
      <div
        class="h-1 overflow-hidden rounded-full bg-[var(--border)]"
        role="progressbar"
        :aria-valuenow="progressPercent"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          class="transition-surface h-full rounded-full bg-[var(--accent)]"
          :style="{ width: progressWidth }"
        />
      </div>
    </div>
  </article>
</template>
