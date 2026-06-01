import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { SortableEvent } from "sortablejs";
import { stopPomodoro, stopPomodoroIfActive } from "../composables/usePomodoro";
import { seedTasks } from "../data/mockTasks";
import type { Task, TaskStatus, TimelineGroup } from "../types/task";
import {
  formatTimelineDateLabel,
  formatTimelineTime,
  todayDateKey,
} from "../utils/date";

const STORAGE_KEY = "zendo-tasks-v1";

function sortByOrder(a: Task, b: Task) {
  return a.order - b.order;
}

function tasksForStatus(tasks: Task[], status: TaskStatus) {
  return tasks.filter((task) => task.status === status).sort(sortByOrder);
}

function reindexColumn(tasks: Task[], status: TaskStatus, orderedIds: string[]) {
  orderedIds.forEach((id, index) => {
    const task = tasks.find((item) => item.id === id);
    if (task) {
      task.order = index;
    }
  });

  tasks
    .filter((task) => task.status === status && !orderedIds.includes(task.id))
    .sort(sortByOrder)
    .forEach((task, index) => {
      task.order = orderedIds.length + index;
    });
}

function normalizeTasks(raw: Task[]): Task[] {
  return raw.map((task) => {
    const normalized: Task = {
      id: task.id,
      title: task.title,
      status: task.status,
      order: task.order,
    };
    if (task.status === "done" && task.completedAt) {
      normalized.completedAt = task.completedAt;
    }
    return normalized;
  });
}

function stampCompleted(task: Task) {
  task.completedAt = new Date().toISOString();
}

function clearCompleted(task: Task) {
  delete task.completedAt;
}

export const useTaskStore = defineStore("task", () => {
  const tasks = ref<Task[]>([]);
  const hydrated = ref(false);

  const inboxTasks = computed(() => tasksForStatus(tasks.value, "inbox"));
  const todoTasks = computed(() => tasksForStatus(tasks.value, "todo"));
  const doingTasks = computed(() => tasksForStatus(tasks.value, "doing"));
  const doneTasks = computed(() => tasksForStatus(tasks.value, "done"));

  const timelineGroups = computed<TimelineGroup[]>(() => {
    const completed = tasks.value
      .filter((task) => task.status === "done" && task.completedAt)
      .sort(
        (a, b) =>
          new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime(),
      );

    const groupMap = new Map<string, TimelineGroup>();

    for (const task of completed) {
      const iso = task.completedAt!;
      const dateKey = todayDateKey(new Date(iso));
      let group = groupMap.get(dateKey);
      if (!group) {
        group = {
          dateKey,
          label: formatTimelineDateLabel(dateKey),
          entries: [],
        };
        groupMap.set(dateKey, group);
      }
      group.entries.push({
        id: task.id,
        time: formatTimelineTime(iso),
        title: task.title,
        completedAt: iso,
      });
    }

    return [...groupMap.values()].sort((a, b) => b.dateKey.localeCompare(a.dateKey));
  });

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks.value));
  }

  function hydrate() {
    if (hydrated.value) {
      return;
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        tasks.value = normalizeTasks(JSON.parse(raw) as Task[]);
      } catch {
        tasks.value = seedTasks.map((task) => ({ ...task }));
        persist();
      }
    } else {
      tasks.value = seedTasks.map((task) => ({ ...task }));
      persist();
    }

    hydrated.value = true;
  }

  function addInboxTask(title: string) {
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }

    const inbox = inboxTasks.value;
    tasks.value.push({
      id: crypto.randomUUID(),
      title: trimmed,
      status: "inbox",
      order: inbox.length,
    });
    persist();
  }

  function updateTaskTitle(taskId: string, title: string) {
    const trimmed = title.trim();
    if (!trimmed) {
      return false;
    }

    const task = tasks.value.find((item) => item.id === taskId);
    if (!task) {
      return false;
    }

    task.title = trimmed;
    persist();
    return true;
  }

  function removeTask(taskId: string) {
    const task = tasks.value.find((item) => item.id === taskId);
    if (!task) {
      return;
    }

    stopPomodoroIfActive(taskId);

    const status = task.status;
    tasks.value = tasks.value.filter((item) => item.id !== taskId);

    const remainingIds = tasksForStatus(tasks.value, status).map((item) => item.id);
    reindexColumn(tasks.value, status, remainingIds);
    persist();
  }

  function applyStatusChange(task: Task, fromStatus: TaskStatus, toStatus: TaskStatus) {
    task.status = toStatus;
    if (toStatus === "done" && fromStatus !== "done") {
      stampCompleted(task);
      stopPomodoro();
    } else if (fromStatus === "done" && toStatus !== "done") {
      clearCompleted(task);
    } else if (fromStatus === "doing" && toStatus !== "doing") {
      stopPomodoro();
    }
  }

  function applyDragEnd(event: SortableEvent) {
    const taskId = event.item.dataset.taskId;
    const toStatus = (event.to as HTMLElement).dataset.status as TaskStatus | undefined;

    if (!taskId || !toStatus) {
      return;
    }

    const task = tasks.value.find((item) => item.id === taskId);
    if (!task) {
      return;
    }

    const fromStatus = task.status;
    const newIndex = event.newIndex ?? 0;

    if (fromStatus === toStatus) {
      const column = tasksForStatus(tasks.value, fromStatus);
      const oldIndex = column.findIndex((item) => item.id === taskId);
      if (oldIndex < 0) {
        return;
      }

      const orderedIds = column.map((item) => item.id);
      orderedIds.splice(oldIndex, 1);
      orderedIds.splice(newIndex, 0, taskId);
      reindexColumn(tasks.value, fromStatus, orderedIds);
    } else {
      applyStatusChange(task, fromStatus, toStatus);

      const sourceIds = tasksForStatus(tasks.value, fromStatus)
        .filter((item) => item.id !== taskId)
        .map((item) => item.id);
      reindexColumn(tasks.value, fromStatus, sourceIds);

      const targetIds = tasksForStatus(tasks.value, toStatus)
        .filter((item) => item.id !== taskId)
        .map((item) => item.id);
      targetIds.splice(newIndex, 0, taskId);
      reindexColumn(tasks.value, toStatus, targetIds);
    }

    persist();
  }

  return {
    tasks,
    hydrated,
    inboxTasks,
    todoTasks,
    doingTasks,
    doneTasks,
    timelineGroups,
    hydrate,
    persist,
    addInboxTask,
    updateTaskTitle,
    removeTask,
    applyDragEnd,
  };
});
