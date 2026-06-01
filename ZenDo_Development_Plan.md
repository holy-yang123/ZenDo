# 💡 项目开发计划书：ZenDo (v1.0)
## 🛠️ Cursor 专属全栈独立开发指南

本文件专为 **Cursor / Claude Code** 设计。请作为 Context 读入本文件，并严格按照本指南的**架构选型**、**视觉规范**与**开发步骤**，从零开始构建这款轻量、高级、交互感极强的桌面日程管理软件。

---

## 1. 项目定位与核心理念
- **定位**：一款本地优先（Local-First）、极致轻量、无压力的每日任务“看板 + 闪念”桌面客户端。
- **核心痛点**：市面上的 To-Do 工具过于繁重（充满复杂的分类、标签、层级，反增焦虑），且缺乏精致的微交互。
- **设计风格**：**Minimalist Modern (极简现代) 融合 Glassmorphism (毛玻璃) 动效**。支持深色/浅色模式无缝切换，大留白、高对比度、细腻微阴影。
- **交互核心**：**Drag & Drop (丝滑拖拽)** 与 **快捷键优先**，带来沉浸式的人机交互体验。

---

## 2. 技术栈选型 (轻量桌面客户端)
为了实现“直接双击打开”、“占用内存极小”、“界面高级”的需求，我们放弃笨重的 Electron，采用以下现代跨平台桌面技术栈：

- **桌面外壳**：**Tauri v2** (基于 Rust，打包体积仅十几 MB，内存占用极低，可直接生成 Windows .exe / macOS .app)。
- **前端框架**：**Vue 3 (Vite)** + **TypeScript**。
- **样式库**：**Tailwind CSS** + **Shadcn Vue** (或 Tailwind 官方原生组件)，打造高级质感。
- **状态管理**：**Pinia**。
- **本地存储**：Tauri Plugin Store 或前端 **IndexedDB / LocalStorage**，实现**100%本地数据隐私安全**，无需配置复杂的远程数据库。
- **拖拽库**：`@vueuse/integrations/useSortable` (基于 Sortable.js 的 Vue 封装，动画极其丝滑)。

---

## 3. 界面布局与核心功能

软件采用高级的**三栏式沉浸布局**，窗口默认大小建议为 `1200x750`，支持毛玻璃边框。

### 3.1 左栏：Inbox (闪念收集箱) [宽度: 25%]
- **功能**：随时记录突然蹦出来的想法、临时任务或备忘。
- **交互**：顶部一个极简输入框，按 `Enter` 快速添加一行文本卡片。
- **动态**：卡片可通过鼠标直接**拖拽**到中栏的 Today 区域。

### 3.2 中栏：Today (今日核心聚焦) [宽度: 50%]
- **功能**：专注“今天”。看板划分为三个状态状态列：**待办 (Todo)** $\rightarrow$ **进行中 (Doing)** $\rightarrow$ **已完成 (Done)**。
- **番茄钟 (Pomodoro)**：点击任何一个任务卡片，卡片内或顶部丝滑展开一个 25 分钟的倒计时。专注状态下背景轻微呼吸律动。
- **动效**：勾选完成或拖拽到 Done 列时，卡片触发轻微的划线淡出，并带有细腻的微交互粒子反馈。

### 3.3 右栏：Timeline & Reflection (今日时间轴与复盘) [宽度: 25%]
- **功能**：自动流式记录。凡是在中栏被拖入 “Done” 的任务，会自动按完成时间打上时间戳，展现在这条时间轴上。
- **留白复盘**：底部提供一个精美的富文本/Markdown 每日小结输入框，方便下班前一键复制今日成果（写日报/周报神器）。

---

## 4. UI/UX 视觉与设计规范 (Design Tokens)

请在编写 CSS 和组件时严格遵循以下规范，确保高级感：

- **配色方案**：
  - **浅色模式**：背景 `#F8F9FA` (极淡灰)，卡片 `#FFFFFF`，文字 `#1A1A1A`，主色调 `#6366F1` (靛蓝 Indigo)。
  - **深色模式**：背景 `#09090B` (纯粹深邃黑)，卡片 `#18181B` (钛金灰)，边界线 `#27272A`，主色调 `#818CF8`。
- **圆角与阴影**：卡片统一使用 `rounded-2xl` (16px 大圆角)；阴影使用细腻的扩散阴影（`shadow-sm` 到 `shadow-xl` 的悬浮层级转换）。
- **动效控制**：所有的 Hover、状态切换、颜色渐变，必须强制绑定 `transition-all duration-300 ease-out` 弹性曲线。

---

## 5. 🤖 Cursor 逐步执行提示词 (Prompt Sequences)

请 Cursor 按照以下步骤**分阶段**实现。完成上一步并运行成功后，再执行下一步：

### 🛠️ Step 1: 初始化 Tauri + Vue 3 桌面项目工程
> **Prompt**: Please initialize a modern desktop application project named `ZenDo` using **Tauri v2** and **Vue 3 (Vite) + TypeScript + Tailwind CSS**. Configure the `tauri.conf.json` to make the window borderless or have a refined title bar, set the default size to 1200x750, and ensure it can be built into a standalone desktop executable (.exe or .app). Deliver the clean directory structure and configuration files first.

### 🎨 Step 2: 搭建高级感三栏式 UI 静态页面
> **Prompt**: Based on the project setup, please build the main interface with a stunning, high-end, minimalistic three-column layout. 
> - Left Column: Inbox (for flashing thoughts)
> - Middle Column: Today Focus (with Kanban sub-columns: Todo, Doing, Done)
> - Right Column: Timeline & Daily Reflection
> Implement both dark mode (`#09090B`) and light mode (`#F8F9FA`) with high-fidelity Tailwind CSS. Use `rounded-2xl` for cards and smooth glassmorphism effects for borders.

### 🔄 Step 3: 实现 Pinia 状态管理、本地持久化与丝滑拖拽
> **Prompt**: Now, let's implement the core logic. 
> 1. Use Pinia to manage tasks state across Inbox, Todo, Doing, and Done.
> 2. Implement a Local-First reactive storage (e.g., LocalStorage or Tauri Store) to prevent data loss on app restart.
> 3. Integrate a smooth Drag-and-Drop capability using `@vueuse/integrations/useSortable`. Users must be able to drag tasks from Inbox into Today's columns and sort items inside Today columns fluidly with beautiful transitions.

### ⏱️ Step 4: 补全番茄钟微交互与时间轴自动生成逻辑
> **Prompt**: Enhance the application with delightful interactive micro-features:
> 1. Add a beautiful inline Pomodoro Timer (25 mins countdown) inside task cards when clicked, featuring a gentle CSS background breathing animation during countdown.
> 2. When a task transitions to 'Done', automatically stamp the current time and append it to the Right Column's Timeline.
> 3. Add a beautiful textarea at the bottom of the reflection column for daily summaries. Provide code for the entire polished app.