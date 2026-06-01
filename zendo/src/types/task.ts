export type TaskStatus = "inbox" | "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  order: number;
  /** 拖入 Done 时写入，供时间轴使用 */
  completedAt?: string;
}

export interface TimelineEntry {
  id: string;
  time: string;
  title: string;
  completedAt: string;
}

export interface TimelineGroup {
  dateKey: string;
  label: string;
  entries: TimelineEntry[];
}
