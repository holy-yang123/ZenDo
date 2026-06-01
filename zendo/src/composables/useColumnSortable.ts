import { useSortable } from "@vueuse/integrations/useSortable";
import { computed, shallowRef, watch, type Ref } from "vue";
import { useTaskStore } from "../stores/taskStore";
import type { Task, TaskStatus } from "../types/task";

function clearTextSelection() {
  window.getSelection()?.removeAllRanges();
}

function setDragging(active: boolean) {
  document.body.classList.toggle("zendo-dragging", active);
  if (active) {
    clearTextSelection();
  }
}

export function useColumnSortable(
  containerRef: Ref<HTMLElement | null>,
  status: TaskStatus,
) {
  const store = useTaskStore();
  const columnList = shallowRef<Task[]>([]);

  const storeList = computed(() => {
    switch (status) {
      case "inbox":
        return store.inboxTasks;
      case "todo":
        return store.todoTasks;
      case "doing":
        return store.doingTasks;
      case "done":
        return store.doneTasks;
    }
  });

  watch(
    storeList,
    (tasks) => {
      columnList.value = tasks.map((task) => ({ ...task }));
    },
    { immediate: true, deep: true },
  );

  useSortable(containerRef, columnList, {
    group: "zendo-tasks",
    delay: 180,
    delayOnTouchOnly: false,
    animation: 280,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    // 删除按钮不参与拖拽，且保留原生 click
    filter: ".task-delete-btn",
    preventOnFilter: false,
    onUpdate: () => {
      // 跨列与列内排序统一在 onEnd 中写入 store
    },
    onStart() {
      setDragging(true);
    },
    onEnd(event) {
      setDragging(false);
      clearTextSelection();
      store.applyDragEnd(event);
    },
  });

  return { columnList };
}
