import { computed, ref } from "vue";

const POMODORO_SECONDS = 25 * 60;

const activeTaskId = ref<string | null>(null);
const remainingSeconds = ref(0);
let tickTimer: ReturnType<typeof setInterval> | null = null;

function clearTickTimer() {
  if (tickTimer) {
    clearInterval(tickTimer);
    tickTimer = null;
  }
}

function startTick() {
  clearTickTimer();
  tickTimer = setInterval(() => {
    if (remainingSeconds.value <= 1) {
      remainingSeconds.value = 0;
      activeTaskId.value = null;
      clearTickTimer();
      return;
    }
    remainingSeconds.value -= 1;
  }, 1000);
}

/** 任务完成或离开 Today 列时停止计时 */
export function stopPomodoro() {
  activeTaskId.value = null;
  remainingSeconds.value = 0;
  clearTickTimer();
}

/** 删除任务时，若正在专注则停止 */
export function stopPomodoroIfActive(taskId: string) {
  if (activeTaskId.value === taskId) {
    stopPomodoro();
  }
}

export function usePomodoro() {
  const formattedRemaining = computed(() => {
    const total = remainingSeconds.value;
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  });

  const progressPercent = computed(() => {
    if (!activeTaskId.value) {
      return 0;
    }
    return ((POMODORO_SECONDS - remainingSeconds.value) / POMODORO_SECONDS) * 100;
  });

  function isActive(taskId: string) {
    return activeTaskId.value === taskId;
  }

  function toggle(taskId: string) {
    if (activeTaskId.value === taskId) {
      stopPomodoro();
      return;
    }

    activeTaskId.value = taskId;
    remainingSeconds.value = POMODORO_SECONDS;
    startTick();
  }

  return {
    activeTaskId,
    remainingSeconds,
    formattedRemaining,
    progressPercent,
    isActive,
    toggle,
    stopPomodoro,
  };
}
