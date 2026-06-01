import type { TimelineGroup } from "../types/task";
import { todayDateKey } from "./date";

export function buildDailySummary(
  reflection: string,
  timelineGroups: TimelineGroup[],
): string {
  const date = todayDateKey();
  const lines: string[] = [`# ZenDo 每日小结 (${date})`, ""];

  if (timelineGroups.length > 0) {
    lines.push("## 完成记录", "");
    for (const group of timelineGroups) {
      lines.push(`### ${group.label}`);
      for (const entry of group.entries) {
        lines.push(`- ${entry.time} ${entry.title}`);
      }
      lines.push("");
    }
  }

  if (reflection.trim()) {
    lines.push("## 复盘", "", reflection.trim());
  }

  return lines.join("\n").trim();
}
