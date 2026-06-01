<script setup lang="ts">
import { computed, ref } from "vue";
import { storeToRefs } from "pinia";
import { useReflection } from "../../composables/useReflection";
import { useTaskStore } from "../../stores/taskStore";
import { buildDailySummary } from "../../utils/dailySummary";
import { renderMarkdown } from "../../utils/markdown";
import { todayDateKey } from "../../utils/date";

const store = useTaskStore();
const { timelineGroups } = storeToRefs(store);
const { text: reflectionText, viewDateKey, storedDates, switchDate } = useReflection();

const reflectionMode = ref<"edit" | "preview">("edit");
const copyHint = ref("");

const previewHtml = computed(() => renderMarkdown(reflectionText.value));

const hasTimeline = computed(() =>
  timelineGroups.value.some((group) => group.entries.length > 0),
);

const viewDateLabel = computed(() => {
  const key = viewDateKey.value;
  if (key === todayDateKey()) {
    return "今天";
  }
  const [y, m, d] = key.split("-");
  return y && m && d ? `${y}年${m}月${d}日` : key;
});

async function onCopySummary() {
  const summary = buildDailySummary(reflectionText.value, store.timelineGroups);
  if (!summary) {
    return;
  }
  try {
    await navigator.clipboard.writeText(summary);
    copyHint.value = "已复制到剪贴板";
  } catch (error) {
    console.error("复制失败", error);
    copyHint.value = "复制失败";
  }
  setTimeout(() => {
    copyHint.value = "";
  }, 2000);
}
</script>

<template>
  <section class="flex h-full min-h-0 flex-col gap-4 p-4">
    <header class="select-none">
      <p class="text-[11px] font-medium tracking-widest text-[var(--accent)] uppercase">
        Timeline
      </p>
      <h2 class="mt-0.5 text-lg font-semibold tracking-tight text-[var(--text)]">
        完成轨迹
      </h2>
      <p class="mt-1 text-[10px] text-[var(--muted)]">按日期保留全部完成记录</p>
    </header>

    <ol class="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
      <li
        v-if="!hasTimeline"
        class="rounded-2xl border border-dashed border-[var(--border)] px-3 py-6 text-center text-xs text-[var(--muted)]"
      >
        将任务拖入 Done 后，会按完成日期记录在这里
      </li>

      <template v-for="group in timelineGroups" :key="group.dateKey">
        <li class="sticky top-0 z-[1] py-0.5">
          <span
            class="inline-block rounded-lg bg-[var(--card)] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[var(--accent)] uppercase"
          >
            {{ group.label }}
          </span>
        </li>
        <li
          v-for="(entry, index) in group.entries"
          :key="entry.id"
          class="timeline-enter relative flex gap-3 pb-5 pl-1"
        >
          <div class="flex flex-col items-center">
            <span class="mt-1.5 size-2 shrink-0 rounded-full bg-[var(--accent)]" />
            <span
              v-if="index < group.entries.length - 1"
              class="mt-1 w-px flex-1 bg-[var(--border)]"
            />
          </div>
          <div class="min-w-0 pt-0.5">
            <time class="font-mono-time text-[11px] text-[var(--muted)]">{{ entry.time }}</time>
            <p class="mt-1 text-sm leading-relaxed text-[var(--text)]">
              {{ entry.title }}
            </p>
          </div>
        </li>
      </template>
    </ol>

    <div class="shrink-0 space-y-2 border-t border-[var(--border)] pt-3">
      <div class="flex items-center justify-between gap-2">
        <label for="reflection" class="text-xs font-medium text-[var(--muted)]">
          每日复盘
        </label>
        <div class="flex items-center gap-1">
          <button
            type="button"
            class="reflection-tab"
            :class="{ 'reflection-tab--active': reflectionMode === 'edit' }"
            @click="reflectionMode = 'edit'"
          >
            编辑
          </button>
          <button
            type="button"
            class="reflection-tab"
            :class="{ 'reflection-tab--active': reflectionMode === 'preview' }"
            @click="reflectionMode = 'preview'"
          >
            预览
          </button>
        </div>
      </div>

      <select
        :value="viewDateKey"
        class="transition-surface w-full select-text rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--text)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none"
        aria-label="选择复盘日期"
        @change="switchDate(($event.target as HTMLSelectElement).value)"
      >
        <option v-for="date in storedDates" :key="date" :value="date">
          {{ date === todayDateKey() ? `今天 (${date})` : date }}
        </option>
      </select>

      <textarea
        v-if="reflectionMode === 'edit'"
        id="reflection"
        v-model="reflectionText"
        rows="5"
        placeholder="支持 Markdown：## 标题、- 列表、**加粗**…"
        class="transition-surface w-full select-text resize-none rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 font-mono text-sm leading-relaxed text-[var(--text)] placeholder:text-[var(--muted)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none"
      />
      <div
        v-else
        class="markdown-preview max-h-40 min-h-[7.5rem] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm leading-relaxed text-[var(--text)]"
        v-html="previewHtml"
      />

      <div class="flex items-center justify-between gap-2">
        <button type="button" class="reflection-copy-btn" @click="onCopySummary">
          复制今日小结
        </button>
        <span class="text-[10px] text-[var(--muted)]">{{ copyHint || viewDateLabel }}</span>
      </div>

      <p class="text-[10px] leading-relaxed text-[var(--muted)]">
        <kbd class="kbd">Ctrl</kbd>+<kbd class="kbd">N</kbd> 闪念 ·
        <kbd class="kbd">F2</kbd> 编辑 ·
        <kbd class="kbd">Del</kbd> 删除 ·
        <kbd class="kbd">Ctrl</kbd>+<kbd class="kbd">Shift</kbd>+<kbd class="kbd">C</kbd> 复制小结
      </p>
    </div>
  </section>
</template>
