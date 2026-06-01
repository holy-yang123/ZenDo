/** 本地日历日键，用于按日存储复盘 */
export function todayDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** ISO 时间戳是否属于本地「今天」 */
export function isTodayIso(iso: string, now = new Date()): boolean {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }
  return todayDateKey(parsed) === todayDateKey(now);
}

/** 时间轴展示：HH:mm */
export function formatTimelineTime(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return "--:--";
  }
  const h = String(parsed.getHours()).padStart(2, "0");
  const m = String(parsed.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

/** 时间轴分组标题：今天 / 昨天 / 具体日期 */
export function formatTimelineDateLabel(dateKey: string, now = new Date()): string {
  const today = todayDateKey(now);
  if (dateKey === today) {
    return "今天";
  }

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (dateKey === todayDateKey(yesterday)) {
    return "昨天";
  }

  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) {
    return dateKey;
  }
  return `${m}月${d}日`;
}
