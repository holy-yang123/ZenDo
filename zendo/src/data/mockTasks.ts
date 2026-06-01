import type { Task } from "../types/task";

export const seedTasks: Task[] = [
  { id: "in-1", title: "整理下周产品演示大纲", status: "inbox", order: 0 },
  { id: "in-2", title: "回复合作方关于 API 限流的邮件", status: "inbox", order: 1 },
  { id: "in-3", title: "买替换键盘键帽", status: "inbox", order: 2 },
  { id: "td-1", title: "对接 Step 4 时间轴与番茄钟", status: "todo", order: 0 },
  { id: "td-2", title: "核对本月订阅账单", status: "todo", order: 1 },
  { id: "dg-1", title: "重构收件箱拖拽交互原型", status: "doing", order: 0 },
  {
    id: "dn-1",
    title: "初始化 Tauri + Vue 工程",
    status: "done",
    order: 0,
    completedAt: new Date().toISOString(),
  },
];
