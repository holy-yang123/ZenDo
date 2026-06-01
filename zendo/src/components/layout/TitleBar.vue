<script setup lang="ts">
import { getCurrentWindow } from "@tauri-apps/api/window";
import { useTheme } from "../../composables/useTheme";

const { theme, toggleTheme } = useTheme();
const appWindow = getCurrentWindow();

async function minimize() {
  try {
    await appWindow.minimize();
  } catch (error) {
    console.error("最小化失败", error);
  }
}

async function closeWindow() {
  try {
    await appWindow.close();
  } catch (error) {
    console.error("关闭失败", error);
  }
}
</script>

<template>
  <header
    class="glass-panel flex h-10 shrink-0 items-center justify-between border-b border-[var(--border)] px-4"
  >
    <div
      data-tauri-drag-region
      class="flex flex-1 items-center gap-2 select-none"
    >
      <span
        class="size-2 rounded-full bg-[var(--accent)]"
        aria-hidden="true"
      />
      <span class="text-sm font-semibold tracking-tight text-[var(--text)]">
        ZenDo
      </span>
    </div>

    <div
      class="relative z-10 flex items-center gap-0.5"
      data-tauri-drag-region="false"
    >
      <button
        type="button"
        class="titlebar-btn"
        data-tauri-drag-region="false"
        :aria-label="theme === 'dark' ? '切换浅色模式' : '切换深色模式'"
        @mousedown.stop
        @click.stop="toggleTheme"
      >
        <svg
          v-if="theme === 'dark'"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="pointer-events-none size-4"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364-.707-.707M6.343 6.343l-.707-.707m12.728 0-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
          />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="pointer-events-none size-4"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
          />
        </svg>
      </button>

      <button
        type="button"
        class="titlebar-btn"
        data-tauri-drag-region="false"
        aria-label="最小化"
        @mousedown.stop
        @click.stop="minimize"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="pointer-events-none size-4"
          aria-hidden="true"
        >
          <path stroke-linecap="round" d="M5 12h14" />
        </svg>
      </button>

      <button
        type="button"
        class="titlebar-btn titlebar-btn--close"
        data-tauri-drag-region="false"
        aria-label="关闭"
        @mousedown.stop
        @click.stop="closeWindow"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="pointer-events-none size-4"
          aria-hidden="true"
        >
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  </header>
</template>
