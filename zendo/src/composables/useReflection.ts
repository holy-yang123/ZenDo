import { computed, onMounted, ref, watch } from "vue";
import { todayDateKey } from "../utils/date";

const REFLECTION_PREFIX = "zendo-reflection-";

const text = ref("");
const viewDateKey = ref(todayDateKey());
let persistTimer: ReturnType<typeof setTimeout> | null = null;
let mounted = false;

function storageKey(dateKey: string) {
  return `${REFLECTION_PREFIX}${dateKey}`;
}

export function listStoredReflectionDates(): string[] {
  const dates: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(REFLECTION_PREFIX)) {
      dates.push(key.slice(REFLECTION_PREFIX.length));
    }
  }
  return dates.sort().reverse();
}

function load(dateKey = viewDateKey.value) {
  viewDateKey.value = dateKey;
  text.value = localStorage.getItem(storageKey(dateKey)) ?? "";
}

function persist() {
  localStorage.setItem(storageKey(viewDateKey.value), text.value);
}

export function useReflection() {
  const storedDates = computed(() => {
    const today = todayDateKey();
    const dates = listStoredReflectionDates();
    if (!dates.includes(today)) {
      return [today, ...dates];
    }
    return dates;
  });

  function switchDate(dateKey: string) {
    if (dateKey === viewDateKey.value) {
      return;
    }
    persist();
    load(dateKey);
  }

  if (!mounted) {
    mounted = true;
    onMounted(() => {
      load(todayDateKey());
    });

    watch(text, () => {
      if (persistTimer) {
        clearTimeout(persistTimer);
      }
      persistTimer = setTimeout(() => {
        persist();
        persistTimer = null;
      }, 300);
    });
  }

  return { text, viewDateKey, storedDates, load, switchDate, persist };
}
